import type {
  AccordionItem,
  CareerItem,
  CertificationItem,
  EducationItem,
  FeaturedProject,
  HeroData,
  Testimonial,
} from "@/types/section";
import IntelliBlogImage from "@/public/image/IntelliBlog-circle.webp";
import MoneyMinderImage from "@/public/image/MoneyMinder-circle.webp";
import FootLockerImage from "@/public/image/projectThree.png";
import XeverseLogo from "@/public/image/xeverse_logo.jpg";
import InternshipLetter from "@/public/image/Internship_Completion.jpg";
import EngineerLetter from "@/public/image/Junior_Software_Engineer_Experience.jpg";
import SMITLogo from "@/public/education/SMIT-logo.png";
import VULogo from "@/public/education/VU-logo.png";
import HackerRankCertificate from "@/public/certification/hacker-rank.png";
import MetaCertificate from "@/public/certification/Meta-Frontend-Development.jpg";
import MetaLogo from "@/public/certification/Meta-logo.png";
import HRLogo from "@/public/certification/hacker-rand-logo.png";

export const heroData: HeroData = {
  name: "Shehriyar Alam",
  nameLines: ["Shehriyar", "Alam"],
  description:
    "I build businesses and help entrepreneurs grow theirs through strong strategy, practical insights, and real-world experience.",
  hireLabel: "Hire Me",
  resumeLabel: "Download Resume",
  resumeHref: "/resume.pdf",
  skills: [
    {
      label: "Full Stack Development",
      className: "top-[0%] right-[24%] bg-[#9FB6C6] text-white",
    },
    {
      label: "Workflow Automation",
      className: "top-[18%] left-[4%] sm:left-[8%] bg-[#F3F3F3] text-black shadow-md",
    },
    {
        label: "AI Integration",
      className: "bottom-[4%] sm:bottom-[5%] left-[20%] bg-[#DFF25E] text-black",
    },
    {
      label: "Problem Solver",
      className: "bottom-[18%] right-[2%] sm:right-[6%] bg-[#9B6B9E] text-white",
    },
  ],
};

export const projectsSection = {
  label: "Projects",
  heading: "What I’m Proud of",
  description:
    "These are projects I’ve created, actively contributed to, or supported as an investor and partner.",
};

export const featuredProjects: FeaturedProject[] = [
  {
    id: 1,
    title: "IntelliBlog",
    category: "AI Blog Application",
    year: "Full-stack AI blog platform with admin panel, AI-assisted writing, auto-summaries, AI image generation, and multi-language chat.",
    image: IntelliBlogImage,
    cardBg: "#F1F2F4",
    tags: [
      { label: "Next.js", bgColor: "#F3F3F3", textColor: "#111111" },
      { label: "TypeScript", bgColor: "#9FB6C6", textColor: "#FFFFFF" },
      { label: "MongoDB", bgColor: "#DFF25E", textColor: "#111111" },
      { label: "Gemini AI", bgColor: "#9B6B9E", textColor: "#FFFFFF" },
    ],
    link: "https://intelli-blog-ai-blog-application.vercel.app/",
  },
  {
    id: 2,
    title: "MoneyMinder",
    category: "Financial Transaction Tracker",
    year: "Track income and expenses with category-wise insights, OAuth authentication, and a clean responsive dashboard.",
    image: MoneyMinderImage,
    cardBg: "#F1F2F4",
    tags: [
      { label: "MERN Stack", bgColor: "#8DA6B8", textColor: "#FFFFFF" },
      { label: "Shadcn UI", bgColor: "#F3F3F3", textColor: "#111111" },
      { label: "OAuth", bgColor: "#DFF25E", textColor: "#111111" },
      { label: "Cloudinary", bgColor: "#9B6B9E", textColor: "#FFFFFF" },
    ],
    link: "https://money-minder-puce.vercel.app/",
  },
  {
    id: 3,
    title: "Foot Locker",
    category: "Shoes E-Commerce Application",
    year: "Dynamic shoe store with product filters, cart, order placement, user authentication, and an admin panel.",
    image: FootLockerImage,
    cardBg: "#F1F2F4",
    tags: [
      { label: "Full Stack", bgColor: "#8DA6B8", textColor: "#FFFFFF" },
      { label: "Supabase", bgColor: "#9B6B9E", textColor: "#FFFFFF" },
      { label: "E-Commerce", bgColor: "#F3F3F3", textColor: "#111111" },
    ],
    link: "https://foot-locker.vercel.app/",
  },
];

export const careerSection = {
  label: "Career",
  heading: "My Way",
  description:
    "The journey to becoming who I am today wasn’t easy, and I look back on every step with love. Below are my key roles.",
  fullCareerLabel: "View Full Career",
};

export const careerData: CareerItem[] = [
  {
    id: 1,
    role: "Software Engineer Intern",
    company: "Xeverse",
    startYear: "March 2026",
    endYear: "May 2026",
    logo: XeverseLogo,
    experienceLetterImage: InternshipLetter,
    experienceLetterLabel: "Experience Letter",
    experienceLetterLink: "#",
  },
  {
    id: 2,
    role: "Junior Software Engineer",
    company: "Xeverse",
    startYear: "June 2026",
    endYear: "Nov 2026",
    logo: XeverseLogo,
    experienceLetterImage: EngineerLetter,
    experienceLetterLabel: "Experience Letter",
    experienceLetterLink: "#",
  },
];

export const educationSection = {
  label: "Education",
  heading: "Academic Background",
  description: "A short overview of my education.",
  emptyMessage: "Education details will be added soon.",
  gradeLabel: "Grade",
  activitiesLabel: "Activities & societies",
  skillsLabel: "Skills",
  mediaLabel: "Media",
};

export const educationData: EducationItem[] = [
  {
    id: 1,
    qualification: "BS Software Engineering",
    institution: "Virtual University of Pakistan",
    logo: VULogo,
    startDate: "2024",
    endDate: "2028",
  },
  {
    id: 2,
    qualification: "MERN Stack Development",
    institution: "SMIT",
    logo: SMITLogo,
    startDate: "2024",
    endDate: "2025",
  },
  {
    id: 3,
    qualification: "Intermediate",
    fieldOfStudy: "Pre-Engineering",
    startDate: "2019",
    endDate: "2021",
  },
  {
    id: 4,
    qualification: "Hifz-e-Quran",
    startDate: "2014",
    endDate: "2017",
  },
];

export const certificationSection = {
  label: "Licenses & Certifications",
  heading: "Professional Credentials",
  description: "Licenses and certifications that support my skills.",
  emptyMessage: "Licenses and certifications will be added soon.",
  issueDateLabel: "Issued",
  expirationDateLabel: "Expires",
  noExpirationLabel: "Does not expire",
  credentialIdLabel: "Credential ID",
  credentialUrlLabel: "View credential",
  skillsLabel: "Skills",
  certificateImageLabel: "Certificate image",
};

export const certificationData: CertificationItem[] = [
  {
    id: 1,
    name: "Frontend Developer (React)",
    issuingOrganization: "HackerRank",
    certificateImage: HackerRankCertificate,
    issuingOrganizationLogo: HRLogo,
    issueDate: "Oct 2026",
    credentialId: "CBIEF3C9B932",
    credentialUrl:
      "https://www.hackerrank.com/certificates/iframe/cb1ef3c9b932",
  },
  {
    id: 2,
    name: "Introduction to Front-End Development",
    issuingOrganization: "Meta",
    certificateImage: MetaCertificate,
    issuingOrganizationLogo: MetaLogo,
    issueDate: "Nov 2026",
    credentialId: "TGLBJIX0HA3A",
    credentialUrl:
      "https://www.coursera.org/account/accomplishments/verify/TGLBJIX0HA3A",
  },
];

export const socialSection = {
  label: "Social Networks",
  heading: "Where to Find Me",
};

export const socialIcons = {
  linkedin: {
    viewBox: "0 0 24 24",
    path: "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z",
    sectionClass: "w-6 h-6",
    footerClass: "w-7 h-7",
  },
  facebook: {
    viewBox: "0 0 24 24",
    path: "M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z",
    sectionClass: "w-5 h-5 sm:w-6 sm:h-6",
    footerClass: "w-7 h-7",
  },
  x: {
    viewBox: "0 0 24 24",
    path: "M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z",
    sectionClass: "w-4 h-4 sm:w-5 sm:h-5",
    footerClass: "w-6 h-6",
  },
  instagram: {
    viewBox: "0 0 24 24",
    path: "M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zm0 10.162a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z",
    sectionClass: "",
    footerClass: "w-7 h-7",
  },
  whatsapp: {
    viewBox: "0 0 24 24",
    path: "M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z",
    sectionClass: "",
    footerClass: "w-7 h-7",
  },
} as const;

export type SocialIconName = keyof typeof socialIcons;

export const socialLinks: {
  id: number;
  name: string;
  footerName: string;
  url: string;
  bgColor: string;
  icon: SocialIconName;
  showInNetworks: boolean;
}[] = [
  {
    id: 1,
    name: "Linkedin",
    footerName: "LinkedIn",
    url: "https://www.linkedin.com/in/shehriyar-alam-4178642bb",
    bgColor: "#0A66C2",
    icon: "linkedin",
    showInNetworks: true,
  },
  {
    id: 2,
    name: "Facebook",
    footerName: "Facebook",
    url: "https://www.facebook.com/profile.php?id=61569177115589",
    bgColor: "#1877F2",
    icon: "facebook",
    showInNetworks: true,
  },
  {
    id: 3,
    name: "X/Twitter",
    footerName: "Twitter",
    url: "https://x.com/shehriyar__alam",
    bgColor: "#000000",
    icon: "x",
    showInNetworks: true,
  },
  {
    id: 4,
    name: "Instagram",
    footerName: "Instagram",
    url: "https:://instagram",
    bgColor: "#000000",
    icon: "instagram",
    showInNetworks: false,
  },
  {
    id: 5,
    name: "WhatsApp",
    footerName: "WhatsApp",
    url: `https://wa.me/923120246893?text=${encodeURIComponent("Hi, I want to connect with you!")}`,
    bgColor: "#25D366",
    icon: "whatsapp",
    showInNetworks: false,
  },
];

export const footerData = {
  label: "Contact Me",
  heading: "Ways to Connect",
  email: "hshehriyaralam@gmail.com",
  messageLabel: "Message Me:",
  sendMessageLabel: "Send Message",
  skills: [
    { label: "Full Stack Development", bg: "#F3F3F3", text: "#000000" },
    { label: "Workflow Automation", bg: "#9FB6C6", text: "#FFFFFF" },
    { label: "AI Integration", bg: "#DFF25E", text: "#000000" },
    { label: "Problem Solver", bg: "#9B6B9E", text: "#FFFFFF" },
  ],
  formFields: [
    { name: "name", type: "text", placeholder: "Your Name *", required: true },
    { name: "email", type: "email", placeholder: "Your Email *", required: true },
    {
      name: "phone",
      type: "tel",
      placeholder: "Your Phone Number",
      required: false,
    },
    {
      name: "description",
      type: "textarea",
      placeholder: "Description *",
      required: true,
    },
  ] as const,
};

export const navigationData = {
  name: heroData.nameLines[0],
  links: [
    { label: "About", href: "#about" },
    { label: "Projects", href: "#projects" },
    { label: "Career", href: "#career" },
    { label: "Education", href: "#education" },
    { label: "Certifications", href: "#certifications" },
  ],
  contactLabel: "Contact",
  contactHref: "#contact",
};

export const aboutSection = {
  label: "About Me",
  heading: "Hello, I’m  Shehriyar",
  description:
    "Discover my skills, projects, and expertise in building modern web applications.",
  mission:
    "My mission is to build innovative digital experiences and create impactful solutions through technology.",
};

export const accordionData: AccordionItem[] = [
  {
    id: 1,
    number: "1",
    title: "Frontend Development",
    badgeBg: "#D1D5DB",
    content:
      "I build responsive, modern, and user-friendly interfaces using React.js, JavaScript, and modern frontend technologies.",
  },
  {
    id: 2,
    number: "2",
    title: "Backend Development",
    badgeBg: "#9FB6C6",
    content:
      "I develop robust server-side applications, REST APIs, and backend systems to power seamless web experiences.",
  },
  {
    id: 3,
    number: "3",
    title: "Database Management",
    badgeBg: "#DFF25E",
    content:
      "I design and manage efficient databases, ensuring secure data storage, smooth operations, and reliable performance.",
  },
  {
    id: 4,
    number: "4",
    title: "Full Stack Solutions",
    badgeBg: "#9B6B9E",
    content:
      "I develop end-to-end web applications, combining frontend and backend technologies to deliver scalable digital solutions.",
  },
];

export const testimonialsSection = {
  label: "Testimonials",
  heading: "People Say",
};

export const testimonialsData: Testimonial[] = [
  {
    id: 1,
    quote:
      "As a business partner, Dave is transparent, strategic, and deeply committed to long-term success. You always know where you stand with him.",
    name: "Theodore Blake",
    role: "Brand Manager, Wellox",
    avatar:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop",
  },
  {
    id: 2,
    quote:
      "Working with Dave has been a transformative experience for our business. He brings sharp strategic insight while staying grounded and practical. His ability to balance vision with execution makes him an great partner.",
    name: "Ava Williams",
    role: "CTO, Hill Communications",
    avatar:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200&auto=format&fit=crop",
  },
  {
    id: 3,
    quote:
      "Collaborating with Dave pushed our business to the next level. His strategic thinking and calm decision-making are invaluable.",
    name: "Pat Moravich",
    role: "CEO, Acronis",
    avatar:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=200&auto=format&fit=crop",
  },
  {
    id: 4,
    quote:
      "Dave combines deep market understanding with genuine care for people. Every conversation leaves our team clearer and more motivated to execute.",
    name: "Sarah Jenkins",
    role: "Founder, Nova Labs",
    avatar:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200&auto=format&fit=crop",
  },
];