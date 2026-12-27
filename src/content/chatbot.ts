import { site } from "@/content/site";
import { programs } from "@/content/programs";

export type Cta =
  | { kind: "form"; label: string; service?: string; message?: string }
  | { kind: "whatsapp"; label: string }
  | { kind: "email"; label: string };

export type ChatEntry = {
  id: string;
  /** Text of the quick-reply button that opens this entry */
  label?: string;
  keywords: string[];
  /** Entry only counts if the question contains at least one of these words */
  needs?: string[];
  /** Entry is ignored if the question contains any of these words */
  not?: string[];
  answer: string;
  ctas?: Cta[];
  /** Ids of entries offered as follow-up buttons */
  replies?: string[];
};

export const botName = "Expedite Assistant";
export const greeting =
  "Hi, I am the Expedite Assistant, an automated helper (not a person). I can answer common questions about our services and training. What would you like to know?";
export const startReplies = ["services", "training", "quote", "human"];

export const fallback: Pick<ChatEntry, "answer" | "ctas" | "replies"> = {
  answer: `Sorry, I do not have an answer to that. You can send us your question through the contact form, email us at ${site.email}, or chat with us on WhatsApp ${site.whatsappDisplay}.`,
  ctas: [
    { kind: "form", label: "Open contact form" },
    { kind: "whatsapp", label: "Chat on WhatsApp" },
  ],
  replies: ["services", "training"],
};

/** Words that show a question is about training, not about client projects */
const TRAINING_WORDS = [
  "course",
  "courses",
  "program",
  "programs",
  "programme",
  "training",
  "class",
  "classes",
  "learn",
  "learning",
  "batch",
  "batches",
  "student",
  "students",
  "syllabus",
  "curriculum",
];

const humanAnswer = `You can reach our team at ${site.email} or on WhatsApp ${site.whatsappDisplay}. Our working hours are ${site.hours}.`;

const programEntries: ChatEntry[] = programs.map((p) => ({
  id: `p-${p.id}`,
  label: p.name,
  keywords:
    p.id === "web-beginners"
      ? ["web development", "html", "css", "javascript", "web beginners", "beginner web"]
      : p.id === "react"
        ? ["react", "frontend", "front end"]
        : p.id === "fullstack"
          ? ["full stack", "fullstack", "mern"]
          : p.id === "flutter"
            ? ["flutter", "dart"]
            : ["android", "kotlin"],
  needs: TRAINING_WORDS,
  not: ["technologies", "technology", "tools", "use"],
  answer: `${p.name}: ${p.duration}, level: ${p.level}. You will learn ${p.learn}. Hands-on project: ${p.project}.`,
  ctas: [
    {
      kind: "form",
      label: "I am interested",
      service: "Training program",
      message: `I am interested in the program: ${p.name}.`,
    },
  ],
  replies: ["fee", "batch", "certificate"],
}));

export const entries: ChatEntry[] = [
  {
    id: "human",
    label: "Talk to a human",
    keywords: [
      "human",
      "person",
      "agent",
      "representative",
      "someone",
      "real person",
      "talk to",
      "speak to",
      "speak with",
    ],
    answer: humanAnswer,
    ctas: [
      { kind: "whatsapp", label: "Chat on WhatsApp" },
      { kind: "email", label: "Send an email" },
    ],
  },
  {
    id: "bot",
    keywords: [
      "are you a bot",
      "are you human",
      "are you ai",
      "are you real",
      "robot",
      "chatbot",
      "bot",
    ],
    answer:
      "I am an automated assistant that answers from the information on this website. For anything else, our team will be happy to help.",
    replies: ["human"],
  },
  {
    id: "quote",
    label: "Get a quote",
    keywords: [
      "quote",
      "quotation",
      "estimate",
      "proposal",
      "get started",
      "start project",
      "start a project",
    ],
    answer: `Please fill in the contact form with a short description of your project, or message us on WhatsApp. Our team will review it and reply ${site.responseTime}.`,
    ctas: [
      { kind: "form", label: "Open contact form" },
      { kind: "whatsapp", label: "Chat on WhatsApp" },
    ],
  },
  {
    id: "cost",
    label: "Pricing",
    keywords: ["price", "pricing", "cost", "charges", "rate", "how much", "budget"],
    not: TRAINING_WORDS,
    answer:
      "The cost depends on what you need, so we do not publish fixed prices. Send us your requirements and we will prepare a quote for you.",
    ctas: [{ kind: "form", label: "Ask for a quote" }],
  },
  {
    id: "timeline",
    keywords: [
      "how long",
      "timeline",
      "deadline",
      "delivery",
      "turnaround",
      "how many days",
      "how soon",
    ],
    not: TRAINING_WORDS,
    answer:
      "The timeline depends on the size and requirements of the project. After we understand your needs, we will share a plan with you.",
    ctas: [{ kind: "form", label: "Tell us about your project" }],
  },
  {
    id: "process",
    label: "How we work",
    keywords: ["process", "how do you work", "workflow", "approach", "how does it work"],
    answer:
      "It is simple: you share your idea, you see the design before any code is written, we build it with regular demos so you can give feedback, and then we launch and support it.",
    ctas: [{ kind: "form", label: "Start your project" }],
  },
  {
    id: "existing",
    keywords: [
      "existing",
      "already have",
      "redesign",
      "improve",
      "upgrade",
      "migrate",
      "old website",
    ],
    answer:
      "Please share details of your current website or app through the contact form. Our team will review it and tell you what is possible.",
    ctas: [{ kind: "form", label: "Open contact form" }],
  },
  {
    id: "contact",
    keywords: ["contact", "email", "mail", "phone", "call", "reach", "whatsapp", "phone number"],
    answer: `You can use the contact form on this page, email us at ${site.email}, or chat with us on WhatsApp ${site.whatsappDisplay}.`,
    ctas: [
      { kind: "form", label: "Open contact form" },
      { kind: "whatsapp", label: "Chat on WhatsApp" },
      { kind: "email", label: "Send an email" },
    ],
  },
  {
    id: "location",
    keywords: ["location", "address", "office", "where are you", "visit", "located", "based"],
    answer: `We currently work online, so there is no office to visit at the moment. You can reach us through the contact form, by email at ${site.email}, or on WhatsApp ${site.whatsappDisplay}.`,
    ctas: [{ kind: "whatsapp", label: "Chat on WhatsApp" }],
  },
  {
    id: "hours",
    keywords: [
      "hours",
      "timing",
      "timings",
      "working days",
      "working hours",
      "when are you open",
      "opening hours",
    ],
    answer: `Our working hours are ${site.hours}. You can send a message any time and we will reply during working hours.`,
  },
  {
    id: "tech",
    keywords: [
      "technology",
      "technologies",
      "tech stack",
      "tools",
      "framework",
      "frameworks",
      "programming languages",
      "languages",
      "do you use",
      "stack",
    ],
    answer:
      "Our work includes technologies such as React, Next.js, Node.js, TypeScript, Python, Java, Flutter, Android and iOS, with databases like MySQL, PostgreSQL, MongoDB and Oracle, and tools like Firebase, AWS and Docker. The exact stack depends on your project.",
  },
  {
    id: "careers",
    keywords: [
      "career",
      "careers",
      "job opening",
      "job openings",
      "vacancy",
      "vacancies",
      "hiring",
      "work with you",
      "join your team",
      "internship",
      "work for you",
    ],
    answer: `Please send your CV and a short note to ${site.email}. We will contact you if there is a suitable opportunity.`,
    ctas: [{ kind: "email", label: "Send your CV" }],
  },
  {
    id: "privacy",
    keywords: [
      "privacy",
      "personal information",
      "my information",
      "do with my information",
      "my details",
      "personal details",
      "my data",
      "data safe",
      "policy",
      "secure",
      "safe",
    ],
    answer:
      "We only use the details you share to reply to your enquiry. Please read our Privacy Policy page for details.",
  },
  {
    id: "placement",
    keywords: [
      "placement",
      "placements",
      "guarantee",
      "job after",
      "job guarantee",
      "get a job",
      "jobs",
      "hire me",
    ],
    answer:
      "We do not guarantee jobs or placements. Our programs focus on practical skills and project work that help you build your portfolio.",
    replies: ["handson", "certificate"],
  },
  {
    id: "fee",
    label: "Course fees",
    keywords: [
      "fee",
      "fees",
      "course fee",
      "course fees",
      "training fee",
      "training fees",
      "course cost",
      "course price",
      "payment",
      "how much is the course",
      "how much is the training",
      "how much for the course",
      "price of course",
    ],
    answer:
      "Please contact us for the current fee of the program you are interested in. We will share the details and any available options.",
    ctas: [
      {
        kind: "form",
        label: "Ask about fees",
        service: "Training program",
        message: "Please share the fee details for your training programs.",
      },
      { kind: "whatsapp", label: "Chat on WhatsApp" },
    ],
  },
  {
    id: "duration",
    label: "Course duration",
    keywords: [
      "how long",
      "how many weeks",
      "how many months",
      "duration",
      "course length",
      "length",
      "how many days",
    ],
    needs: TRAINING_WORDS,
    answer: `Duration depends on the program: ${programs.map((p) => `${p.name} ${p.duration}`).join(", ")}. Contact us for the next batch.`,
    replies: ["batch", "fee"],
  },
  {
    id: "mode",
    keywords: [
      "online",
      "offline",
      "classroom",
      "hybrid",
      "mode",
      "in person",
      "location of class",
    ],
    needs: TRAINING_WORDS,
    answer:
      "Please contact us to know whether the next batch is online or offline, and when it starts.",
    ctas: [{ kind: "whatsapp", label: "Chat on WhatsApp" }],
  },
  {
    id: "certificate",
    label: "Certificate",
    keywords: ["certificate", "certification", "certified", "proof"],
    answer:
      "Yes. After you complete the program and submit your final project, you receive a Certificate of Completion from Expedite International India.",
    replies: ["handson", "enrol"],
  },
  {
    id: "handson",
    keywords: ["hands on", "practical", "real project", "project based", "experience certificate"],
    answer:
      "Our training is based on practical project work. For people who already have some experience, we also review a real project and issue a certificate based on that work. Contact us with your background and we will explain the options.",
    ctas: [
      {
        kind: "form",
        label: "Tell us your background",
        service: "Training program",
        message: "I would like to know about hands-on certification based on a real project.",
      },
    ],
  },
  {
    id: "enrol",
    label: "How to enrol",
    keywords: [
      "enrol",
      "enroll",
      "register",
      "admission",
      "sign up",
      "apply",
      "join",
      "interested",
    ],
    answer:
      "Click 'I am interested' on the program you like, or send us the contact form with the program name. You can also message us on WhatsApp.",
    ctas: [
      {
        kind: "form",
        label: "Open contact form",
        service: "Training program",
        message: "I would like to enrol in a training program.",
      },
      { kind: "whatsapp", label: "Chat on WhatsApp" },
    ],
  },
  {
    id: "batch",
    keywords: [
      "batch",
      "batches",
      "start date",
      "next batch",
      "schedule",
      "intake",
      "when will the course start",
    ],
    answer:
      "Batch dates are shared on request. Please contact us and we will tell you the next start date.",
    ctas: [
      {
        kind: "form",
        label: "Ask about the next batch",
        service: "Training program",
        message: "Please tell me the next batch start date.",
      },
    ],
  },
  {
    id: "laptop",
    keywords: ["laptop", "computer", "pc", "device", "system requirements"],
    answer:
      "A laptop or desktop with an internet connection is recommended for the practical work.",
  },
  {
    id: "eligibility",
    label: "Who can join",
    keywords: [
      "eligibility",
      "who can join",
      "beginner",
      "beginners",
      "fresher",
      "freshers",
      "student",
      "prerequisite",
      "prerequisites",
      "background",
      "experience needed",
    ],
    answer:
      "Our programs are beginner friendly. Web Development for Beginners needs no coding experience. Other programs are easier if you know basic programming; the details are in the Training section.",
    replies: ["training", "enrol"],
  },
  ...programEntries,
  {
    id: "training",
    label: "Training programs",
    keywords: [
      "training",
      "course",
      "courses",
      "program",
      "programs",
      "programme",
      "learn",
      "classes",
      "class",
      "teach",
      "syllabus",
    ],
    answer: `We offer hands-on, project-based programs: ${programs.map((p) => p.name).join(", ")}. Which one are you interested in?`,
    replies: programs.map((p) => `p-${p.id}`),
  },
  {
    id: "website",
    keywords: [
      "website",
      "web site",
      "web development",
      "landing page",
      "online store",
      "ecommerce",
      "e commerce",
    ],
    answer:
      "Yes. We build websites for businesses, from simple company sites to online stores and larger web applications. Share your requirements through the contact form and we will get back to you.",
    ctas: [
      {
        kind: "form",
        label: "Get a quote",
        service: "Website Development",
        message: "I would like a quote for Website Development.",
      },
    ],
  },
  {
    id: "mobile",
    keywords: [
      "mobile app",
      "mobile apps",
      "android app",
      "ios app",
      "app development",
      "build an app",
      "app",
      "apps",
    ],
    answer:
      "Yes, we build Android and iOS apps. Tell us what the app should do through the contact form and our team will discuss the options with you.",
    ctas: [
      {
        kind: "form",
        label: "Get a quote",
        service: "Mobile App Development",
        message: "I would like a quote for Mobile App Development.",
      },
    ],
  },
  {
    id: "software",
    keywords: [
      "custom software",
      "software",
      "web app",
      "web application",
      "application",
      "portal",
      "dashboard",
      "crm",
      "erp",
    ],
    answer:
      "Yes. We build custom software and web applications based on your business needs, such as dashboards, booking systems, billing tools and portals. Please share a short description of what you need through the contact form.",
    ctas: [
      {
        kind: "form",
        label: "Get a quote",
        service: "Custom Software and Web Apps",
        message: "I would like a quote for Custom Software and Web Apps.",
      },
    ],
  },
  {
    id: "support",
    keywords: [
      "support",
      "maintenance",
      "after launch",
      "bug",
      "bugs",
      "fix",
      "update",
      "updates",
      "maintain",
    ],
    answer:
      "Yes. We offer support and maintenance so your website or application stays up to date and working. Contact us with details of your current setup.",
    ctas: [
      {
        kind: "form",
        label: "Ask about support",
        service: "Support and Maintenance",
        message: "I would like to know about Support and Maintenance.",
      },
    ],
  },
  {
    id: "marketing",
    keywords: [
      "digital marketing",
      "marketing",
      "seo",
      "social media",
      "ads",
      "advertising",
      "promotion",
      "google ads",
    ],
    answer:
      "Yes, digital marketing is one of our services: SEO, social media, Google and Meta ads, and content and email campaigns. Tell us your business and goals through the contact form and we will explain how we can help.",
    ctas: [
      {
        kind: "form",
        label: "Ask about marketing",
        service: "Digital Marketing",
        message: "I would like to know about Digital Marketing.",
      },
    ],
  },
  {
    id: "3d",
    keywords: [
      "3d",
      "3d website",
      "3d web",
      "3d design",
      "interactive 3d",
      "3d experience",
    ],
    answer:
      "Yes, we build modern 3D-ready web sections and interactive product showcases with smooth motion, responsive layouts and performance-first implementation.",
    ctas: [
      {
        kind: "form",
        label: "Ask about 3D experiences",
        service: "3D Experiences",
        message: "I would like a quote for 3D Experiences.",
      },
    ],
  },
  {
    id: "services",
    label: "Services",
    keywords: [
      "services",
      "service",
      "offer",
      "provide",
      "solutions",
      "what do you do",
      "what can you do",
    ],
    answer:
      "We offer Website Development, Mobile App Development, Custom Software and Web Apps, Support and Maintenance, Digital Marketing, and 3D Experiences. We also run training programs. Which one would you like to know more about?",
    replies: ["website", "mobile", "software", "marketing", "support", "3d"],
  },
  {
    id: "about",
    keywords: [
      "who are you",
      "about",
      "company",
      "about you",
      "tell me about yourself",
      "expedite",
    ],
    answer:
      "Expedite International India is an IT company. We build websites, mobile apps and custom software, provide support and maintenance and digital marketing, and run hands-on training programs with certificates.",
    replies: ["services", "training"],
  },
  {
    id: "greet",
    keywords: ["hi", "hello", "hey", "good morning", "good afternoon", "good evening", "namaste"],
    answer: "Hello! How can I help you today?",
    replies: ["services", "training", "quote", "human"],
  },
  {
    id: "thanks",
    keywords: ["thanks", "thank you", "thank", "thx"],
    answer: "You are welcome! Anything else I can help with?",
    replies: ["services", "training", "human"],
  },
  {
    id: "bye",
    keywords: ["bye", "goodbye", "see you", "good night"],
    answer: "Thank you for visiting Expedite International India. Have a great day!",
  },
];

export function entryById(id: string): ChatEntry | undefined {
  return entries.find((e) => e.id === id);
}
