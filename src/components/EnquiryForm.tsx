"use client";

import { useEffect, useRef, useState, type ChangeEvent, type FormEvent } from "react";
import Link from "next/link";
import {
  AlertCircle,
  CheckCircle2,
  Loader2,
  MessageCircle,
  Paperclip,
  Send,
  X,
} from "lucide-react";
import { siteConfig } from "@/config/site";
import {
  validateAttachment,
  validateEnquiryPayload,
  type EnquiryPayload,
} from "@/lib/validation";
import { getWhatsAppUrl } from "@/lib/whatsapp";

interface EnquiryFormProps {
  referenceProject?: string;
  compact?: boolean;
}

type FieldErrors = Partial<Record<keyof EnquiryPayload | "attachment", string>>;

const initialState: EnquiryPayload = {
  fullName: "",
  whatsappNumber: "",
  email: "",
  collegeName: "",
  department: "",
  projectType: "",
  projectCategory: "",
  estimatedBudget: "",
  expectedDate: "",
  projectDescription: "",
  consent: false,
  website: "",
};

export function EnquiryForm({
  referenceProject = "",
  compact = false,
}: EnquiryFormProps) {
  const [form, setForm] = useState<EnquiryPayload>({
    ...initialState,
    referenceProject,
  });
  const [attachment, setAttachment] = useState<File | null>(null);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [serverError, setServerError] = useState<string>("");
  const [submissionId, setSubmissionId] = useState<string>("");
  const formStartedAtRef = useRef<number>(0);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    formStartedAtRef.current = Date.now();
  }, []);

  useEffect(() => {
    if (referenceProject) {
      setForm((prev) => ({ ...prev, referenceProject }));
    }
  }, [referenceProject]);

  const updateField = <K extends keyof EnquiryPayload>(
    key: K,
    value: EnquiryPayload[K]
  ) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => ({ ...prev, [key]: undefined }));
    }
    if (status === "error") {
      setStatus("idle");
      setServerError("");
    }
  };

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] || null;
    const error = validateAttachment(file);
    if (error) {
      setErrors((prev) => ({ ...prev, attachment: error }));
      setAttachment(null);
      if (fileInputRef.current) fileInputRef.current.value = "";
      return;
    }
    setErrors((prev) => ({ ...prev, attachment: undefined }));
    setAttachment(file);
  };

  const removeAttachment = () => {
    setAttachment(null);
    setErrors((prev) => ({ ...prev, attachment: undefined }));
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setServerError("");

    const payload: EnquiryPayload = {
      ...form,
      formStartedAt: formStartedAtRef.current,
    };

    const validation = validateEnquiryPayload(payload);
    const fileError = validateAttachment(attachment);
    const mergedErrors: FieldErrors = {
      ...validation.errors,
      ...(fileError ? { attachment: fileError } : {}),
    };

    if (!validation.valid || fileError) {
      setErrors(mergedErrors);
      setStatus("idle");
      const firstErrorField = Object.keys(mergedErrors)[0];
      if (firstErrorField) {
        const el = document.getElementById(`enquiry-${firstErrorField}`);
        el?.focus();
      }
      return;
    }

    setErrors({});
    setStatus("submitting");

    try {
      const formData = new FormData();
      formData.append("fullName", payload.fullName.trim());
      formData.append("whatsappNumber", payload.whatsappNumber.trim());
      formData.append("email", payload.email.trim());
      formData.append("collegeName", payload.collegeName.trim());
      formData.append("department", payload.department.trim());
      formData.append("projectType", payload.projectType);
      formData.append("projectCategory", payload.projectCategory);
      formData.append("estimatedBudget", payload.estimatedBudget);
      formData.append("expectedDate", payload.expectedDate);
      formData.append("projectDescription", payload.projectDescription.trim());
      formData.append("consent", String(payload.consent));
      formData.append("website", payload.website || "");
      formData.append("formStartedAt", String(payload.formStartedAt || 0));
      if (payload.referenceProject) {
        formData.append("referenceProject", payload.referenceProject);
      }
      if (attachment) {
        formData.append("attachment", attachment);
      }

      const response = await fetch("/api/enquiry", {
        method: "POST",
        body: formData,
      });

      const data = (await response.json().catch(() => null)) as {
        ok?: boolean;
        id?: string;
        error?: string;
        fieldErrors?: FieldErrors;
      } | null;

      if (!response.ok || !data?.ok) {
        if (data?.fieldErrors) {
          setErrors(data.fieldErrors);
        }
        setServerError(
          data?.error ||
            "We could not confirm receipt of your enquiry. Please try again shortly."
        );
        setStatus("error");
        return;
      }

      setSubmissionId(data.id || "");
      setStatus("success");
      setForm(initialState);
      setAttachment(null);
      if (fileInputRef.current) fileInputRef.current.value = "";
      formStartedAtRef.current = Date.now();
    } catch {
      setServerError(
        "A network error prevented your enquiry from being submitted. Please check your connection and try again."
      );
      setStatus("error");
    }
  };

  const whatsappUrl = getWhatsAppUrl(
    form.projectDescription
      ? `Hi Dream Projects! I'd like to discuss a ${form.projectType || "project"}: ${form.projectDescription.slice(0, 120)}`
      : undefined
  );

  if (status === "success") {
    return (
      <div
        role="status"
        aria-live="polite"
        className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-8 text-center sm:p-10"
      >
        <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
          <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
        </span>
        <h3 className="mt-4 font-display text-2xl font-bold text-navy">
          Enquiry Received
        </h3>
        <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-slate-ink sm:text-base">
          Thank you for reaching out to Dream Projects. Your details have been
          recorded successfully, and our team will review your requirements and
          get in touch.
        </p>
        {submissionId && (
          <p className="mt-4 inline-flex items-center gap-1.5 rounded-lg border border-emerald-200 bg-white px-3 py-1.5 font-mono text-xs text-slate-ink">
            Reference ID: <strong className="text-navy">{submissionId}</strong>
          </p>
        )}
        <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <button
            type="button"
            onClick={() => {
              setStatus("idle");
              setSubmissionId("");
            }}
            className="inline-flex items-center justify-center rounded-lg border border-border-strong bg-white px-5 py-2.5 text-sm font-semibold text-navy transition-colors hover:bg-surface"
          >
            Submit Another Enquiry
          </button>
          <Link
            href="/projects"
            className="inline-flex items-center justify-center rounded-lg bg-navy px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-electric"
          >
            Explore Portfolio
          </Link>
        </div>
      </div>
    );
  }

  const inputBase =
    "mt-1.5 block w-full rounded-xl border bg-white px-3.5 py-2.5 text-sm text-navy placeholder:text-slate-400 transition-colors focus:border-electric focus:outline-none focus:ring-2 focus:ring-electric/15";

  const fieldBorder = (hasError?: string) =>
    hasError ? "border-red-400" : "border-border-strong hover:border-slate-400";

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className={`rounded-2xl border border-border-subtle bg-white shadow-sm ${
        compact ? "p-5 sm:p-7" : "p-6 sm:p-8 lg:p-10"
      }`}
    >
      {/* Honeypot anti-spam trap (hidden from real users & screen readers) */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="enquiry-website">Website</label>
        <input
          id="enquiry-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={form.website}
          onChange={(e) => updateField("website", e.target.value)}
        />
      </div>

      {form.referenceProject && (
        <div className="mb-6 flex items-center justify-between gap-3 rounded-xl border border-electric/20 bg-electric-soft px-4 py-2.5 text-xs text-navy sm:text-sm">
          <span>
            Reference project:{" "}
            <strong className="font-semibold text-electric">
              {form.referenceProject}
            </strong>
          </span>
          <button
            type="button"
            onClick={() => updateField("referenceProject", "")}
            className="text-slate-muted hover:text-navy"
            aria-label="Clear reference project"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      )}

      <div className="grid gap-5 sm:grid-cols-2">
        {/* Full name */}
        <div>
          <label
            htmlFor="enquiry-fullName"
            className="block text-sm font-medium text-navy"
          >
            Full Name <span className="text-red-500">*</span>
          </label>
          <input
            id="enquiry-fullName"
            name="fullName"
            type="text"
            required
            autoComplete="name"
            placeholder="Your full name"
            value={form.fullName}
            onChange={(e) => updateField("fullName", e.target.value)}
            aria-invalid={Boolean(errors.fullName)}
            aria-describedby={errors.fullName ? "err-fullName" : undefined}
            className={`${inputBase} ${fieldBorder(errors.fullName)}`}
          />
          {errors.fullName && (
            <p id="err-fullName" className="mt-1.5 text-xs text-red-600">
              {errors.fullName}
            </p>
          )}
        </div>

        {/* WhatsApp number */}
        <div>
          <label
            htmlFor="enquiry-whatsappNumber"
            className="block text-sm font-medium text-navy"
          >
            WhatsApp Number <span className="text-red-500">*</span>
          </label>
          <input
            id="enquiry-whatsappNumber"
            name="whatsappNumber"
            type="tel"
            required
            autoComplete="tel"
            placeholder="Include country code if outside India"
            value={form.whatsappNumber}
            onChange={(e) => updateField("whatsappNumber", e.target.value)}
            aria-invalid={Boolean(errors.whatsappNumber)}
            aria-describedby={
              errors.whatsappNumber ? "err-whatsappNumber" : undefined
            }
            className={`${inputBase} ${fieldBorder(errors.whatsappNumber)}`}
          />
          {errors.whatsappNumber && (
            <p id="err-whatsappNumber" className="mt-1.5 text-xs text-red-600">
              {errors.whatsappNumber}
            </p>
          )}
        </div>

        {/* Email (optional) */}
        <div>
          <label
            htmlFor="enquiry-email"
            className="block text-sm font-medium text-navy"
          >
            Email Address{" "}
            <span className="font-normal text-slate-muted">(optional)</span>
          </label>
          <input
            id="enquiry-email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="you@college.edu"
            value={form.email}
            onChange={(e) => updateField("email", e.target.value)}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "err-email" : undefined}
            className={`${inputBase} ${fieldBorder(errors.email)}`}
          />
          {errors.email && (
            <p id="err-email" className="mt-1.5 text-xs text-red-600">
              {errors.email}
            </p>
          )}
        </div>

        {/* College name */}
        <div>
          <label
            htmlFor="enquiry-collegeName"
            className="block text-sm font-medium text-navy"
          >
            College Name <span className="text-red-500">*</span>
          </label>
          <input
            id="enquiry-collegeName"
            name="collegeName"
            type="text"
            required
            placeholder="Your college or university"
            value={form.collegeName}
            onChange={(e) => updateField("collegeName", e.target.value)}
            aria-invalid={Boolean(errors.collegeName)}
            aria-describedby={errors.collegeName ? "err-collegeName" : undefined}
            className={`${inputBase} ${fieldBorder(errors.collegeName)}`}
          />
          {errors.collegeName && (
            <p id="err-collegeName" className="mt-1.5 text-xs text-red-600">
              {errors.collegeName}
            </p>
          )}
        </div>

        {/* Department */}
        <div>
          <label
            htmlFor="enquiry-department"
            className="block text-sm font-medium text-navy"
          >
            Department <span className="text-red-500">*</span>
          </label>
          <input
            id="enquiry-department"
            name="department"
            type="text"
            required
            placeholder="e.g. ECE, CSE, EEE, ME, Robotics"
            value={form.department}
            onChange={(e) => updateField("department", e.target.value)}
            aria-invalid={Boolean(errors.department)}
            aria-describedby={errors.department ? "err-department" : undefined}
            className={`${inputBase} ${fieldBorder(errors.department)}`}
          />
          {errors.department && (
            <p id="err-department" className="mt-1.5 text-xs text-red-600">
              {errors.department}
            </p>
          )}
        </div>

        {/* Project type */}
        <div>
          <label
            htmlFor="enquiry-projectType"
            className="block text-sm font-medium text-navy"
          >
            Project Type <span className="text-red-500">*</span>
          </label>
          <select
            id="enquiry-projectType"
            name="projectType"
            required
            value={form.projectType}
            onChange={(e) => updateField("projectType", e.target.value)}
            aria-invalid={Boolean(errors.projectType)}
            aria-describedby={errors.projectType ? "err-projectType" : undefined}
            className={`${inputBase} ${fieldBorder(errors.projectType)}`}
          >
            <option value="">Select project type</option>
            {siteConfig.formOptions.projectTypes.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
          {errors.projectType && (
            <p id="err-projectType" className="mt-1.5 text-xs text-red-600">
              {errors.projectType}
            </p>
          )}
        </div>

        {/* Project category */}
        <div>
          <label
            htmlFor="enquiry-projectCategory"
            className="block text-sm font-medium text-navy"
          >
            Project Category <span className="text-red-500">*</span>
          </label>
          <select
            id="enquiry-projectCategory"
            name="projectCategory"
            required
            value={form.projectCategory}
            onChange={(e) => updateField("projectCategory", e.target.value)}
            aria-invalid={Boolean(errors.projectCategory)}
            aria-describedby={
              errors.projectCategory ? "err-projectCategory" : undefined
            }
            className={`${inputBase} ${fieldBorder(errors.projectCategory)}`}
          >
            <option value="">Select project category</option>
            {siteConfig.formOptions.projectCategories.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
          {errors.projectCategory && (
            <p id="err-projectCategory" className="mt-1.5 text-xs text-red-600">
              {errors.projectCategory}
            </p>
          )}
        </div>

        {/* Estimated budget */}
        <div>
          <label
            htmlFor="enquiry-estimatedBudget"
            className="block text-sm font-medium text-navy"
          >
            Estimated Budget <span className="text-red-500">*</span>
          </label>
          <select
            id="enquiry-estimatedBudget"
            name="estimatedBudget"
            required
            value={form.estimatedBudget}
            onChange={(e) => updateField("estimatedBudget", e.target.value)}
            aria-invalid={Boolean(errors.estimatedBudget)}
            aria-describedby={
              errors.estimatedBudget ? "err-estimatedBudget" : undefined
            }
            className={`${inputBase} ${fieldBorder(errors.estimatedBudget)}`}
          >
            <option value="">Select budget range</option>
            {siteConfig.formOptions.budgetRanges.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
          {errors.estimatedBudget && (
            <p id="err-estimatedBudget" className="mt-1.5 text-xs text-red-600">
              {errors.estimatedBudget}
            </p>
          )}
        </div>

        {/* Expected completion date */}
        <div className="sm:col-span-2">
          <label
            htmlFor="enquiry-expectedDate"
            className="block text-sm font-medium text-navy"
          >
            Expected Completion Date <span className="text-red-500">*</span>
          </label>
          <input
            id="enquiry-expectedDate"
            name="expectedDate"
            type="date"
            required
            value={form.expectedDate}
            onChange={(e) => updateField("expectedDate", e.target.value)}
            aria-invalid={Boolean(errors.expectedDate)}
            aria-describedby={
              errors.expectedDate ? "err-expectedDate" : undefined
            }
            className={`${inputBase} max-w-xs ${fieldBorder(errors.expectedDate)}`}
          />
          {errors.expectedDate && (
            <p id="err-expectedDate" className="mt-1.5 text-xs text-red-600">
              {errors.expectedDate}
            </p>
          )}
        </div>

        {/* Project description */}
        <div className="sm:col-span-2">
          <label
            htmlFor="enquiry-projectDescription"
            className="block text-sm font-medium text-navy"
          >
            Project Description <span className="text-red-500">*</span>
          </label>
          <textarea
            id="enquiry-projectDescription"
            name="projectDescription"
            required
            rows={4}
            placeholder="Describe your idea, components you already have, review milestones, or tell us if you need help choosing a topic..."
            value={form.projectDescription}
            onChange={(e) => updateField("projectDescription", e.target.value)}
            aria-invalid={Boolean(errors.projectDescription)}
            aria-describedby={
              errors.projectDescription ? "err-projectDescription" : undefined
            }
            className={`${inputBase} resize-y ${fieldBorder(errors.projectDescription)}`}
          />
          {errors.projectDescription && (
            <p
              id="err-projectDescription"
              className="mt-1.5 text-xs text-red-600"
            >
              {errors.projectDescription}
            </p>
          )}
        </div>

        {/* Optional requirement document upload */}
        <div className="sm:col-span-2">
          <label
            htmlFor="enquiry-attachment"
            className="block text-sm font-medium text-navy"
          >
            Project Requirement Document{" "}
            <span className="font-normal text-slate-muted">(optional)</span>
          </label>
          <div className="mt-1.5 flex flex-col gap-2 sm:flex-row sm:items-center">
            <input
              ref={fileInputRef}
              id="enquiry-attachment"
              name="attachment"
              type="file"
              accept={siteConfig.formOptions.allowedUploadExtensions.join(",")}
              onChange={handleFileChange}
              className="sr-only"
            />
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-dashed border-border-strong bg-surface px-4 py-2.5 text-sm font-medium text-navy transition-colors hover:border-electric hover:bg-electric-soft/50"
            >
              <Paperclip className="h-4 w-4 text-electric" aria-hidden="true" />
              {attachment ? "Replace Document" : "Attach PDF, DOC, or Image"}
            </button>

            {attachment ? (
              <div className="flex items-center justify-between gap-2 rounded-lg border border-border-subtle bg-surface px-3 py-2 text-xs text-navy">
                <span className="max-w-[240px] truncate font-medium">
                  {attachment.name}
                </span>
                <span className="text-slate-muted">
                  ({Math.max(1, Math.round(attachment.size / 1024))} KB)
                </span>
                <button
                  type="button"
                  onClick={removeAttachment}
                  aria-label="Remove attached document"
                  className="rounded p-0.5 text-slate-muted hover:bg-white hover:text-red-600"
                >
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            ) : (
              <span className="text-xs text-slate-muted">
                Max 5 MB · PDF, DOC, DOCX, TXT, PNG, JPG
              </span>
            )}
          </div>
          {errors.attachment && (
            <p className="mt-1.5 text-xs text-red-600">{errors.attachment}</p>
          )}
        </div>

        {/* Consent checkbox */}
        <div className="sm:col-span-2">
          <label
            htmlFor="enquiry-consent"
            className="flex cursor-pointer items-start gap-3 rounded-xl border border-border-subtle bg-surface/60 p-4 text-xs leading-relaxed text-slate-ink sm:text-sm"
          >
            <input
              id="enquiry-consent"
              name="consent"
              type="checkbox"
              checked={form.consent}
              onChange={(e) => updateField("consent", e.target.checked)}
              aria-invalid={Boolean(errors.consent)}
              aria-describedby={errors.consent ? "err-consent" : undefined}
              className="mt-0.5 h-4 w-4 shrink-0 rounded border-border-strong text-electric accent-electric focus:ring-electric"
            />
            <span>
              I agree that Dream Projects may use the contact information and
              project details submitted above solely to respond to my enquiry
              and discuss potential project support, in line with the{" "}
              <Link
                href="/privacy-policy"
                className="font-medium text-electric underline-offset-2 hover:underline"
              >
                Privacy Policy
              </Link>
              .
            </span>
          </label>
          {errors.consent && (
            <p id="err-consent" className="mt-1.5 text-xs text-red-600">
              {errors.consent}
            </p>
          )}
        </div>
      </div>

      {/* Server error banner — NEVER fake success */}
      {status === "error" && serverError && (
        <div
          role="alert"
          className="mt-6 flex flex-col gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-900"
        >
          <div className="flex items-start gap-2.5">
            <AlertCircle
              className="mt-0.5 h-5 w-5 shrink-0 text-red-600"
              aria-hidden="true"
            />
            <p className="leading-relaxed">{serverError}</p>
          </div>
          {whatsappUrl && (
            <div>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-navy px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-electric"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Send via WhatsApp Instead
              </a>
            </div>
          )}
        </div>
      )}

      {/* Submit button */}
      <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-slate-muted">
          Fields marked <span className="text-red-500">*</span> are required.
        </p>
        <button
          type="submit"
          disabled={status === "submitting"}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-electric px-7 py-3.5 text-sm font-semibold text-white shadow-sm shadow-electric/25 transition-all hover:bg-electric-hover disabled:cursor-not-allowed disabled:opacity-70"
        >
          {status === "submitting" ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              Submitting Enquiry...
            </>
          ) : (
            <>
              <Send className="h-4 w-4" aria-hidden="true" />
              Submit Project Enquiry
            </>
          )}
        </button>
      </div>
    </form>
  );
}
