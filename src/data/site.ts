export const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Programs", href: "#programs" },
  { label: "Faculty", href: "#faculty" },
  { label: "Clinical", href: "#clinical" },
  { label: "Admissions", href: "#admissions" },
  { label: "News", href: "#news" },
  { label: "Contact", href: "#contact" },
] as const;

export const HERO_STAT = {
  value: 30,
  suffix: "+",
  label: "years shaping healthcare leaders across the region",
};

export const ABOUT_PILLARS = [
  {
    no: "01",
    title: "Academic Excellence",
    desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
  },
  {
    no: "02",
    title: "Clinical Training",
    desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
  },
  {
    no: "03",
    title: "Research & Innovation",
    desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
  },
];

export const PROGRAM_FILTERS = ["All", "Undergraduate", "Postgraduate", "Diploma"] as const;

export type Program = {
  id: string;
  title: string;
  category: "Undergraduate" | "Postgraduate" | "Diploma";
  duration: string;
  credits: string;
  blurb: string;
  overview: string;
  careers: string[];
  image: string;
};

export const PROGRAMS: Program[] = [
  {
    id: "bs-nursing",
    title: "BSc Nursing",
    category: "Undergraduate",
    duration: "4 Years",
    credits: "136 Credits",
    blurb:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt.",
    overview:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
    careers: ["Registered Nurse", "Critical Care", "Community Health", "Nurse Educator"],
    image:
      "https://images.unsplash.com/photo-1579684385121-634e2c1b1d5a?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "post-rn",
    title: "Post RN BScN",
    category: "Postgraduate",
    duration: "2 Years",
    credits: "72 Credits",
    blurb:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt.",
    overview:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo.",
    careers: ["Nurse Manager", "Advanced Practice", "Clinical Specialist", "Researcher"],
    image:
      "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "med-tech",
    title: "Medical Technology",
    category: "Undergraduate",
    duration: "4 Years",
    credits: "140 Credits",
    blurb:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt.",
    overview:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.",
    careers: ["Lab Technologist", "Pathology", "Microbiology", "Research Associate"],
    image:
      "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "allied-health",
    title: "Allied Health Sciences",
    category: "Diploma",
    duration: "2 Years",
    credits: "68 Credits",
    blurb:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt.",
    overview:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.",
    careers: ["Physiotherapy Aide", "Radiography", "Dialysis Tech", "OT Technician"],
    image:
      "https://images.unsplash.com/photo-1631815588090-d4bfec5b1ccb?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "midwifery",
    title: "Midwifery",
    category: "Diploma",
    duration: "2 Years",
    credits: "64 Credits",
    blurb:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt.",
    overview:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation.",
    careers: ["Midwife", "Maternal Health", "Community Outreach", "Lactation Consultant"],
    image:
      "https://images.unsplash.com/photo-1551601651-2a8555f1a136?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "msn",
    title: "Master of Science in Nursing",
    category: "Postgraduate",
    duration: "2 Years",
    credits: "48 Credits",
    blurb:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt.",
    overview:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.",
    careers: ["Nurse Practitioner", "Policy Advisor", "Faculty", "Clinical Researcher"],
    image:
      "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=1200&q=80",
  },
];

export const FACULTY = [
  {
    name: "Dr. Amina Rahman",
    role: "Dean, Faculty of Nursing",
    specialty: "Critical Care · Evidence-Based Practice",
    bio: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    image:
      "https://images.unsplash.com/photo-1559839734-3974d4dffdb3?auto=format&fit=crop&w=600&q=80",
  },
  {
    name: "Prof. Imran Siddiqui",
    role: "Head, Medical Technology",
    specialty: "Clinical Pathology · Research Methods",
    bio: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    image:
      "https://images.unsplash.com/photo-1567532939414-535a6e0e4c8a?auto=format&fit=crop&w=600&q=80",
  },
  {
    name: "Dr. Sara Khalil",
    role: "Associate Professor, Midwifery",
    specialty: "Maternal Health · Community Care",
    bio: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    image:
      "https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&w=600&q=80",
  },
  {
    name: "Prof. Hassan Ali",
    role: "Director, Clinical Training",
    specialty: "Simulation · Skills Assessment",
    bio: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    image:
      "https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&w=600&q=80",
  },
];

export const CLINICAL_PARTNERS = [
  {
    no: "01",
    title: "Affiliated Teaching Hospitals",
    desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation.",
    stat: "12",
    statLabel: "partner hospitals",
  },
  {
    no: "02",
    title: "Community Health Rotations",
    desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation.",
    stat: "1,200",
    statLabel: "clinical hours per student",
  },
  {
    no: "03",
    title: "Simulation & Skills Labs",
    desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation.",
    stat: "24/7",
    statLabel: "lab access",
  },
  {
    no: "04",
    title: "Graduate Outcomes",
    desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation.",
    stat: "94%",
    statLabel: "employment within 6 months",
  },
];

export const ADMISSION_STEPS = [
  { step: "01", title: "Personal Information", fields: ["Full name", "Email", "Phone", "Date of birth"] },
  { step: "02", title: "Academic Background", fields: ["Last qualification", "Institution", "Year of completion", "GPA / Grade"] },
  { step: "03", title: "Program Selection", fields: ["Program of interest", "Preferred intake", "Campus"] },
  { step: "04", title: "Review & Submit", fields: ["Confirm details", "Upload documents", "Submit application"] },
];

export const NEWS = [
  {
    date: "Jul 12, 2026",
    category: "Announcement",
    title: "Lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor",
    excerpt:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.",
    image:
      "https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=1600&q=80",
    featured: true,
  },
  {
    date: "Jun 28, 2026",
    category: "Research",
    title: "Sed do eiusmod tempor incididunt ut labore et dolore magna",
    excerpt:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore.",
    image:
      "https://images.unsplash.com/photo-1576091160399-1ba96d8c3b29?auto=format&fit=crop&w=800&q=80",
    featured: false,
  },
  {
    date: "Jun 05, 2026",
    category: "Event",
    title: "Ut enim ad minim veniam quis nostrud exercitation ullamco laboris",
    excerpt:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore.",
    image:
      "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=800&q=80",
    featured: false,
  },
  {
    date: "May 22, 2026",
    category: "Student Life",
    title: "Duis aute irure dolor in reprehenderit in voluptate velit esse",
    excerpt:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore.",
    image:
      "https://images.unsplash.com/photo-1523530822-10a92b09ba57?auto=format&fit=crop&w=800&q=80",
    featured: false,
  },
];

export const TESTIMONIALS = [
  {
    name: "Ayesha Khan",
    program: "BS Nursing, Class of 2024",
    quote:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.",
    avatar:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=300&q=80",
  },
  {
    name: "Bilal Ahmed",
    program: "Medical Technology, 2023",
    quote:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.",
    avatar:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&q=80",
  },
  {
    name: "Sana Malik",
    program: "Post RN, 2024",
    quote:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.",
    avatar:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=300&q=80",
  },
];
