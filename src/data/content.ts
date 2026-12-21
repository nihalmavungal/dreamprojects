/**
 * Structured content for Dream Projects homepage sections.
 * Keep copy factual and editable—do not add fabricated testimonials,
 * client logos, team members, qualifications, or partnerships.
 */

export interface AchievementItem {
  id: string;
  value?: number;
  suffix?: string;
  staticDisplay?: string;
  label: string;
  detail: string;
}

export const achievements: AchievementItem[] = [
  {
    id: "students-mentored",
    value: 500,
    suffix: "+",
    label: "Students Mentored",
    detail: "Across mini projects, final-year builds, and technical walkthroughs.",
  },
  {
    id: "projects-built",
    value: 25,
    suffix: "+",
    label: "Projects Built",
    detail: "Working hardware, software, IoT, AI, and embedded prototypes.",
  },
  {
    id: "personalized-guidance",
    staticDisplay: "1:1",
    label: "Personalized Guidance",
    detail: "Dedicated online sessions covering code, circuits, and core concepts.",
  },
];

export interface ServiceItem {
  id: string;
  icon: "cpu" | "code" | "brain" | "wifi" | "box" | "graduation";
  title: string;
  description: string;
  tags: string[];
}

export const services: ServiceItem[] = [
  {
    id: "hardware-development",
    icon: "cpu",
    title: "Hardware Development",
    description:
      "Arduino, ESP32, Raspberry Pi, STM32, embedded systems, sensor integration and custom electronic systems.",
    tags: ["Arduino", "ESP32", "Raspberry Pi", "STM32"],
  },
  {
    id: "software-development",
    icon: "code",
    title: "Software Development",
    description:
      "Web applications, mobile applications, dashboards and custom software solutions.",
    tags: ["Web Apps", "Mobile", "Dashboards", "APIs"],
  },
  {
    id: "ai-ml",
    icon: "brain",
    title: "AI & Machine Learning",
    description:
      "Computer vision, intelligent automation, machine learning and AI-powered applications.",
    tags: ["Computer Vision", "ML Models", "Automation"],
  },
  {
    id: "iot-robotics",
    icon: "wifi",
    title: "IoT & Robotics",
    description:
      "Connected devices, automation systems, robotics and real-time monitoring solutions.",
    tags: ["Connected Devices", "Telemetry", "Robotics"],
  },
  {
    id: "prototyping-3d",
    icon: "box",
    title: "Prototyping & 3D Design",
    description:
      "Custom enclosures, PCB designing, 3D modelling, 3D printing and functional prototypes.",
    tags: ["PCB Design", "CAD", "3D Printing"],
  },
  {
    id: "project-mentorship",
    icon: "graduation",
    title: "Project Mentorship",
    description:
      "Technical guidance, concept explanation, debugging support and personalized online learning sessions.",
    tags: ["1:1 Sessions", "Debugging", "Concept Clarity"],
  },
];

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export const processSteps: ProcessStep[] = [
  {
    number: "01",
    title: "Share Your Idea",
    description:
      "Tell us about your project requirements, interests and deadline.",
  },
  {
    number: "02",
    title: "Consultation & Planning",
    description:
      "We discuss feasibility, technologies, components and estimated costs.",
  },
  {
    number: "03",
    title: "Development",
    description:
      "We provide technical support throughout the development, prototyping and testing process.",
  },
  {
    number: "04",
    title: "Understand Your Project",
    description:
      "We conduct personalized online sessions to explain the code, hardware, working principles and technical concepts.",
  },
  {
    number: "05",
    title: "Final Support",
    description:
      "We help with troubleshooting and preparation for project demonstrations.",
  },
];

export interface BenefitItem {
  id: string;
  title: string;
  description: string;
  icon:
    | "user-check"
    | "wrench"
    | "sliders"
    | "receipt"
    | "layers"
    | "book-open"
    | "calendar-check"
    | "life-buoy";
}

export const benefits: BenefitItem[] = [
  {
    id: "mentorship",
    title: "Personalized technical mentorship",
    description:
      "Direct online sessions tailored to your pace and academic background.",
    icon: "user-check",
  },
  {
    id: "practical",
    title: "Practical engineering experience",
    description:
      "Build real circuits, firmware, and software instead of relying on theory alone.",
    icon: "wrench",
  },
  {
    id: "customized",
    title: "Customized project solutions",
    description:
      "Every build is scoped around your topic, constraints, and available timeline.",
    icon: "sliders",
  },
  {
    id: "pricing",
    title: "Transparent pricing",
    description:
      "Clear cost breakdowns for components, fabrication, and mentorship upfront.",
    icon: "receipt",
  },
  {
    id: "full-stack",
    title: "Hardware and software expertise",
    description:
      "Seamless integration across microcontrollers, PCBs, mobile apps, web dashboards, and AI.",
    icon: "layers",
  },
  {
    id: "concept-focused",
    title: "Concept-focused learning",
    description:
      "We walk you through the why behind every circuit, library, and algorithm.",
    icon: "book-open",
  },
  {
    id: "deadline-oriented",
    title: "Deadline-oriented development",
    description:
      "Structured milestones aligned with your college reviews and demo schedule.",
    icon: "calendar-check",
  },
  {
    id: "troubleshooting",
    title: "Technical troubleshooting support",
    description:
      "Hands-on debugging help when sensors, code, or power stages behave unexpectedly.",
    icon: "life-buoy",
  },
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const faqs: FaqItem[] = [
  {
    question: "Do you provide support for mini projects and final-year projects?",
    answer:
      "Yes. We work with college students on both mini projects and final-year innovations, as well as personal builds and research prototypes—ranging from simple microcontroller circuits to multi-component IoT, robotics, and AI systems.",
  },
  {
    question: "Can you help me if I don't have a project idea?",
    answer:
      "Yes. Share your department, areas of interest, budget range, and submission timeline in the enquiry form. We can suggest practical, buildable project ideas and discuss the technical scope before you commit.",
  },
  {
    question: "Do you develop both hardware and software projects?",
    answer:
      "Yes. We support embedded hardware (Arduino, ESP32, Raspberry Pi, STM32, sensors, PCBs, and 3D-printed enclosures) as well as software applications, web dashboards, mobile interfaces, IoT backends, and computer vision models.",
  },
  {
    question: "How much does project development cost?",
    answer:
      "Cost depends on project complexity, required hardware components, enclosure or PCB fabrication, and the level of mentorship support needed. After reviewing your requirements, we share a clear estimate before work begins.",
  },
  {
    question: "Will you explain how the project works?",
    answer:
      "Yes—that is central to how we work. Through personalized online sessions, we explain the circuit connections, code structure, working principles, and technologies used so you can understand, present, and defend your project with confidence.",
  },
  {
    question: "Can you help with an existing unfinished project?",
    answer:
      "Yes. If you already have code, components, or a partial prototype that is stuck, share what you have built so far and the specific issues you are facing. We can review the setup, help debug it, and plan the remaining steps.",
  },
  {
    question: "How long does project development take?",
    answer:
      "Timelines vary based on scope and component availability. Straightforward software or microcontroller mini projects typically take less time than custom PCB, enclosure, or multi-sensor final-year systems. We confirm realistic milestones during consultation.",
  },
  {
    question: "Do you provide online mentorship?",
    answer:
      "Yes. We conduct dedicated online mentorship sessions covering circuit walkthroughs, firmware and software explanation, live debugging, and preparation for project demonstrations and technical reviews.",
  },
];
