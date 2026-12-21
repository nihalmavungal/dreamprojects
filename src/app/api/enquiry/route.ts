import { NextResponse } from "next/server";
import {
  validateAttachment,
  validateEnquiryPayload,
  type EnquiryPayload,
} from "@/lib/validation";

/**
 * Simple in-memory rate limiter for single-instance / edge-warmed environments.
 * For large-scale multi-region deployments, replace with a distributed store
 * such as Upstash Redis or Vercel KV.
 */
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const MAX_REQUESTS_PER_WINDOW = 6;
const ipHits = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const timestamps = (ipHits.get(ip) || []).filter(
    (ts) => now - ts < RATE_LIMIT_WINDOW_MS
  );
  if (timestamps.length >= MAX_REQUESTS_PER_WINDOW) {
    ipHits.set(ip, timestamps);
    return true;
  }
  timestamps.push(now);
  ipHits.set(ip, timestamps);
  return false;
}

function getClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0]?.trim() || "unknown";
  return request.headers.get("x-real-ip") || "unknown";
}

function generateSubmissionId(): string {
  const stamp = new Date().toISOString().replace(/\D/g, "").slice(2, 12);
  const rand = Math.random().toString(36).slice(2, 6).toUpperCase();
  return `DP-${stamp}-${rand}`;
}

export async function POST(request: Request) {
  const ip = getClientIp(request);
  if (isRateLimited(ip)) {
    return NextResponse.json(
      {
        ok: false,
        error:
          "Too many enquiry attempts in a short time. Please wait a few minutes and try again.",
      },
      { status: 429 }
    );
  }

  let payload: EnquiryPayload;
  let attachmentFile: File | null = null;

  try {
    const contentType = request.headers.get("content-type") || "";
    if (contentType.includes("multipart/form-data")) {
      const formData = await request.formData();
      payload = {
        fullName: String(formData.get("fullName") || ""),
        whatsappNumber: String(formData.get("whatsappNumber") || ""),
        email: String(formData.get("email") || ""),
        collegeName: String(formData.get("collegeName") || ""),
        department: String(formData.get("department") || ""),
        projectType: String(formData.get("projectType") || ""),
        projectCategory: String(formData.get("projectCategory") || ""),
        estimatedBudget: String(formData.get("estimatedBudget") || ""),
        expectedDate: String(formData.get("expectedDate") || ""),
        projectDescription: String(formData.get("projectDescription") || ""),
        consent: String(formData.get("consent")) === "true",
        website: String(formData.get("website") || ""),
        formStartedAt: Number(formData.get("formStartedAt") || 0),
        referenceProject: String(formData.get("referenceProject") || ""),
      };

      const maybeFile = formData.get("attachment");
      if (maybeFile instanceof File && maybeFile.size > 0) {
        attachmentFile = maybeFile;
      }
    } else {
      const json = (await request.json()) as Partial<EnquiryPayload>;
      payload = {
        fullName: String(json.fullName || ""),
        whatsappNumber: String(json.whatsappNumber || ""),
        email: String(json.email || ""),
        collegeName: String(json.collegeName || ""),
        department: String(json.department || ""),
        projectType: String(json.projectType || ""),
        projectCategory: String(json.projectCategory || ""),
        estimatedBudget: String(json.estimatedBudget || ""),
        expectedDate: String(json.expectedDate || ""),
        projectDescription: String(json.projectDescription || ""),
        consent: Boolean(json.consent),
        website: String(json.website || ""),
        formStartedAt: Number(json.formStartedAt || 0),
        referenceProject: String(json.referenceProject || ""),
      };
    }
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request payload. Please refresh and try again." },
      { status: 400 }
    );
  }

  // Honeypot anti-spam check
  if (payload.website && payload.website.trim().length > 0) {
    return NextResponse.json(
      { ok: false, error: "Submission rejected by spam protection." },
      { status: 400 }
    );
  }

  // Timing anti-spam check (reject automated instant submissions < 1.5s)
  if (
    payload.formStartedAt &&
    Date.now() - payload.formStartedAt < 1500
  ) {
    return NextResponse.json(
      {
        ok: false,
        error: "Submission was sent too quickly. Please review your details and try again.",
      },
      { status: 400 }
    );
  }

  // Validate fields & optional file attachment
  const validation = validateEnquiryPayload(payload);
  const fileError = validateAttachment(attachmentFile);

  if (!validation.valid || fileError) {
    return NextResponse.json(
      {
        ok: false,
        error: "Please correct the highlighted fields and try again.",
        fieldErrors: {
          ...validation.errors,
          ...(fileError ? { attachment: fileError } : {}),
        },
      },
      { status: 422 }
    );
  }

  // Require real configured Google Apps Script endpoint — NEVER fake success!
  const webhookUrl = process.env.GOOGLE_APPS_SCRIPT_WEBHOOK_URL?.trim();
  const sharedSecret = process.env.GOOGLE_APPS_SCRIPT_SHARED_SECRET?.trim();

  if (!webhookUrl) {
    return NextResponse.json(
      {
        ok: false,
        error:
          "Enquiry storage is not configured yet. Please configure GOOGLE_APPS_SCRIPT_WEBHOOK_URL in your server environment to receive submissions in Google Sheets.",
      },
      { status: 503 }
    );
  }

  const submissionId = generateSubmissionId();
  let encodedAttachment: {
    fileName: string;
    mimeType: string;
    base64: string;
  } | null = null;

  if (attachmentFile) {
    const buffer = Buffer.from(await attachmentFile.arrayBuffer());
    encodedAttachment = {
      fileName: attachmentFile.name,
      mimeType: attachmentFile.type || "application/octet-stream",
      base64: buffer.toString("base64"),
    };
  }

  try {
    const forwardRes = await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        submissionId,
        submittedAt: new Date().toISOString(),
        sharedSecret: sharedSecret || "",
        fullName: payload.fullName.trim(),
        whatsappNumber: payload.whatsappNumber.trim(),
        email: payload.email.trim(),
        collegeName: payload.collegeName.trim(),
        department: payload.department.trim(),
        projectType: payload.projectType,
        projectCategory: payload.projectCategory,
        estimatedBudget: payload.estimatedBudget,
        expectedDate: payload.expectedDate,
        referenceProject: payload.referenceProject || "",
        projectDescription: payload.projectDescription.trim(),
        consent: payload.consent,
        attachment: encodedAttachment,
      }),
      cache: "no-store",
    });

    if (!forwardRes.ok) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "Unable to save your enquiry at the moment (upstream storage returned an error). Please try again shortly.",
        },
        { status: 502 }
      );
    }

    const result = (await forwardRes.json().catch(() => null)) as {
      ok?: boolean;
      id?: string;
      error?: string;
    } | null;

    if (!result || result.ok !== true) {
      return NextResponse.json(
        {
          ok: false,
          error:
            result?.error ||
            "Enquiry storage did not confirm receipt. Please try again.",
        },
        { status: 502 }
      );
    }

    return NextResponse.json({
      ok: true,
      id: result.id || submissionId,
    });
  } catch {
    return NextResponse.json(
      {
        ok: false,
        error:
          "Could not reach the enquiry storage service. Please try again in a moment.",
      },
      { status: 502 }
    );
  }
}
