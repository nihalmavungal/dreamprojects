import { siteConfig } from "@/config/site";

export interface EnquiryPayload {
  fullName: string;
  whatsappNumber: string;
  email: string;
  collegeName: string;
  department: string;
  projectType: string;
  projectCategory: string;
  estimatedBudget: string;
  expectedDate: string;
  projectDescription: string;
  consent: boolean;
  /** Honeypot spam-trap field — must stay empty for real users */
  website?: string;
  /** Timestamp (ms) when the form finished rendering — used for spam timing check */
  formStartedAt?: number;
  /** Optional project slug when arriving from a project detail page */
  referenceProject?: string;
}

export interface ValidationResult {
  valid: boolean;
  errors: Partial<Record<keyof EnquiryPayload | "attachment", string>>;
}

export function validateEnquiryPayload(data: EnquiryPayload): ValidationResult {
  const errors: Partial<Record<keyof EnquiryPayload | "attachment", string>> = {};

  if (!data.fullName || data.fullName.trim().length < 2) {
    errors.fullName = "Please enter your full name.";
  }

  const digits = (data.whatsappNumber || "").replace(/\D/g, "");
  if (digits.length < 10 || digits.length > 15) {
    errors.whatsappNumber = "Please enter a valid WhatsApp number (10–15 digits).";
  }

  if (data.email && data.email.trim().length > 0) {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(data.email.trim())) {
      errors.email = "Please enter a valid email address or leave this field blank.";
    }
  }

  if (!data.collegeName || data.collegeName.trim().length < 2) {
    errors.collegeName = "Please enter your college or institution name.";
  }

  if (!data.department || data.department.trim().length < 2) {
    errors.department = "Please enter your department (e.g. ECE, CSE, EEE, ME).";
  }

  if (
    !data.projectType ||
    !siteConfig.formOptions.projectTypes.includes(
      data.projectType as (typeof siteConfig.formOptions.projectTypes)[number]
    )
  ) {
    errors.projectType = "Please select a project type.";
  }

  if (
    !data.projectCategory ||
    !siteConfig.formOptions.projectCategories.includes(
      data.projectCategory as (typeof siteConfig.formOptions.projectCategories)[number]
    )
  ) {
    errors.projectCategory = "Please select a project category.";
  }

  if (
    !data.estimatedBudget ||
    !siteConfig.formOptions.budgetRanges.includes(
      data.estimatedBudget as (typeof siteConfig.formOptions.budgetRanges)[number]
    )
  ) {
    errors.estimatedBudget = "Please select an estimated budget range.";
  }

  if (!data.expectedDate || !/^\d{4}-\d{2}-\d{2}$/.test(data.expectedDate)) {
    errors.expectedDate = "Please select an expected completion date.";
  }

  if (!data.projectDescription || data.projectDescription.trim().length < 20) {
    errors.projectDescription =
      "Please briefly describe your project idea or requirements (at least 20 characters).";
  } else if (data.projectDescription.trim().length > 4000) {
    errors.projectDescription =
      "Project description must be 4,000 characters or fewer.";
  }

  if (!data.consent) {
    errors.consent =
      "Please confirm consent so we can contact you about your enquiry.";
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function validateAttachment(file: File | null): string | null {
  if (!file || file.size === 0) return null;

  if (file.size > siteConfig.formOptions.maxUploadSizeBytes) {
    return "Uploaded file must be 5 MB or smaller.";
  }

  const lowerName = file.name.toLowerCase();
  const hasAllowedExt = siteConfig.formOptions.allowedUploadExtensions.some((ext) =>
    lowerName.endsWith(ext)
  );
  if (!hasAllowedExt) {
    return `Allowed file types: ${siteConfig.formOptions.allowedUploadExtensions.join(", ")}.`;
  }

  return null;
}
