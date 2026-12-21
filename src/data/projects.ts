/**
 * Centralized, data-driven project portfolio for Dream Projects.
 *
 * To add a new project:
 * 1. Place its cover image inside `public/images/projects/`.
 * 2. Append a new object to the `projects` array below.
 * 3. It will automatically appear on the homepage, `/projects`, sitemap,
 *    and generate its own `/projects/[slug]` detail page.
 *
 * Set `isPlaceholderImage: false` once you replace an entry's illustrative
 * prototype photograph with an actual photo of your finished build.
 */

export type ProjectCategory =
  | "Hardware"
  | "Software"
  | "IoT"
  | "AI & ML"
  | "Robotics";

export const PROJECT_FILTERS = [
  "All Projects",
  "Hardware",
  "Software",
  "IoT",
  "AI & ML",
  "Robotics",
] as const;

export type ProjectFilter = (typeof PROJECT_FILTERS)[number];

export interface ProjectGalleryItem {
  src: string;
  alt: string;
  caption: string;
  isPlaceholder?: boolean;
}

export interface Project {
  slug: string;
  name: string;
  shortDescription: string;
  categories: ProjectCategory[];
  primaryCategory: ProjectCategory;
  coverImage: string;
  coverAlt: string;
  isPlaceholderImage: boolean;
  technologies: string[];
  overview: string;
  problemStatement: string;
  proposedSolution: string;
  keyFeatures: string[];
  workingPrinciple: string[];
  gallery: ProjectGalleryItem[];
  /**
   * Optional YouTube embed URL or direct MP4 URL for a project demonstration.
   * Leave undefined/empty when no video is uploaded yet.
   */
  demoVideoUrl?: string;
}

export const projects: Project[] = [
  {
    slug: "smart-water-treatment-system",
    name: "Smart Water Treatment System",
    shortDescription:
      "An automated water quality monitoring and treatment prototype using pH and turbidity sensors.",
    categories: ["IoT", "Hardware"],
    primaryCategory: "IoT",
    coverImage: "/images/projects/smart-water-treatment.jpg",
    coverAlt:
      "Smart Water Treatment System prototype with acrylic chambers, submersible micro-pump, pH and turbidity sensors, ESP32 board, and OLED display",
    isPlaceholderImage: true,
    technologies: ["ESP32", "pH Sensor", "Turbidity Sensor", "OLED", "Micro-Pump"],
    overview:
      "A compact bench-scale prototype engineered to continuously evaluate water clarity and acidity, trigger corrective filtration or circulation stages automatically, and display real-time sensor readings on an onboard OLED interface.",
    problemStatement:
      "Manual water quality testing is slow, intermittent, and prone to human error. Small-scale storage units and campus laboratories often lack an affordable way to continuously verify water parameters before usage or discharge.",
    proposedSolution:
      "This prototype integrates calibrated pH and turbidity probes with an ESP32 microcontroller, relay-driven micro-pumps, and dual acrylic treatment chambers. Sensor values are filtered in firmware to minimize electrical noise, shown live on an OLED screen, and optionally streamed over Wi-Fi for remote monitoring.",
    keyFeatures: [
      "Continuous real-time pH and turbidity measurement",
      "Automated pump actuation based on configurable safe thresholds",
      "Local OLED readout for immediate bench-side verification",
      "Modular acrylic chambers for easy cleaning and sensor calibration",
      "Wi-Fi telemetry readiness via ESP32 for dashboard integration",
    ],
    workingPrinciple: [
      "Analog signals from the pH and turbidity probes pass through signal-conditioning circuitry into the ESP32 ADC pins.",
      "Firmware applies moving-average filtering and calibration equations to compute reliable pH and NTU values.",
      "Computed readings are compared against preset upper and lower limits stored in the controller.",
      "When values drift outside the acceptable band, the controller energizes the transfer/treatment micro-pump stage until water parameters stabilize.",
      "Live status and sensor metrics update continuously on the OLED display and can be forwarded to an IoT dashboard.",
    ],
    gallery: [
      {
        src: "/images/projects/smart-water-treatment.jpg",
        alt: "Full benchtop layout of the Smart Water Treatment System prototype",
        caption: "Dual-chamber prototype showing sensors, micro-pump, ESP32, and live OLED telemetry.",
        isPlaceholder: true,
      },
    ],
  },
  {
    slug: "automatic-smart-bell-system",
    name: "Automatic Smart Bell System",
    shortDescription:
      "A microcontroller-based automated bell system with real-time scheduling and configurable operating modes.",
    categories: ["Hardware", "IoT"],
    primaryCategory: "Hardware",
    coverImage: "/images/projects/automatic-smart-bell.jpg",
    coverAlt:
      "Automatic Smart Bell System enclosed in a navy and white 3D-printed housing with ESP32, RTC module, relay, LCD screen, and electric metal bell",
    isPlaceholderImage: true,
    technologies: ["ESP32", "RTC Module", "Relay Control", "LCD Display", "3D Enclosure"],
    overview:
      "A dependable scheduling controller built to automate school, college, and workshop bell timings without manual switching. Housed in a custom 3D-printed enclosure, it preserves accurate timekeeping even across power interruptions.",
    problemStatement:
      "Relying on manual bell operation frequently leads to missed periods, inconsistent ring durations, and added administrative effort—especially when schedules switch between regular classes, exam days, and special events.",
    proposedSolution:
      "We engineered an embedded bell controller combining a real-time clock (RTC) module, isolated relay driver, front-panel LCD readout, and selectable schedule profiles. The enclosure protects internal electronics while keeping the display and configuration interface easily accessible.",
    keyFeatures: [
      "Battery-backed RTC module for accurate timekeeping during power loss",
      "Configurable bell durations and multiple operating mode profiles",
      "Electrically isolated relay stage for safe bell actuation",
      "Clear front LCD displaying current time and active schedule state",
      "Compact custom 3D-printed enclosure designed for wall mounting",
    ],
    workingPrinciple: [
      "At startup, the microcontroller initializes the RTC module, loads the selected schedule table, and updates the LCD clock.",
      "Every second, the firmware compares the current hour, minute, and second against scheduled trigger entries.",
      "When a scheduled match occurs, the controller drives the relay for the configured pulse duration to ring the electric bell.",
      "Operating mode switches allow quick transitions between regular timetables, examination schedules, or manual override.",
    ],
    gallery: [
      {
        src: "/images/projects/automatic-smart-bell.jpg",
        alt: "Open-top view of the Automatic Smart Bell System controller wired to an electric bell",
        caption: "Controller enclosure with RTC, relay isolation stage, front LCD, and external bell wiring.",
        isPlaceholder: true,
      },
    ],
  },
  {
    slug: "ai-powered-shopping-cart",
    name: "AI-Powered Shopping Cart",
    shortDescription:
      "An intelligent shopping cart prototype using computer vision and automated product recognition.",
    categories: ["AI & ML", "Software", "Robotics"],
    primaryCategory: "AI & ML",
    coverImage: "/images/projects/ai-shopping-cart.jpg",
    coverAlt:
      "AI-Powered Shopping Cart prototype with articulated camera arm, navy electronics housing, and angled touchscreen interface",
    isPlaceholderImage: true,
    technologies: ["Raspberry Pi", "Computer Vision", "Python", "OpenCV", "Touch UI"],
    overview:
      "A smart retail prototype that identifies items placed inside the cart basket using an overhead camera module and updates an onboard digital billing interface in real time, streamlining checkout workflows.",
    problemStatement:
      "Conventional barcode-based checkouts require manual item scanning and create queues during peak hours. Prototyping automated cart recognition demonstrates how edge AI and embedded vision can accelerate everyday retail experiences.",
    proposedSolution:
      "An articulated camera arm mounted above the cart feeds frames into a lightweight computer vision model running on an embedded compute unit. Detected products are matched against a local item catalog and immediately reflected on a mounted touchscreen interface.",
    keyFeatures: [
      "Overhead camera mount positioned for consistent basket visibility",
      "Real-time object detection pipeline tuned for embedded hardware",
      "Minimal touchscreen UI showing detected items and running subtotal",
      "Add/remove verification workflow to reduce miscounts",
      "Modular electronics bay housing power and compute components cleanly",
    ],
    workingPrinciple: [
      "The camera continuously captures frames of the basket interior whenever motion or state change is detected.",
      "Image preprocessing normalizes lighting and crops the region of interest inside the cart.",
      "A trained object detection model classifies each item and outputs bounding boxes with confidence scores.",
      "Confirmed detections update the active cart session on the touchscreen software interface along with catalog pricing.",
    ],
    gallery: [
      {
        src: "/images/projects/ai-shopping-cart.jpg",
        alt: "Side view of the AI-Powered Shopping Cart prototype",
        caption: "Brushed aluminum prototype frame with camera arm, compute enclosure, and angled display.",
        isPlaceholder: true,
      },
    ],
  },
  {
    slug: "assistive-vision-system",
    name: "Assistive Vision System",
    shortDescription:
      "An AI-powered assistive technology prototype with object detection and voice-based assistance.",
    categories: ["AI & ML", "Hardware", "Robotics"],
    primaryCategory: "AI & ML",
    coverImage: "/images/projects/assistive-vision.jpg",
    coverAlt:
      "Assistive Vision System prototype featuring navy 3D-printed smart glasses with micro-camera, audio earpiece, and pocket compute unit",
    isPlaceholderImage: true,
    technologies: ["Edge AI", "Python", "Text-to-Speech", "Camera Module", "3D Printing"],
    overview:
      "A lightweight wearable prototype designed to help visually impaired users understand their immediate surroundings through real-time object detection and concise spoken feedback.",
    problemStatement:
      "Navigating unfamiliar indoor and outdoor spaces poses daily challenges when visual cues cannot be perceived directly. Compact, affordable assistive prototypes that convert visual information into clear audio prompts can significantly improve spatial awareness.",
    proposedSolution:
      "This system pairs a discreet frame-mounted micro-camera and side audio module with a pocket-sized compute unit over a single braided cable. Running detection locally helps minimize latency and preserves user privacy while speaking only prioritized object announcements.",
    keyFeatures: [
      "Lightweight 3D-printed glasses mount with integrated micro-camera",
      "Pocket-sized compute enclosure separating weight and heat from the frame",
      "Real-time object detection with configurable confidence filtering",
      "Natural text-to-speech audio alerts routed to an open-ear earpiece",
      "Low-latency offline processing without requiring constant internet access",
    ],
    workingPrinciple: [
      "The micro-camera mounted on the glasses frame streams video frames to the pocket compute unit.",
      "An optimized neural network analyzes frames to identify common obstacles and everyday objects.",
      "A prioritization layer filters duplicate detections so the user receives concise, non-repetitive guidance.",
      "Selected descriptions are synthesized into speech and delivered through the side-mounted audio earpiece.",
    ],
    gallery: [
      {
        src: "/images/projects/assistive-vision.jpg",
        alt: "Assistive Vision System wearable frame connected to pocket compute unit",
        caption: "Wearable camera frame, open-ear audio module, braided tether, and pocket compute unit.",
        isPlaceholder: true,
      },
    ],
  },
  {
    slug: "custom-programmable-macropad",
    name: "Custom Programmable Macropad",
    shortDescription:
      "A programmable hardware input device featuring customizable keys, rotary encoders and an OLED display.",
    categories: ["Hardware", "Software"],
    primaryCategory: "Hardware",
    coverImage: "/images/projects/programmable-macropad.jpg",
    coverAlt:
      "Custom Programmable Macropad with brushed aluminum top plate, 3x3 mechanical keys, two knurled rotary encoders, OLED screen, and coiled USB-C cable",
    isPlaceholderImage: true,
    technologies: ["USB HID", "Rotary Encoders", "OLED Display", "PCB Design", "CAD"],
    overview:
      "A desktop macro controller engineered from schematic and enclosure CAD through firmware and keymap layers. Built with mechanical switches, dual rotary encoders, and a crisp OLED indicator for creators, developers, and CAD users.",
    problemStatement:
      "Repetitive keyboard shortcuts, timeline scrubbing, and tool switching interrupt flow during engineering CAD, coding, and editing work. Commercial studio controllers are often expensive or offer limited firmware customization.",
    proposedSolution:
      "We designed a compact 3x3 mechanical macropad with two knurled rotary encoders, USB-C connectivity, and a multi-layer HID firmware architecture. The onboard OLED displays the active layer, volume/zoom state, and quick visual feedback on every input.",
    keyFeatures: [
      "3x3 hot-swappable mechanical switch layout with custom keycap profile",
      "Dual anodized rotary encoders for scrolling, zooming, or precision control",
      "Monochrome OLED display showing active keymap layer and status icons",
      "Multi-layer programmable USB HID firmware supporting custom macros",
      "Precision enclosure combining top metal plate with dark-navy base housing",
    ],
    workingPrinciple: [
      "The microcontroller scans the key matrix with debouncing logic to register single taps, holds, and combos accurately.",
      "Quadrature signals from both rotary encoders are decoded via interrupts to determine rotation direction and step count.",
      "Each event maps through the active keymap layer to standard USB HID keyboard or media control reports.",
      "Whenever layers or modes change, the firmware refreshes the I²C OLED screen immediately.",
    ],
    gallery: [
      {
        src: "/images/projects/programmable-macropad.jpg",
        alt: "Overhead angle of the Custom Programmable Macropad with braided USB-C cable",
        caption: "Brushed aluminum and dark-navy enclosure with dual encoders and monochrome OLED display.",
        isPlaceholder: true,
      },
    ],
  },
  {
    slug: "smart-fire-detection-system",
    name: "Smart Fire Detection System",
    shortDescription:
      "A sensor-based system for detecting potential fire hazards and generating alerts.",
    categories: ["IoT", "Hardware"],
    primaryCategory: "IoT",
    coverImage: "/images/projects/smart-fire-detection.jpg",
    coverAlt:
      "Smart Fire Detection System sensor node on custom blue PCB with ESP32, gas/smoke mesh sensor, flame IR sensor, temperature module, and piezo buzzer",
    isPlaceholderImage: true,
    technologies: ["ESP32", "MQ Gas Sensor", "IR Flame Sensor", "PCB Design", "IoT Alerts"],
    overview:
      "A multi-sensor early warning node built on a custom PCB that cross-checks smoke/gas concentration, infrared flame signatures, and ambient temperature to deliver fast local alarms and remote hazard notifications.",
    problemStatement:
      "Single-sensor alarms can trigger false alerts from dust or steam while missing rapidly developing thermal hazards. Combining multiple sensing modalities improves detection reliability in labs, dorm rooms, and enclosed workspaces.",
    proposedSolution:
      "This compact node integrates an MQ-series gas/smoke sensor, brass IR flame detector, digital temperature sensor, onboard piezo buzzer, and ESP32 controller inside a ventilated 3D-printed enclosure with clear visual status indicators.",
    keyFeatures: [
      "Multi-sensor fusion across smoke/gas, infrared flame, and temperature inputs",
      "Custom compact PCB layout reducing loose wiring and improving reliability",
      "Local acoustic piezo buzzer and dual-color status LEDs",
      "Ventilated matte enclosure allowing natural airflow across sensing elements",
      "Wi-Fi capability for pushing instant hazard alerts over local networks or cloud",
    ],
    workingPrinciple: [
      "The ESP32 continuously samples analog and digital outputs from the gas/smoke, IR flame, and temperature sensors.",
      "Baseline readings are tracked during normal operation, and multi-threshold logic evaluates potential hazard combinations.",
      "If abnormal heat, gas density, or flame IR energy exceeds defined limits, the node transitions into an alert state.",
      "The onboard buzzer and indicator LEDs activate immediately while an optional network alert payload is dispatched.",
    ],
    gallery: [
      {
        src: "/images/projects/smart-fire-detection.jpg",
        alt: "Close-up of the Smart Fire Detection System custom PCB and vented enclosure",
        caption: "Custom PCB integrating ESP32, smoke/gas mesh sensor, flame detector, temperature sensor, and buzzer.",
        isPlaceholder: true,
      },
    ],
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

export function getRelatedProjects(currentSlug: string, limit = 3): Project[] {
  const current = getProjectBySlug(currentSlug);
  if (!current) return projects.slice(0, limit);

  const others = projects.filter((p) => p.slug !== currentSlug);
  const scored = others.map((project) => {
    const sharedCategories = project.categories.filter((c) =>
      current.categories.includes(c)
    ).length;
    return { project, score: sharedCategories };
  });

  scored.sort((a, b) => b.score - a.score);
  return scored.slice(0, limit).map((entry) => entry.project);
}
