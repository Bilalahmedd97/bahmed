export interface Event {
  id: string;
  title: string;
  date: string;
  description: string;
  registrationLink?: string;
  imageUrl?: string;
  isPast: boolean;
  recap?: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  headshotUrl: string;
  linkedinUrl: string;
}

export interface Partner {
  id: string;
  name: string;
  logoUrl: string;
  description: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface Stats {
  members: number;
  yearsActive: number;
  partners: number;
}

export const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/faq', label: 'FAQ' },
  { href: '/team', label: 'Team' },
  { href: '/partnerships', label: 'Partnerships' },
  { href: '/professional-partners', label: 'Professional Partners' },
  { href: '/events', label: 'Events' },
  { href: '/contact', label: 'Contact Us' },
];

export const events: Event[] = [
  {
    id: "evt-001",
    title: "Annual Networking Night 2025",
    date: "2025-04-15",
    description:
      "Join us for our flagship networking event connecting BAP members with leading accounting and finance professionals. Enjoy panel discussions, one-on-one networking rounds, and career insights from Big 4 and mid-tier firm representatives.",
    registrationLink: "https://forms.example.com/networking-night-2025",
    imageUrl: "/images/events/networking-night-2025.jpg",
    isPast: false,
  },
  {
    id: "evt-002",
    title: "Tax Law Workshop with Deloitte",
    date: "2025-05-08",
    description:
      "A hands-on workshop exploring recent changes to Australian tax legislation. Deloitte tax specialists will walk through case studies and practical scenarios relevant to students entering the profession.",
    registrationLink: "https://forms.example.com/tax-workshop-2025",
    imageUrl: "/images/events/tax-workshop-2025.jpg",
    isPast: false,
  },
  {
    id: "evt-003",
    title: "Careers in Audit Panel",
    date: "2025-06-20",
    description:
      "A panel of audit professionals from PwC, KPMG, and Grant Thornton share their career journeys, day-to-day responsibilities, and advice for students interested in audit and assurance services.",
    registrationLink: "https://forms.example.com/audit-panel-2025",
    isPast: false,
  },
  {
    id: "evt-004",
    title: "Semester 2 Induction & Welcome Evening",
    date: "2024-08-05",
    description:
      "New and returning members gathered for our Semester 2 induction, including a welcome address from the faculty advisor, introductions to the executive team, and an overview of upcoming events and volunteer opportunities.",
    imageUrl: "/images/events/induction-sem2-2024.jpg",
    isPast: true,
    recap:
      "Over 60 students attended the induction, with 15 new members officially joining the chapter. The evening highlighted our partnership announcements and the professional development calendar for the semester.",
  },
  {
    id: "evt-005",
    title: "Excel for Finance Professionals Bootcamp",
    date: "2024-09-12",
    description:
      "A practical full-day bootcamp covering advanced Excel techniques used daily in finance roles — financial modelling, pivot tables, Power Query, and dashboard design.",
    imageUrl: "/images/events/excel-bootcamp-2024.jpg",
    isPast: true,
    recap:
      "Participants rated the bootcamp 4.8 out of 5. The session was led by a CPA from RSM Australia and covered real-world financial modelling templates that attendees could take away.",
  },
  {
    id: "evt-006",
    title: "Women in Finance Breakfast",
    date: "2024-10-24",
    description:
      "A morning event celebrating and empowering women in accounting and finance, featuring three senior women leaders discussing their paths to partnership and strategies for navigating the profession.",
    imageUrl: "/images/events/women-in-finance-2024.jpg",
    isPast: true,
    recap:
      "Sold out with 45 attendees, the event sparked meaningful conversations about gender equity in the profession and resulted in several mentorship connections between students and industry professionals.",
  },
];

// TODO: Replace with actual image files in /public/images/
export const teamMembers: TeamMember[] = [
  {
    id: "tm-001",
    name: "Anika Sharma",
    role: "President",
    headshotUrl: "/images/team/anika-sharma.jpg",
    linkedinUrl: "https://linkedin.com/in/anika-sharma",
  },
  {
    id: "tm-002",
    name: "Liam Nguyen",
    role: "Vice President — Internal",
    headshotUrl: "/images/team/liam-nguyen.jpg",
    linkedinUrl: "https://linkedin.com/in/liam-nguyen",
  },
  {
    id: "tm-003",
    name: "Sophie Zhang",
    role: "Vice President — External",
    headshotUrl: "/images/team/sophie-zhang.jpg",
    linkedinUrl: "https://linkedin.com/in/sophie-zhang",
  },
  {
    id: "tm-004",
    name: "Marcus Bell",
    role: "Treasurer",
    headshotUrl: "/images/team/marcus-bell.jpg",
    linkedinUrl: "https://linkedin.com/in/marcus-bell",
  },
  {
    id: "tm-005",
    name: "Priya Patel",
    role: "Secretary",
    headshotUrl: "/images/team/priya-patel.jpg",
    linkedinUrl: "https://linkedin.com/in/priya-patel",
  },
  {
    id: "tm-006",
    name: "Jordan Kim",
    role: "Events Director",
    headshotUrl: "/images/team/jordan-kim.jpg",
    linkedinUrl: "https://linkedin.com/in/jordan-kim",
  },
  {
    id: "tm-007",
    name: "Elena Russo",
    role: "Marketing Director",
    headshotUrl: "/images/team/elena-russo.jpg",
    linkedinUrl: "https://linkedin.com/in/elena-russo",
  },
  {
    id: "tm-008",
    name: "Daniel Okafor",
    role: "Partnerships Director",
    headshotUrl: "/images/team/daniel-okafor.jpg",
    linkedinUrl: "https://linkedin.com/in/daniel-okafor",
  },
];

export const partners: Partner[] = [
  {
    id: "p-001",
    name: "Swinburne University — Faculty of Business and Law",
    logoUrl: "/images/partners/swinburne.png",
    description:
      "Our home faculty provides academic support, event venues, and faculty advisor oversight that helps shape the professional development programmes we offer each semester.",
  },
  {
    id: "p-002",
    name: "CPA Australia",
    logoUrl: "/images/partners/cpa-australia.png",
    description:
      "CPA Australia co-sponsors our professional development series, offering student memberships, study resources, and direct access to the CPA network for BAP members.",
  },
  {
    id: "p-003",
    name: "Chartered Accountants Australia and New Zealand (CAANZ)",
    logoUrl: "/images/partners/caanz.png",
    description:
      "CAANZ partners with us to deliver workshops on the CA pathway, mentoring programmes, and exclusive networking opportunities with chartered accountants across Australia.",
  },
  {
    id: "p-004",
    name: "Institute of Public Accountants (IPA)",
    logoUrl: "/images/partners/ipa.png",
    description:
      "The IPA supports our chapter through sponsorship of community accounting initiatives and career guidance resources for members exploring public practice.",
  },
];

export const professionalPartners: Partner[] = [
  {
    id: "pp-001",
    name: "Deloitte",
    logoUrl: "/images/partners/deloitte.png",
    description:
      "Deloitte Australia engages with our chapter through campus recruitment events, technical workshops on audit and tax, and graduate programme information sessions.",
  },
  {
    id: "pp-002",
    name: "PricewaterhouseCoopers (PwC)",
    logoUrl: "/images/partners/pwc.png",
    description:
      "PwC partners with BAP to offer exclusive insight days, case competition sponsorship, and direct connections to their campus recruitment team.",
  },
  {
    id: "pp-003",
    name: "KPMG",
    logoUrl: "/images/partners/kpmg.png",
    description:
      "KPMG collaborates with our chapter on their Virtual Internship Programme and hosts annual office tours and meet-the-team evenings for BAP members.",
  },
  {
    id: "pp-004",
    name: "Ernst & Young (EY)",
    logoUrl: "/images/partners/ey.png",
    description:
      "EY supports student development through their EY Badges platform, career panels, and participation in our semester networking events.",
  },
  {
    id: "pp-005",
    name: "Grant Thornton",
    logoUrl: "/images/partners/grant-thornton.png",
    description:
      "Grant Thornton provides mid-tier career perspectives, mentoring through their graduate alumni, and sponsorship of our annual community service day.",
  },
  {
    id: "pp-006",
    name: "RSM Australia",
    logoUrl: "/images/partners/rsm.png",
    description:
      "RSM Australia delivers technical training sessions, participates in our careers fair, and offers mock interview practice for members preparing for recruitment season.",
  },
  {
    id: "pp-007",
    name: "BDO Australia",
    logoUrl: "/images/partners/bdo.png",
    description:
      "BDO engages BAP members through industry insight events, sponsorship of select workshops, and access to their graduate talent programme.",
  },
];

export const stats: Stats = {
  members: 120,
  yearsActive: 8,
  partners: partners.length + professionalPartners.length,
};

export const faqItems: FaqItem[] = [
  {
    id: "faq-001",
    question: "What is Beta Alpha Psi?",
    answer:
      "Beta Alpha Psi (BAP) is an international honorary organisation for students in accounting, finance, and information systems. Founded in 1919, BAP recognises academic excellence and connects students with professional opportunities, leadership development, and a global network of peers and practitioners.",
  },
  {
    id: "faq-002",
    question: "Who is eligible to join the Swinburne chapter?",
    answer:
      "Eligibility is open to Swinburne University students enrolled in an accounting, finance, or information systems degree who meet the GPA threshold (a credit average or above), have completed at least one semester of study, and demonstrate a commitment to professional development. Both undergraduate and postgraduate students are welcome.",
  },
  {
    id: "faq-003",
    question: "How do I apply for membership?",
    answer:
      "Applications open at the start of each semester. To apply, complete the online application form linked on our Contact Us page, provide your academic transcript, and attend one of our induction information sessions. Successful applicants will be notified by email within two weeks.",
  },
  {
    id: "faq-004",
    question: "Is there a membership fee?",
    answer:
      "Yes. There is a one-time international membership fee paid directly to the Beta Alpha Psi international organisation, as well as a small local chapter fee that covers event costs and materials. Exact amounts are confirmed each semester — please check our Contact page or ask at an induction session for the current rates.",
  },
  {
    id: "faq-005",
    question: "What activities do members participate in?",
    answer:
      "Members participate in professional development workshops, networking nights with industry partners, community service projects, case competitions, and BAP international events. You will also have access to mentoring programmes, exclusive recruitment events with our corporate partners, and leadership roles within the chapter executive.",
  },
  {
    id: "faq-006",
    question: "Do I need to attend every event to maintain membership?",
    answer:
      "Members are required to meet a minimum activity threshold each semester to maintain good standing with the chapter. This typically involves attending a set number of professional development events. Specific requirements are provided at induction and in the member handbook.",
  },
  {
    id: "faq-007",
    question: "Can I get involved without being a full member?",
    answer:
      "Yes. Most of our events are open to all Swinburne students, not just BAP members. We encourage any student interested in accounting or finance to attend our events, and many attendees choose to apply for full membership once they experience what BAP has to offer.",
  },
  {
    id: "faq-008",
    question: "How do I contact the chapter?",
    answer:
      "The best way to reach us is via the Contact Us form on this website or by emailing bap@swinburne.edu.au. You can also follow us on LinkedIn and Instagram for event announcements and chapter news.",
  },
];

