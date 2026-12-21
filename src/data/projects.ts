/**
 * Centralized, data-driven project portfolio for Dream Projects.
 *
 * To add a new project:
 * 1. Place its cover image inside `public/images/<folder>/`.
 * 2. Append a new object to the `projects` array below.
 * 3. It will automatically appear on the homepage, `/projects`, sitemap,
 *    and generate its own `/projects/[slug]` detail page.
 *
 * Set `isPlaceholderImage: false` once an entry uses real photographs of a
 * completed build.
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
  primaryCategory: ProjectCategory | (string & {});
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
    slug: "biometric-smart-pill-dispenser",
    name: "Biometric Smart Pill Dispenser & Alert Band",
    shortDescription:
      "An automated medication dispenser with fingerprint authentication, scheduled rotary dispensing, and a companion wearable alert band.",
    categories: ["Hardware", "IoT"],
    primaryCategory: "Hardware + software",
    coverImage:
      "/images/Automatic pill dispenser with safety bands/feem_f0bc5a027ee96_IMG20260208121924.jpg",
    coverAlt:
      "Biometric Smart Pill Dispenser showing multi-compartment rotary carousel, backlit LCD displaying scheduled time, push button, and glowing green fingerprint sensor",
    isPlaceholderImage: false,
    technologies: [
      "Biometric Sensor",
      "Stepper Motor",
      "RTC Module",
      "3D Printing",
      "Wearable Band",
    ],
    overview:
      "A smart healthcare prototype combining a multi-slot 3D-printed rotary pill carousel, real-time clock scheduling, fingerprint verification, and a companion wearable wrist unit to support safe and timely medication access.",
    problemStatement:
      "Missing scheduled doses or accidentally taking the wrong medication is a common risk for elderly patients and long-term care setups. Standard pill boxes neither verify who accesses the compartment nor provide active schedule reminders.",
    proposedSolution:
      "We built an enclosed rotary dispenser indexed by a stepper motor and controlled by an RTC-backed microcontroller. Access is gated through an optical fingerprint sensor, live schedule status appears on an onboard 16×2 LCD, and a compact 3D-printed safety wristband provides portable alerting.",
    keyFeatures: [
      "Multi-compartment 3D-printed rotary carousel with indexed slot delivery",
      "Optical fingerprint authentication before unlocking scheduled doses",
      "RTC-backed schedule display showing current time and next dosage",
      "Dedicated labelled perfboard wiring for power, stepper, RTC, and sensors",
      "Companion 3D-printed wearable safety band with adjustable strap",
    ],
    workingPrinciple: [
      "The microcontroller reads real-time date and time continuously from the RTC module and displays status on the front LCD.",
      "When a scheduled medication window arrives, the system notifies the user and arms the fingerprint sensor.",
      "After verifying an enrolled fingerprint, the controller drives the stepper motor to rotate the next compartment under the delivery cutout.",
      "The companion wearable unit supports portable reminder alerts away from the dispenser base.",
    ],
    gallery: [
      {
        src: "/images/Automatic pill dispenser with safety bands/feem_f0bc5a027ee96_IMG20260208121924.jpg",
        alt: "Powered Biometric Smart Pill Dispenser showing rotary carousel, live LCD, and active green fingerprint sensor",
        caption:
          "Completed dispenser unit displaying live time, multi-slot carousel, and active fingerprint verification.",
      },
      {
        src: "/images/Automatic pill dispenser with safety bands/feem_f0bc5a027ee96_IMG20260129001506.jpg",
        alt: "Biometric Smart Pill Dispenser enclosure with top dispensing lid installed",
        caption:
          "Enclosed unit with top slot-masking cover and recessed front panel cutouts.",
      },
      {
        src: "/images/Automatic pill dispenser with safety bands/feem_f0bc5a027ee96_IMG20260131173433.jpg",
        alt: "Internal labelled perfboard with connectors for fingerprint sensor, RTC, stepper, button, and power regulator",
        caption:
          "Modular controller perfboard with buck regulator and clearly labelled sensor/actuator headers.",
      },
      {
        src: "/images/Automatic pill dispenser with safety bands/feem_f0bc5a027ee96_IMG20260208122039.jpg",
        alt: "3D-printed wearable safety band enclosure with black strap",
        caption:
          "Companion 3D-printed wearable safety band fitted with an adjustable wrist strap.",
      },
      {
        src: "/images/Automatic pill dispenser with safety bands/feem_f0bc5a027ee96_IMG20260208122022.jpg",
        alt: "Open interior view of the 3D-printed wearable safety band housing",
        caption:
          "Internal bay of the compact wearable alert band enclosure prior to final assembly.",
      },
    ],
  },
  {
    slug: "assistive-vision-system",
    name: "Assistive Vision System",
    shortDescription:
      "An AI-powered assistive technology prototype with object detection and voice-based assistance.",
    categories: ["AI & ML", "Hardware", "Robotics"],
    primaryCategory: "AI & ML Software",
    coverImage: "/images/projects/assistive-vision.jpg",
    coverAlt:
      "Assistive Vision System prototype featuring navy 3D-printed smart glasses with micro-camera, audio earpiece, and pocket compute unit",
    isPlaceholderImage: true,
    technologies: [
      "Edge AI",
      "Python",
      "Text-to-Speech",
      "Camera Module",
      "3D Printing",
    ],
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
        caption:
          "Wearable camera frame, open-ear audio module, braided tether, and pocket compute unit.",
        isPlaceholder: true,
      },
    ],
  },
  {
    slug: "automatic-smart-bell-system",
    name: "Automatic Smart Bell System",
    shortDescription:
      "A microcontroller-based automated college bell controller with real-time scheduling, button navigation, and relay switching.",
    categories: ["Hardware", "IoT"],
    primaryCategory: "Hardware",
    coverImage:
      "/images/automatic bell for colleges/feem_f0bc5a027ee96_IMG20260324135340.jpg",
    coverAlt:
      "Automatic Smart Bell System inside white enclosure showing backlit LCD displaying AUTOMATIC BELL SYSTEM and four blue push-button controls",
    isPlaceholderImage: false,
    technologies: [
      "Microcontroller",
      "RTC Module",
      "16×2 LCD",
      "Relay Control",
      "Perfboard PCB",
    ],
    overview:
      "A dependable scheduling controller engineered to automate college, school, and workshop bell timings without manual switching. Built inside a compact enclosure with front-panel controls and battery-backed timekeeping.",
    problemStatement:
      "Relying on manual bell operation frequently leads to missed periods, inconsistent ring durations, and added administrative effort—especially when schedules switch between regular classes, exam days, and special events.",
    proposedSolution:
      "We engineered an embedded bell controller combining a 40-pin microcontroller, battery-backed RTC module, voltage regulation, relay isolation, four tactile front buttons, and a backlit 16×2 LCD inside a clean protective enclosure.",
    keyFeatures: [
      "Battery-backed RTC module preserving accurate time across power outages",
      "Four front-panel push buttons for easy menu and schedule configuration",
      "Relay output stage with screw terminals for safe external bell wiring",
      "Backlit 16×2 LCD displaying system status and active clock schedule",
      "Hand-soldered custom perfboard layout verified against schematic",
    ],
    workingPrinciple: [
      "At startup, the microcontroller initializes the RTC module, loads the configured timetable, and greets the operator on the LCD.",
      "Every second, the firmware checks the current RTC timestamp against stored period trigger entries.",
      "When a scheduled match occurs, the controller energizes the relay for the set pulse duration to ring the connected bell.",
      "Operators can update timings or switch operating modes directly from the four front-panel buttons.",
    ],
    gallery: [
      {
        src: "/images/automatic bell for colleges/feem_f0bc5a027ee96_IMG20260324135340.jpg",
        alt: "Finished Automatic Smart Bell System enclosure displaying AUTOMATIC BELL SYSTEM on LCD",
        caption:
          "Completed enclosure with backlit 16×2 LCD, four control buttons, and external DC jack.",
      },
      {
        src: "/images/automatic bell for colleges/feem_f0bc5a027ee96_IMG20260318161910.jpg",
        alt: "Internal perfboard showing 40-pin microcontroller, LCD, RTC module, buck converter, four yellow buttons, and blue relay",
        caption:
          "Populated controller board with 40-pin MCU, RTC, buck converter, relay, and tactile buttons.",
      },
      {
        src: "/images/automatic bell for colleges/feem_f0bc5a027ee96_IMG20260315163252.jpg",
        alt: "Hand-soldered underside of the Automatic Smart Bell System perfboard in front of circuit schematic",
        caption:
          "Solder-side routing verification alongside the reference circuit schematic.",
      },
    ],
  },
  {
    slug: "smart-water-treatment-system",
    name: "Smart Water Treatment System",
    shortDescription:
      "An automated water quality monitoring and treatment prototype using pH and temperature sensing, Arduino control, and relay-driven stages.",
    categories: ["IoT", "Hardware"],
    primaryCategory: "IoT",
    coverImage: "/images/water purifier/IMG20230525175249.jpg",
    coverAlt:
      "Smart Water Treatment System control board showing Arduino, dual relay module, motor driver, and LCD displaying pH and temperature readings",
    isPlaceholderImage: false,
    technologies: [
      "Arduino",
      "pH Sensor",
      "Temp Sensor",
      "Relay Module",
      "16×2 LCD",
    ],
    overview:
      "A compact bench-scale prototype built to continuously monitor water pH and temperature, control transfer and filtration stages through relays and pump drivers, and present live readings directly on an onboard 16×2 LCD.",
    problemStatement:
      "Manual water quality testing is slow, intermittent, and prone to human error. Small-scale storage setups and student laboratories often lack a low-cost way to monitor parameters continuously and route water through automated stages.",
    proposedSolution:
      "This prototype integrates pH and temperature probes with an Arduino controller, dual-channel relay switching, motor driver stage, and multi-chamber containers. Sensor values are displayed live alongside system state on a backlit LCD.",
    keyFeatures: [
      "Continuous real-time pH and temperature monitoring on a 16×2 LCD",
      "Arduino-controlled multi-chamber fluid transfer and filtration staging",
      "Dual-channel relay module and driver board for pump/valve actuation",
      "Clear status indicator displaying water state and active operating mode",
      "Accessible modular layout suitable for lab testing and live demonstrations",
    ],
    workingPrinciple: [
      "The pH and temperature probes continuously feed live water measurements to the Arduino controller.",
      "Firmware converts raw analog signals into calibrated pH and temperature values.",
      "Readings are evaluated against configured safe thresholds to determine treatment state.",
      "Relay channels and the driver stage energize connected pumps to transfer or circulate water across chambers.",
      "Live metrics and status labels update continuously on the front LCD display.",
    ],
    gallery: [
      {
        src: "/images/water purifier/IMG20230525175249.jpg",
        alt: "Closeup of the Arduino water purifier control board with glowing LCD showing Ph:4.10 temp:31 Clean",
        caption:
          "Arduino controller board, relay and driver stages, and live pH/temperature LCD readout.",
      },
      {
        src: "/images/water purifier/IMG20230527164828 (1).jpg",
        alt: "Full multi-chamber water purifier prototype rig connected to controller board",
        caption:
          "Complete benchtop test rig connecting multi-stage water chambers, tubing, pump, and control board.",
      },
    ],
  },
  {
    slug: "desktop-2axis-cnc-plotter",
    name: "2-Axis Desktop CNC Pen Plotter",
    shortDescription:
      "A 3D-printed XY gantry pen plotter featuring dual stepper motors, timing belt drives, linear guide rods, and a servo pen-lift mechanism.",
    categories: ["Robotics", "Hardware"],
    primaryCategory: "Robotics",
    coverImage: "/images/cnc plotter/PXL_20230430_054453897.jpg",
    coverAlt:
      "Overhead view of 3D-printed blue and yellow 2-axis CNC pen plotter drawing a detailed cat sketch using dual stepper motors, belts, and servo pen holder",
    isPlaceholderImage: false,
    technologies: [
      "Stepper Motors",
      "Belt Drive",
      "Servo Pen Lift",
      "3D-Printed Gantry",
      "G-Code",
    ],
    overview:
      "A custom desktop XY drawing machine constructed with precision 3D-printed brackets, stainless steel linear guide rods, belt-driven stepper axes, and a micro-servo pen lift assembly capable of plotting vector artwork accurately.",
    problemStatement:
      "Commercial CNC plotters and laser engravers can be costly for engineering students learning motion control, kinematics, and G-code interpretation. A compact open-frame plotter makes CNC fundamentals hands-on and affordable.",
    proposedSolution:
      "We assembled a rigid two-axis Cartesian gantry using custom blue and yellow 3D-printed carriages, dual NEMA-style stepper motors with timing belts, and a servo-actuated pen carriage driven by microcontroller motion firmware.",
    keyFeatures: [
      "Rigid 3D-printed XY gantry mounted on dual steel linear guide rods",
      "Belt-driven stepper motor motion along both X and Y axes",
      "Micro-servo pen lift mechanism for clean travel and sharp line work",
      "Supports vector drawings converted into standard G-code toolpaths",
      "Open desktop frame ideal for demonstrating CNC motion control principles",
    ],
    workingPrinciple: [
      "Vector artwork or text is converted into coordinate-based G-code instructions on a host computer.",
      "Motion control firmware parses each line segment into synchronized step pulses for the X and Y stepper motors.",
      "Timing belts translate rotational motor steps into smooth linear carriage movement along the steel guide rods.",
      "Between strokes, the micro-servo raises and lowers the pen tip precisely onto the drawing sheet.",
    ],
    gallery: [
      {
        src: "/images/cnc plotter/PXL_20230430_054453897.jpg",
        alt: "2-Axis Desktop CNC Pen Plotter mid-operation sketching a cartoon cat on paper",
        caption:
          "Overhead view of the belt-driven XY gantry actively plotting a vector sketch on paper.",
      },
    ],
  },
  {
    slug: "smart-water-heater-auto-cutoff",
    name: "Smart Water Heater Auto-Cutoff Controller",
    shortDescription:
      "An ESP8266-based inline safety controller with a heavy-duty power contactor, enclosed switch socket, and automatic heater cutoff.",
    categories: ["IoT", "Hardware"],
    primaryCategory: "IoT",
    coverImage:
      "/images/automatic heater cutoff/IMG20250430182735 (1).jpg",
    coverAlt:
      "Enclosed white Smart Water Heater Auto-Cutoff Controller featuring switch, socket, inline brass pipe connectors, and 3-pin power cord",
    isPlaceholderImage: false,
    technologies: [
      "ESP8266",
      "Power Contactor",
      "AC-DC Module",
      "Inline Ports",
      "Safety Enclosure",
    ],
    overview:
      "A rugged, wall-mountable electrical safety prototype designed to automatically cut power to water heaters once preset temperature or operating conditions are reached, reducing wasted energy and overheating risks.",
    problemStatement:
      "Forgetting to switch off high-wattage water heaters leads to unnecessary electricity consumption, element wear, and safety hazards in homes and hostels. Ordinary timers cannot adapt to actual heating conditions.",
    proposedSolution:
      "We integrated an ESP8266 Wi-Fi microcontroller, isolated AC-DC power supply, heavy-duty power contactor, and status indicator inside a sturdy insulated enclosure equipped with a front switch, socket, and inline brass pipe ports.",
    keyFeatures: [
      "Heavy-duty power contactor suited for high-current heater loads",
      "ESP8266 controller enabling smart logic and Wi-Fi expansion",
      "Dedicated enclosed AC-DC module for clean low-voltage control power",
      "Insulated wall-mount housing with front power switch and output socket",
      "Brass inline fittings supporting thermal/flow integration",
    ],
    workingPrinciple: [
      "AC mains enters the unit through the 3-pin cord, feeding both the power contactor load path and the internal AC-DC supply.",
      "The ESP8266 monitors sensor/cutoff inputs and drives the contactor coil to turn the heater outlet on or off.",
      "When the target cutoff condition is triggered, the controller de-energizes the contactor to isolate the heater completely.",
      "An indicator LED provides immediate visual confirmation of live switching status.",
    ],
    gallery: [
      {
        src: "/images/automatic heater cutoff/IMG20250430182735 (1).jpg",
        alt: "Finished Smart Water Heater Auto-Cutoff Controller box with switch, socket, brass ports, and plug",
        caption:
          "Completed insulated enclosure with switch, socket, inline brass ports, and 3-pin mains cord.",
      },
      {
        src: "/images/automatic heater cutoff/IMG20250430112641.jpg",
        alt: "Internal view of ESP8266, AC-DC supply module, and heavy-duty contactor wired inside enclosure",
        caption:
          "Internal layout featuring the ESP8266 board, AC-DC module, heavy-duty contactor, and status LED.",
      },
    ],
  },
  {
    slug: "smart-food-delivery-rover",
    name: "Smart Food Delivery Rover",
    shortDescription:
      "A four-wheel-drive robotic delivery cart prototype with stacked carrying trays, onboard control electronics, and an adjustable smartphone mount.",
    categories: ["Robotics", "Hardware", "IoT"],
    primaryCategory: "Robotics",
    coverImage: "/images/food cart/IMG20220607141953.jpg",
    coverAlt:
      "Smart Food Delivery Rover side profile showing 4WD high-traction wheels, stacked clear storage trays, internal controller electronics, and front smartphone holder",
    isPlaceholderImage: false,
    technologies: [
      "4WD Chassis",
      "Microcontroller",
      "Motor Driver",
      "Smartphone Mount",
      "Battery Powered",
    ],
    overview:
      "A compact wheeled robotic cart built for short-range indoor food and item delivery demonstrations. Features a sturdy 4WD drivetrain, stacked food-safe storage trays, a protected electronics bay, and a front adjustable smartphone clamp.",
    problemStatement:
      "Campus canteens, labs, and small venues frequently need short-distance tray transport across repetitive paths. Prototyping an agile tabletop-scale rover demonstrates drivetrain control, payload handling, and mobile-assisted navigation.",
    proposedSolution:
      "We engineered a custom 4WD chassis with wide ribbed wheels, high-torque geared motors, enclosed onboard electronics beneath the carrying deck, and an adjustable front bracket allowing a smartphone to act as a camera or display interface.",
    keyFeatures: [
      "Four-wheel-drive geared motor platform with wide ribbed high-grip tires",
      "Stacked carrying tray compartment keeping payload separated from electronics",
      "Protective lower bay shielding microcontroller, wiring, and power modules",
      "Adjustable Action Pro front clamp supporting smartphone camera or UI mounting",
      "Compact footprint built for indoor hallway and table-side testing",
    ],
    workingPrinciple: [
      "Geared DC motors paired with the onboard motor driver propel the four-wheel chassis forward, reverse, and through differential turns.",
      "The microcontroller housed inside the lower tray coordinates speed, direction commands, and wireless control signals.",
      "A mounted smartphone can provide live video streaming, operator interface, or future vision-based guidance.",
      "The upper removable tray safely carries food items or small parcels separately from the battery and wiring bay.",
    ],
    gallery: [
      {
        src: "/images/food cart/IMG20220607141953.jpg",
        alt: "Side view of the Smart Food Delivery Rover showing wheels, dual tray deck, electronics bay, and mount",
        caption:
          "Side profile highlighting the 4WD drivetrain, enclosed electronics bay, stacked tray, and front mount.",
      },
      {
        src: "/images/food cart/IMG20220607143152.jpg",
        alt: "Smart Food Delivery Rover with smartphone mounted in front bracket",
        caption:
          "Rover configured with a mounted smartphone for mobile vision or interface tasks.",
      },
      {
        src: "/images/food cart/IMG20220607143207.jpg",
        alt: "Front view of the Smart Food Delivery Rover showing wheel stance and smartphone clamp",
        caption:
          "Front perspective illustrating wheel clearance, motor mounts, and centered phone bracket.",
      },
    ],
  },
  {
    slug: "iot-smart-home-relay-automation",
    name: "IoT Smart Home Relay Automation Board",
    shortDescription:
      "A compact 4-channel Wi-Fi appliance controller built around an ESP8266 NodeMCU and integrated isolated AC-DC power supply.",
    categories: ["IoT", "Hardware", "Software"],
    primaryCategory: "IoT",
    coverImage: "/images/home automation/IMG20220723094947 - Copy.jpg",
    coverAlt:
      "4-channel IoT Smart Home Relay Automation perfboard featuring ESP8266 NodeMCU, four blue relays, HLK-10M05 AC-DC power module, transistor drivers, and screw terminals",
    isPlaceholderImage: false,
    technologies: [
      "ESP8266",
      "4-Channel Relay",
      "HLK-10M05 PSU",
      "Wi-Fi Control",
      "Screw Terminals",
    ],
    overview:
      "A self-contained Wi-Fi home automation controller designed to switch up to four electrical loads cleanly from a single board, combining an onboard AC-to-DC supply, transistor-driven relays, and terminal block outputs.",
    problemStatement:
      "Prototype smart home builds often depend on fragile breadboards and separate USB phone chargers, creating tangled wiring and reliability issues when controlling real room appliances.",
    proposedSolution:
      "We consolidated an ESP8266 NodeMCU, four independently switched relay channels, NPN driver circuitry, screw terminal blocks, and a compact Hi-Link HLK-10M05 (100–240V AC to 5V DC 2A) power supply onto one sturdy perfboard.",
    keyFeatures: [
      "Four independent relay outputs with dedicated screw terminal connections",
      "Built-in HLK-10M05 isolated AC-DC module eliminating external adapters",
      "Transistor-buffered relay driver stages with indicator and resistor protection",
      "ESP8266 NodeMCU socketed for easy reprogramming and Wi-Fi control",
      "Compact perfboard layout suitable for junction boxes and wall enclosures",
    ],
    workingPrinciple: [
      "Mains AC power feeds the HLK-10M05 module to produce a regulated 5V DC rail for the NodeMCU and relay coils.",
      "The ESP8266 connects to local Wi-Fi and listens for switching commands from a web dashboard or mobile interface.",
      "Each active GPIO pin triggers a transistor driver stage to energize its corresponding relay coil safely.",
      "Closed relay contacts switch connected lighting or appliance circuits on and off independently.",
    ],
    gallery: [
      {
        src: "/images/home automation/IMG20220723094947 - Copy.jpg",
        alt: "Completed 4-channel ESP8266 relay controller board with HLK-10M05 power supply",
        caption:
          "4-channel Wi-Fi relay automation board integrating NodeMCU, driver stages, terminals, and HLK-10M05 PSU.",
      },
      {
        src: "/images/home automation/IMG20220621085558 - Copy.jpg",
        alt: "Compact NodeMCU ESP8266 breakout board on perfboard with voltage regulator",
        caption:
          "Compact single-node ESP8266 controller prototype with onboard regulation and pin headers.",
      },
    ],
  },
  {
    slug: "digital-logic-binary-lock",
    name: "Digital Logic Binary Combination Lock",
    shortDescription:
      "A discrete-logic hardware lock featuring dual 4-bit DIP switches, logic comparator ICs, USB-C power input, and a relay output.",
    categories: ["Hardware"],
    primaryCategory: "Hardware",
    coverImage: "/images/binary lock/feem_f0bc5a027ee96_IMG20251021130912.jpg",
    coverAlt:
      "Hand-assembled Digital Logic Binary Combination Lock board showing four logic ICs, pink 4-bit DIP switches, USB-C power module, and blue relay",
    isPlaceholderImage: false,
    technologies: [
      "Digital Logic ICs",
      "DIP Switches",
      "Relay Output",
      "USB-C Power",
      "Perfboard Build",
    ],
    overview:
      "A pure digital electronics security prototype implemented entirely with discrete logic ICs—without any microcontroller or firmware—comparing a user-entered binary code against a preset key to actuate a relay lock.",
    problemStatement:
      "Understanding Boolean algebra, comparators, and gate-level hardware design is much clearer when built physically instead of simulated only in software. Students often need tangible digital logic builds for core electronics courses.",
    proposedSolution:
      "We hand-soldered a clean single-board binary lock using dual 4-bit DIP switches (preset code and input entry), four discrete logic ICs with pull-down resistors, a regulated USB-C 5V power module, and a transistor-driven output relay.",
    keyFeatures: [
      "100% microcontroller-free implementation using discrete digital logic ICs",
      "Separate DIP switch banks for entering and configuring binary combinations",
      "Onboard USB-C power module for convenient 5V bench powering",
      "Output relay stage with screw terminals ready to drive a solenoid or buzzer",
      "Tidy hand-routed solder traces and organized jumper bus wiring",
    ],
    workingPrinciple: [
      "One set of 4-bit DIP switches defines the target binary combination, while the second set accepts user input bits.",
      "Logic gate ICs evaluate bit-by-bit equality across every switch pair simultaneously.",
      "Only when every input bit matches its corresponding preset bit does the combined output go HIGH.",
      "The matching HIGH signal drives the switching transistor and energizes the blue output relay to unlock.",
    ],
    gallery: [
      {
        src: "/images/binary lock/feem_f0bc5a027ee96_IMG20251021130912.jpg",
        alt: "Top component side of Digital Logic Binary Combination Lock perfboard",
        caption:
          "Component-side layout with DIP switches, four logic ICs, resistors, USB-C module, and relay.",
      },
      {
        src: "/images/binary lock/feem_f0bc5a027ee96_IMG20251021130859.jpg",
        alt: "Soldered copper trace routing on underside of the binary lock perfboard",
        caption:
          "Hand-soldered point-to-point tracks on the underside of the board.",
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
