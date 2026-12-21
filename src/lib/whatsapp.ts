import { siteConfig } from "@/config/site";

/**
 * Returns true if a valid configurable WhatsApp number is set.
 */
export function isWhatsAppConfigured(): boolean {
  return siteConfig.contact.whatsappNumber.length >= 8;
}

/**
 * Builds a WhatsApp click-to-chat URL using the configured business number.
 * Returns null if no WhatsApp number has been configured yet.
 */
export function getWhatsAppUrl(customMessage?: string): string | null {
  if (!isWhatsAppConfigured()) return null;
  const message = customMessage || siteConfig.contact.defaultWhatsAppMessage;
  return `https://wa.me/${siteConfig.contact.whatsappNumber}?text=${encodeURIComponent(
    message
  )}`;
}

/**
 * Generates a project-specific WhatsApp message referencing the project name.
 */
export function getProjectWhatsAppMessage(projectName: string): string {
  return `Hi Dream Projects! I saw "${projectName}" in your portfolio and would like to discuss building a similar project.`;
}
