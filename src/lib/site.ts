/**
 * Public-facing company profile + navigation.
 * Contact details come from env so they can be changed on Vercel without a code change.
 * Anything left empty is hidden gracefully in the UI (forms always work — they land in HQ → Leads).
 */
export const site = {
  name: "JOVE",
  legalName: process.env.NEXT_PUBLIC_LEGAL_NAME || "JOVE — Journey of Visionation & Excellence",
  expansion: "Journey of Visionation & Excellence",
  tagline: "Precision · Learning · Innovation · Automation",
  pillars: ["Robotics", "AI", "STEM Education", "Real-World Skills"],
  headline: "Building Real-World Skills Through Robotics & AI",
  description:
    "JOVE makes robotics and AI kits for Class 1 to 10, for children at home and for whole classes at school. Schools can also have their teachers trained on campus. There is a free 3D bench to practise on.",
  // the live domain is the default in production, so links, QR codes and share previews are right even if the env var is missing
  url: (process.env.NEXT_PUBLIC_SITE_URL || (process.env.NODE_ENV === "production" ? "https://www.jove.website" : "http://localhost:3000")).replace(/\/+$/, ""),
  location: process.env.NEXT_PUBLIC_LOCATION || "Bagalkot, Karnataka",
  contact: {
    email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "",
    phone: process.env.NEXT_PUBLIC_CONTACT_PHONE || "",
    /** digits only, with country code, e.g. 919876543210 */
    whatsapp: (process.env.NEXT_PUBLIC_WHATSAPP || "").replace(/\D/g, ""),
  },
  socials: {
    instagram: process.env.NEXT_PUBLIC_INSTAGRAM || "",
    youtube: process.env.NEXT_PUBLIC_YOUTUBE || "",
    linkedin: process.env.NEXT_PUBLIC_LINKEDIN || "",
  },
  studio: {
    name: "FrameMind AI Studio",
    url: "https://framemind-ai-studio.figma.site/",
  },
  founders: [
    {
      id: "shivaprasad",
      name: "Shivaprasad Reddy S S",
      role: "Founder & CEO",
      focus: "Operations · School Partnerships · Sales · Marketing · Finance · Logistics",
      bio: "Shivaprasad runs JOVE end-to-end — from the first call with a principal to the last kit packed into the van. He leads school partnerships, closes every deal personally, and owns operations, finance, kit supply and travel, so that every kit order arrives complete and every training day runs on time.",
      initials: "SR",
      photo: "/team/shivaprasad.jpg",
    },
    {
      id: "chinmay",
      name: "Chinmay R M",
      role: "Co-Founder & Chief Creative Officer",
      focus: "Cinematic Studio · Brand · Curriculum Design · Technology",
      bio: "Chinmay is the founder of FrameMind AI Studio, the in-house production studio that films every JOVE teacher training. He leads brand, curriculum design and technology at JOVE, including the lesson plans and the 3D practice bench teachers use.",
      initials: "CR",
      photo: "/team/chinmay.jpg",
    },
  ],
} as const;

export type NavItem = { label: string; href: string; description?: string };

/** The 3D bench pulls in a whole 3D engine, so its links must not be fetched ahead of a click. */
export const prefetchFor = (href: string) => (/^\/labs([/#?]|$)/.test(href) ? false : undefined);

export const mainNav: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Jugnu", href: "/kits/jugnu", description: "Class 1–2" },
  { label: "Jugaad", href: "/kits/jugaad", description: "Class 3–5" },
  { label: "Yantra", href: "/kits/yantra", description: "Class 6–8" },
  { label: "Drishti AI", href: "/kits/drishti", description: "Class 9–10" },
  { label: "Projects", href: "/projects", description: "Everything the kits build" },
  { label: "Schools", href: "/schools", description: "Kits for classes, and teacher training" },
  { label: "3D bench", href: "/labs", description: "Free, in the browser" },
  { label: "About", href: "/about", description: "Our story and founders" },
];

export const footerNav: { title: string; items: NavItem[] }[] = [
  {
    title: "Kits",
    items: [
      { label: "Jugnu, Class 1–2", href: "/kits/jugnu" },
      { label: "Jugaad, Class 3–5", href: "/kits/jugaad" },
      { label: "Yantra, Class 6–8", href: "/kits/yantra" },
      { label: "Drishti AI, Class 9–10", href: "/kits/drishti" },
      { label: "All projects", href: "/projects" },
      { label: "Free 3D bench", href: "/labs" },
    ],
  },
  {
    title: "Schools",
    items: [
      { label: "Kits and training", href: "/schools" },
      { label: "Get a quote", href: "/contact" },
      { label: "Where we work", href: "/areas" },
      { label: "Testimonials", href: "/testimonials" },
      { label: "Verify a certificate", href: "/verify" },
    ],
  },
  {
    title: "Company",
    items: [
      { label: "Help with your kit", href: "/support" },
      { label: "About JOVE", href: "/about" },
      { label: "Contact", href: "/contact" },
      { label: "Careers", href: "/careers" },
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Terms of Service", href: "/terms" },
      { label: "Refund & Cancellation", href: "/refund-policy" },
      { label: "Shipping Policy", href: "/shipping-policy" },
    ],
  },
];

export function whatsappLink(message: string) {
  if (!site.contact.whatsapp) return null;
  return `https://wa.me/${site.contact.whatsapp}?text=${encodeURIComponent(message)}`;
}
