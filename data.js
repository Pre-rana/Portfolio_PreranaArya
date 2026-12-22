window.PORTFOLIO_DATA = {
  email: "aryaprerana16@gmail.com",
  resumeUrl: "#resume",
  socials: {
    github: "https://github.com/Pre-rana",
    linkedin: "https://linkedin.com/in/prerana-arya-84b020283",
    x: "https://x.com/PreranaSays",
    instagram: "https://instagram.com/chordially_prerana"
  },
  projects: [
    {
      id: "meetmaster",
      title: "MeetMaster — AI Meeting Intelligence App",
      category: "AI & Systems",
      stack: ["React Native", "Expo", "Gemini API", "Cross-Platform Audio"],
      summary: "MeetMaster is a mobile-first meeting assistant that records or imports audio, transcribes discussions, identifies speakers, and extracts summaries and action items with Gemini AI. Users can ask meeting-specific questions, track deadlines, set reminders, and export the minutes as a PDF.",
      image: null,
      schematic: "meetmaster",
      badge: "AI SYSTEMS",
      live: null,
      code: "https://github.com/Pre-rana/MeetMaster",
      problem: "Meeting context gets scattered across raw recordings, half-written notes, and forgotten action items. Teams need one searchable, structured record immediately after a call.",
      flow: "Audio Capture / Blob Pipeline → Gemini Multimodal Transcription & Extraction → Local Session Store & Q&A Context → Structured PDF Generator",
      decisions: [
        "Decoupled capture, transcription, extraction, and export stages so network hiccups allow clean stage-level retries.",
        "Scoped Q&A context locally per meeting session to prevent cross-meeting hallucination and keep lookup fast.",
        "Enforced structured JSON extraction schemas so speaker turns, owners, and deadlines render reliably into PDFs."
      ]
    },
    {
      id: "delhi-vision",
      title: "DelhiVision — Environmental Intelligence Platform",
      category: "Full-Stack",
      stack: ["React.js", "Leaflet.js", "GeoJSON", "Node.js", "Tailwind CSS"],
      summary: "Selected for Hack4Delhi 2026. Ward-level GIS platform combining air, water, and soil pollution data with health scoring to surface high-impact zones across Delhi.",
      image: "delhi_vision.png",
      schematic: null,
      badge: "HACK4DELHI 2026",
      live: "https://delhi-vision.vercel.app/",
      code: null,
      problem: "Environmental data across air, water, and soil lives in disconnected silos, making ward-level risk assessment and citizen alerts slow and opaque.",
      flow: "Multi-Domain Pollution Feeds → GeoJSON Ward Normalization → Node.js Health Scoring Engine → Interactive Leaflet GIS & Alert Layer",
      decisions: [
        "Normalized air, water, and soil metrics into a unified ward-level GeoJSON schema for side-by-side comparison.",
        "Chose Leaflet.js over heavier map SDKs to keep polygon rendering snappy across hundreds of Delhi wards.",
        "Exposed a composite health score while keeping individual causative layers and citizen safety protocols toggleable."
      ]
    },
    {
      id: "dharohar",
      title: "Dharohar — Artisan Commerce Platform",
      category: "Full-Stack",
      stack: ["HTML", "CSS", "JavaScript"],
      summary: "Digital marketplace connecting Indian artisans to global buyers with streamlined discovery, order management, and logistics workflows.",
      image: "dharohar.png",
      schematic: null,
      badge: "SIH '24 SEMI-FINALIST",
      live: null,
      code: "https://github.com/Pre-rana/Dharohar",
      problem: "Traditional artisans struggle to reach international buyers directly without losing margins to fragmented intermediaries and opaque logistics.",
      flow: "Artisan Catalog Intake → Global Discovery Storefront → Order Management → Logistics & Fulfillment Workflow",
      decisions: [
        "Designed a low-friction storefront and catalog layout tailored for rapid browsing and clear artisan storytelling.",
        "Separated buyer discovery from order and logistics workflows to keep operational steps uncluttered.",
        "Built framework-light for fast load times and straightforward deployment across low-bandwidth environments."
      ]
    },
    {
      id: "linux-file-system",
      title: "Linux Automated File System Utility",
      category: "Security & Low-Level",
      stack: ["C", "Linux OS", "Low-Level File I/O"],
      summary: "Terminal-based directory automation tool built directly on Linux system calls and file I/O to classify and organize large file collections.",
      image: "linux.png",
      schematic: null,
      badge: "LOW-LEVEL SYSTEMS",
      live: null,
      code: "https://github.com/Pre-rana/FileSystemOrganizerLinux",
      problem: "Manual file sorting across large local directories breaks down quickly and introduces naming collisions or accidental overwrites.",
      flow: "Directory Traversal → Linux Metadata Read → Rule-Based Classification → Safe File I/O & Atomic Move",
      decisions: [
        "Used low-level Linux file and directory APIs to control file descriptors, permissions, and OS-level metadata.",
        "Validated source and target paths before executing moves to prevent destructive overwrites.",
        "Isolated classification rules from I/O execution so new directory mappings can be added without rewriting core logic."
      ]
    }
  ],
  experience: [
    {
      date: "DEC 2024 – JAN 2025",
      status: null,
      company: "C-DAC Noida",
      role: "Ethical Hacking & Penetration Testing Intern",
      detail: "Conducted network reconnaissance, packet analysis, and security monitoring using Wireshark, Security Onion, Arkime, and Amass on Linux environments.",
      certificate: "Cybersecurity Internship Certificate CDAC Noida.pdf"
    },
    {
      date: "MAY 2024 – JUL 2024",
      status: null,
      company: "Dept. of AI & DS, IGDTUW",
      role: "Mobile Application Developer Intern",
      detail: "Built UniLog, a Flutter-based mobile ERP application for college academic and administrative workflows; contributed across sprint planning and performance optimization.",
      certificate: "Mobile App Development with AI Internship Certificate Prerana Arya.pdf"
    }
  ]
};
