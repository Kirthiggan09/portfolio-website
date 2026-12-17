// Single source of truth for personal content.
// Every fact here is taken from Kirthiggan's resume (public/resume/*.pdf) unless marked
// as TODO. Do not add claims that are not supported by the resume or by the owner.

export const profile = {
  name: "Kirthiggan Saravanan",
  shortName: "Kirthiggan",
  headline: "Building practical AI systems, from model to working prototype.",
  intro:
    "Final-year Bachelor of Artificial Intelligence (Honours) student at Universiti Teknologi Malaysia. I build computer vision, machine learning and IoT systems, and I enjoy taking an idea from a model in a notebook to a prototype people can actually use.",
  location: "Puchong, Selangor, Malaysia",
  focus: ["Computer Vision", "Machine Learning", "IoT Systems", "AI Engineering"],
  email: "svkirthiggan@gmail.com",
  github: "https://github.com/Kirthiggan09",
  linkedin: "https://www.linkedin.com/in/kirthiggan-saravanan",
  resumePath: "/resume/Kirthiggan-Saravanan-Resume.pdf",
  maybankScholar: true,
  languages: ["English", "Malay", "Tamil"],
} as const;

export type Project = {
  slug: string;
  title: string;
  kicker: string;
  summary: string;
  problem: string;
  role: string;
  tech: string[];
  features: string[];
  highlight?: string;
  year?: string;
  featured: boolean;
  repo: string | null;
  demo: string | null;
  image: string | null;
  todo?: string[];
};

export const projects: Project[] = [
  {
    slug: "cropshield-ai",
    title: "CropShield AI",
    kicker: "Smart agriculture ecosystem · Team ELIZA",
    summary:
      "A modular smart-agriculture ecosystem for chilli cultivation that combines AI leaf screening, IoT environmental monitoring and an autonomous field-inspection rover.",
    problem:
      "Farm blocks need timely inspection, but it is hard to know where to look first when disease risk depends on both what the crop looks like and the environment around it.",
    role: "Co-developed with Team ELIZA. Engineered the AI response workflow that prioritises farm-block inspections and follow-up actions from environmental risk and visual crop screening.",
    tech: ["Python", "Computer Vision", "AI Leaf Pathology", "IoT", "Autonomous Robotics"],
    features: [
      "CropShield App: AI leaf pathology scanner for leaf spot, chlorosis and fungus",
      "Sentinel Mini: IoT environmental monitoring",
      "Autonomous field-inspection rover tailored for chilli cultivation",
      "AI workflow that ranks farm-block inspections by environmental risk and visual screening",
    ],
    highlight: "Gold Medal · Malaysia Techlympics 2026 (Ideanovathon, KL Zonal Level)",
    year: "2026",
    featured: true,
    repo: null,
    demo: null,
    image: null,
    todo: ["Add a repository link if the code is public", "Add a project screenshot or photo of the prototype"],
  },
  {
    slug: "agromadani",
    title: "AGROMADANI AI System",
    kicker: "AI for agricultural optimisation",
    summary:
      "An AI-driven system built for agricultural optimisation and monitoring, recognised with 1st Prize at the UTM AI Showcase.",
    problem: "TODO: describe the problem AGROMADANI addresses.",
    role: "Developer. Built the AI-driven solution and presented it at the UTM AI Showcase.",
    tech: ["Python", "Machine Learning", "IoT"],
    features: ["AI-driven agricultural optimisation and monitoring", "Presented as a university-wide showcase entry"],
    highlight: "1st Prize · UTM AI Showcase",
    featured: true,
    repo: null,
    demo: null,
    image: null,
    todo: ["Add a short description of the key features from your own notes", "Add a repository link if public"],
  },
  {
    slug: "truecost",
    title: "TrueCost",
    kicker: "AI car affordability & total cost of ownership",
    summary:
      "An AI platform that looks beyond the monthly instalment to show what owning a car actually costs, and predicts resale value.",
    problem:
      "Buyers focus on monthly instalments and overextend because fuel, maintenance and insurance costs stay hidden.",
    role: "AI Engineer. Built the AI Financial Co-Pilot and the Resale Value Predictor.",
    tech: ["Predictive Modelling", "AI Co-Pilot"],
    features: [
      "Total Cost of Ownership view covering fuel, maintenance and insurance",
      "AI Financial Co-Pilot",
      "Resale Value Predictor",
    ],
    featured: true,
    repo: null,
    demo: null,
    image: null,
    todo: ["Confirm the tech stack used (not stated on the resume)", "Add a repository or live link if available"],
  },
  {
    slug: "rockmelon-leaf-disease",
    title: "Rockmelon Leaf Disease Detection",
    kicker: "Computer vision · real-world field test",
    summary:
      "A computer vision model that identifies and classifies diseases on rockmelon leaves, tested in a real agricultural setting.",
    problem: "Farmers need a quick, reliable way to identify leaf disease on rockmelon plants.",
    role: "Engineered the computer vision model and deployed and tested the prototype in the field.",
    tech: ["Python", "Computer Vision", "Machine Learning"],
    features: ["Classifies disease on rockmelon leaves", "Prototype tested in a real-world agricultural setting"],
    featured: true,
    repo: null,
    demo: null,
    image: null,
    todo: ["Add model accuracy figures only if you have measured them", "Add a repository link if public"],
  },
  {
    slug: "final-year-project",
    title: "Final Year Project",
    kicker: "Spatio-temporal video analytics",
    summary:
      "A vision-based system that detects traffic near-miss events and estimates their conflict severity from video.",
    problem: "Near-miss events show traffic conflicts before a crash happens, so detecting them from video can support safety analysis.",
    role: "Final year project, UTM.",
    tech: ["Computer Vision", "Video Analytics"],
    features: ["Vision-based near-miss detection", "Conflict severity estimation using spatio-temporal analysis"],
    featured: false,
    repo: null,
    demo: null,
    image: null,
    todo: ["Confirm the tech stack", "Add results only if they have been measured", "Add a repository link if public"],
  },
  {
    slug: "ilmuplay",
    title: "ILMUPlay / ILMU Mentor",
    kicker: "AI-powered coding education",
    summary:
      "An educational coding platform with an interactive AI mentor that guides learners through programming.",
    problem: "Learners often get stuck without immediate, personalised guidance.",
    role: "TODO: describe your contribution.",
    tech: ["TODO: add technologies"],
    features: ["Interactive AI mentor for coding learners"],
    featured: false,
    repo: null,
    demo: null,
    image: null,
    todo: ["Describe your role and the stack", "Add a live demo link if available"],
  },
  {
    slug: "taptrivia",
    title: "TapTrivia",
    kicker: "Cisco AI Hackathon · team project",
    summary:
      "A team project built for the Cisco AI Hackathon, where it placed 1st Runner-Up (2nd place) in the national university-level competition.",
    problem: "TODO: describe the problem TapTrivia solves.",
    role: "Team member. TODO: describe your contribution.",
    tech: ["AI", "IoT"],
    features: ["TODO: list the key features"],
    highlight: "1st Runner-Up (2nd place) · Cisco AI Hackathon · RM2,000 cash prize",
    featured: false,
    repo: null,
    demo: null,
    image: null,
    todo: ["Describe the product and your contribution", "Add a repository link if public"],
  },
];

export const achievements = [
  {
    title: "Gold Medal · Malaysia Techlympics 2026",
    detail: "Ideanovathon, Category 6.4B (KL Zonal Level), with Team ELIZA for CropShield AI.",
    date: "2026",
    tone: "gold",
  },
  {
    title: "1st Prize · UTM AI Showcase",
    detail: "Recognised for AGROMADANI out of multiple university-wide submissions.",
    date: null,
    tone: "gold",
  },
  {
    title: "1st Runner-Up (2nd place) · Cisco AI Hackathon",
    detail: "National university-level competition. Team project TapTrivia, with a RM2,000 cash prize.",
    date: null,
    tone: "silver",
  },
  {
    title: "Maybank Group Scholarship Programme",
    detail: "Maybank Scholar.",
    date: null,
    tone: "default",
  },
  {
    title: "Champion · Go Green Innovation Competition",
    detail: "SMK Seksyen 4 Bandar Kinrara.",
    date: "2020",
    tone: "default",
  },
] as const;

export const education = [
  {
    title: "Bachelor of Artificial Intelligence (Honours)",
    place: "Universiti Teknologi Malaysia (UTM)",
    period: "Oct 2024 – Present",
    details: [
      "Specialising in artificial intelligence and practical model deployment",
      "Focus on machine learning, IoT integration and intelligent systems",
      "Aiming to maintain a CGPA of 3.75 or higher",
    ],
  },
  {
    title: "Matriculation (Science Stream)",
    place: "Kelantan Matriculation College",
    period: "Jul 2023 – May 2024",
    details: ["CGPA 3.92"],
  },
  {
    title: "Sijil Pelajaran Malaysia (SPM)",
    place: "SMK Seksyen 4 Bandar Kinrara",
    period: "Jan 2018 – Feb 2023",
    details: ["8A, 2B"],
  },
] as const;

export const certifications = [
  {
    title: "Certified CAD Design Skills (AutoCAD)",
    detail: "Technical drawings and design models for precision drafting.",
  },
  {
    title: "Computer Troubleshooting Skills Training",
    detail: "Program Latihan Madani & HRD Corp. Hardware assembly, diagnostics and troubleshooting.",
  },
] as const;

export const skillGroups = [
  {
    title: "Programming & AI",
    items: ["Python", "Machine Learning", "Computer Vision (Disease Detection)", "RAG-based Chatbot"],
  },
  {
    title: "Hardware & IoT",
    items: ["IoT Environmental Monitoring", "Autonomous Robotics Integration", "RFID Systems", "PC Assembly & Diagnostics"],
  },
  {
    title: "Tools & Platforms",
    items: ["AutoCAD (Certified)", "Microsoft Office Suite", "Canva", "CapCut"],
  },
] as const;

export const strengths = [
  "AI application and real-world prototype deployment",
  "Hardware-software troubleshooting and CAD design",
  "Communication and team leadership",
  "Collaborative problem solving and project coordination",
] as const;
