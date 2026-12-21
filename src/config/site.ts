/**
 * Centralized site & business configuration for Dream Projects.
 *
 * All contact details are read from environment variables (or can be edited
 * directly here). No placeholder phone numbers, emails, or social links are
 * invented—when a value is left empty, the UI gracefully hides or adapts the
 * corresponding link until configured.
 */

export const siteConfig = {
  name: "Dream Projects",
  tagline: "Dream. Design. Develop.",
  /**
   * Feature flags to temporarily show/hide sections for the base launch.
   * Set any flag back to `true` to restore the original section immediately.
   */
  features: {
    showEnquiryForm: false,
    showAboutPhotoSlots: false,
    showProjectDetails: false,
    showFaq: false,
  },
  /**
   * Direct WhatsApp contacts shown when messaging us directly.
   */
  whatsappContacts: [
    {
      name: "Nihal",
      number: "917034862055",
      display: "+91 70348 62055",
      url: "https://wa.me/917034862055",
    },
    {
      name: "Ashik",
      number: "917034057252",
      display: "+91 70340 57252",
      url: "https://wa.me/917034057252",
    },
  ],
  shortDescription:
    "An engineering project development and technical mentorship studio helping college students turn ideas into working hardware, software, IoT, and AI prototypes.",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(
    /\/$/,
    ""
  ),
  seo: {
    title: "Dream Projects | Engineering Project Development & Mentorship",
    description:
      "Turn your engineering ideas into working projects with Dream Projects. Hardware, software, IoT, AI, mini-project and final-year project development support with personalized technical mentorship.",
    keywords: [
      "Engineering project support Kerala",
      "Final-year project guidance",
      "Mini project development",
      "B.Tech project mentorship",
      "Arduino project development",
      "IoT projects for engineering students",
      "Hardware and software project support",
      "ESP32 prototyping",
      "AI and ML student projects",
      "Dream Projects",
    ],
  },
  contact: {
    /**
     * WhatsApp number in international format with digits only (e.g. "919XXXXXXXXX").
     * Leave empty until configured via NEXT_PUBLIC_WHATSAPP_NUMBER or edited directly.
     */
    whatsappNumber: (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "").replace(
      /\D/g,
      ""
    ),
    /**
     * Display label for the WhatsApp number when configured (optional).
     */
    whatsappDisplay: process.env.NEXT_PUBLIC_WHATSAPP_DISPLAY || "",
    /**
     * Default pre-filled WhatsApp message.
     */
    defaultWhatsAppMessage:
      "Hi Dream Projects! I would like to discuss my engineering project requirements.",
    /**
     * Business email address (configure via NEXT_PUBLIC_CONTACT_EMAIL).
     */
    email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "",
    /**
     * Instagram profile URL (configure via NEXT_PUBLIC_INSTAGRAM_URL).
     */
    instagramUrl: process.env.NEXT_PUBLIC_INSTAGRAM_URL || "",
    /**
     * Optional Instagram handle label for display (e.g. "@yourhandle").
     */
    instagramHandle: process.env.NEXT_PUBLIC_INSTAGRAM_HANDLE || "",
  },
  navigation: [
    { label: "Home", href: "/" },
    { label: "Services", href: "/#services" },
    { label: "Projects", href: "/projects" },
    { label: "About Us", href: "/#about" },
    { label: "Contact", href: "/contact" },
  ],
  formOptions: {
    projectTypes: [
      "Mini Project",
      "Final-Year Project",
      "Personal Project",
      "Research Prototype",
      "Other",
    ] as const,
    projectCategories: [
      "Hardware",
      "Software",
      "IoT",
      "AI & Machine Learning",
      "Robotics",
      "Not Decided Yet",
    ] as const,
    budgetRanges: [
      "Below ₹5,000",
      "₹5,000 – ₹10,000",
      "₹10,000 – ₹20,000",
      "Above ₹20,000",
      "Need an Estimate",
    ] as const,
    allowedUploadExtensions: [".pdf", ".doc", ".docx", ".txt", ".png", ".jpg", ".jpeg"],
    maxUploadSizeBytes: 5 * 1024 * 1024, // 5 MB
  },
};

export type ProjectTypeOption = (typeof siteConfig.formOptions.projectTypes)[number];
export type ProjectCategoryOption =
  (typeof siteConfig.formOptions.projectCategories)[number];
export type BudgetRangeOption = (typeof siteConfig.formOptions.budgetRanges)[number];
