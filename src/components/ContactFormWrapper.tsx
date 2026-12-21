"use client";

import { useSearchParams } from "next/navigation";
import { getProjectBySlug } from "@/data/projects";
import { EnquiryForm } from "@/components/EnquiryForm";

export function ContactFormWrapper() {
  const searchParams = useSearchParams();
  const projectSlug = searchParams.get("project") || "";
  const matched = projectSlug ? getProjectBySlug(projectSlug) : undefined;
  const referenceLabel = matched ? matched.name : "";

  return <EnquiryForm key={referenceLabel} referenceProject={referenceLabel} />;
}
