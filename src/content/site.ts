/**
 * All editable website content lives here.
 * Update text, timings, prices and links in this file — the sections read from it.
 */

export const brand = {
  name: "Yogatapashakti",
  tagline: "Hatha Yoga & Pranayama",
};

export const contact = {
  instructor: "Shweta Ramchandra Pagare",
  phoneDisplay: "+91 98190 02105",
  phoneHref: "tel:+919819002105",
  whatsappNumber: "919819002105",
  email: "yogatapashakti@gmail.com",
  address: "Studio address to be updated, India",
  mapQuery: "India",
  timings: ["Mon – Fri: 6:00 AM – 8:30 PM", "Sat: 7:00 AM – 12:00 PM", "Sun: Closed"],
  socials: {
    instagram: "https://www.instagram.com/yogatapashakti",
    facebook: "https://www.facebook.com/yogatapashakti",
    youtube: "https://www.youtube.com/@yogatapashakti",
  },
};

export const navLinks = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "offerings", label: "Offerings" },
  { id: "experience", label: "Experience" },
  { id: "schedule", label: "Schedule" },
  { id: "corporate", label: "Corporate & Schools" },
  { id: "testimonials", label: "Testimonials" },
  { id: "faqs", label: "FAQs" },
  { id: "contact", label: "Contact" },
] as const;

export const classTypes = [
  "Online Classes",
  "Personal / Group Sessions",
  "School & Corporate Workshops",
] as const;

export const preferredTimes = [
  "Early morning (6 – 8 AM)",
  "Morning (8 – 11 AM)",
  "Evening (5 – 7 PM)",
  "Late evening (7 – 9 PM)",
] as const;

export const heroSlides = [
  {
    eyebrow: "Hatha Yoga & Pranayama",
    title: "Welcome to Yogatapashakti",
    highlight: "Where Tradition Meets Transformation",
    description:
      "A sanctuary for authentic, time-honoured yoga — guided with care, rooted in Indian tradition and designed for modern lives.",
  },
  {
    eyebrow: "Hatha Yoga",
    title: "Authentic Hatha Yoga",
    highlight: "for Strength, Flexibility & Inner Calm",
    description:
      "Mindful asanas practised with precision and patience to build a body that is strong, supple and steady.",
  },
  {
    eyebrow: "Pranayama",
    title: "Pranayama",
    highlight: "Breathe Deeply, Live Fully",
    description:
      "Learn the ancient art of breath control to quiet the mind, lift your energy and restore balance every day.",
  },
];

export const about = {
  title: "A practice rooted in tradition, guided by care",
  paragraphs: [
    "Yogatapashakti brings together tapas — steady, dedicated practice — and shakti — the energy it awakens within. Our classes follow the classical path of Hatha Yoga and Pranayama, taught in a calm, unhurried way.",
    "Whether you are stepping onto the mat for the first time or deepening years of practice, every session is designed to meet you where you are and help you grow with awareness.",
  ],
  pillars: ["Classical Hatha", "Breath-led practice", "Small, personal batches"],
};

export const instructor = {
  name: "Shweta Ramchandra Pagare",
  role: "Founder & Lead Instructor",
  title: "Know Your Instructor",
  paragraphs: [
    "Shweta has been practising and teaching yoga for over [X] years, guiding students of every age and ability towards a healthier body and a calmer mind.",
    "She holds [certification / qualification placeholder] and has trained in classical Hatha Yoga and Pranayama under [guru / institute placeholder].",
    "Her teaching approach is gentle yet disciplined — focusing on correct alignment, mindful breathing and a practice you can sustain for life.",
  ],
  highlights: [
    { value: "[X]+", label: "Years teaching" },
    { value: "[X]+", label: "Students guided" },
    { value: "[X]", label: "Certifications" },
  ],
};

export const offerings = [
  {
    icon: "monitor",
    title: "Online Classes",
    description:
      "Live, interactive sessions from the comfort of your home — with personal attention and corrections in real time.",
  },
  {
    icon: "users",
    title: "Personal / Group Sessions",
    description:
      "One-on-one sessions tailored to your goals, or small group batches that bring friends and family together.",
  },
  {
    icon: "building",
    title: "School and Corporate Workshops",
    description:
      "Engaging workshops for students and teams that build focus, reduce stress and nurture lasting wellbeing.",
  },
] as const;

export const reels = [
  { caption: "Morning Surya Namaskar flow", kind: "Reel" },
  { caption: "Anulom Vilom for beginners", kind: "Video" },
  { caption: "Hip-opening Hatha sequence", kind: "Reel" },
  { caption: "Bhramari — the humming breath", kind: "Reel" },
  { caption: "Corporate wellness session", kind: "Video" },
  { caption: "Balancing poses with Shweta", kind: "Reel" },
];

export const weeklySchedule = [
  { day: "Monday", sessions: [{ time: "6:30 – 7:30 AM", name: "Hatha Yoga", mode: "Studio" }, { time: "7:00 – 8:00 PM", name: "Pranayama", mode: "Online" }] },
  { day: "Tuesday", sessions: [{ time: "6:30 – 7:30 AM", name: "Hatha Yoga", mode: "Online" }, { time: "6:00 – 7:00 PM", name: "Beginners Batch", mode: "Studio" }] },
  { day: "Wednesday", sessions: [{ time: "6:30 – 7:30 AM", name: "Hatha Yoga", mode: "Studio" }, { time: "7:00 – 8:00 PM", name: "Pranayama", mode: "Online" }] },
  { day: "Thursday", sessions: [{ time: "6:30 – 7:30 AM", name: "Hatha Yoga", mode: "Online" }, { time: "6:00 – 7:00 PM", name: "Beginners Batch", mode: "Studio" }] },
  { day: "Friday", sessions: [{ time: "6:30 – 7:30 AM", name: "Hatha Yoga", mode: "Studio" }, { time: "7:00 – 8:00 PM", name: "Pranayama & Meditation", mode: "Online" }] },
  { day: "Saturday", sessions: [{ time: "8:00 – 9:30 AM", name: "Weekend Long Practice", mode: "Studio" }] },
];

/** Dates are YYYY-MM-DD. They also mark days on the calendar. */
export const upcomingEvents = [
  { date: "2026-12-06", title: "Pranayama Intensive", detail: "3-hour deep-dive into breathwork · Studio & Online" },
  { date: "2026-12-13", title: "Beginners' Foundation Workshop", detail: "Start your practice the right way · Studio" },
  { date: "2026-12-21", title: "Winter Solstice Sadhana", detail: "108 Surya Namaskars & meditation · Studio" },
  { date: "2026-12-27", title: "Yoga for Desk Workers", detail: "Release neck, back and shoulder tension · Online" },
];

export const programs = [
  {
    icon: "briefcase",
    title: "Corporate Wellness Programs",
    description: "Structured programs that lower stress, boost focus and build a healthier workplace culture.",
  },
  {
    icon: "heart",
    title: "Employee Wellness Sessions",
    description: "On-site or online sessions — from desk yoga to guided breathwork — that fit into the workday.",
  },
  {
    icon: "school",
    title: "School Yoga Programs",
    description: "Age-appropriate yoga that helps children build concentration, posture, confidence and calm.",
  },
  {
    icon: "sparkles",
    title: "Customised Workshops",
    description: "Themed workshops designed around your group's goals, schedule and space.",
  },
] as const;

export const testimonials = [
  { name: "Priya Deshmukh", role: "Online student", rating: 5, quote: "Shweta ma'am's classes have completely changed my mornings. My back pain has reduced and I feel calmer through the day." },
  { name: "Rahul Mehta", role: "Corporate workshop", rating: 5, quote: "Our team loved the wellness sessions. Simple, practical techniques that we actually use between meetings." },
  { name: "Anjali Kulkarni", role: "Group sessions", rating: 5, quote: "The pranayama practice is so beautifully explained. I finally understand how to breathe properly." },
  { name: "Sneha Patil", role: "Beginner", rating: 5, quote: "As a complete beginner I was nervous, but every class felt welcoming and personal. Highly recommended!" },
  { name: "Vikram Joshi", role: "Personal sessions", rating: 5, quote: "Patient, knowledgeable and encouraging. My flexibility and posture have improved within a few months." },
];

export const videoTestimonials = [
  { name: "Student story — Meera", duration: "1:24" },
  { name: "Corporate feedback — Team Lead", duration: "0:58" },
  { name: "Parent's view — School Program", duration: "1:12" },
];

export const faqGroups = [
  {
    title: "Class-related",
    items: [
      { q: "What style of yoga do you teach?", a: "We teach classical Hatha Yoga along with Pranayama (breathwork) and short meditation practices." },
      { q: "How long is each class?", a: "Regular classes are 60 minutes. Weekend long practices and workshops run 90 minutes to 3 hours." },
      { q: "Are classes available online?", a: "Yes — live online classes run alongside studio sessions, with real-time guidance from the instructor." },
      { q: "What should I bring to class?", a: "A yoga mat, a water bottle and comfortable clothing. For online classes, a quiet space with your camera on." },
    ],
  },
  {
    title: "Beginner-related",
    items: [
      { q: "I have never done yoga. Can I join?", a: "Absolutely. Our beginners' batches are designed for first-timers, and every pose has easier variations." },
      { q: "I am not flexible. Is that a problem?", a: "Not at all. Flexibility is a result of practice, not a requirement to begin." },
      { q: "Can I join with a health condition?", a: "Please share any medical conditions before your first session so we can adapt the practice for you safely." },
    ],
  },
  {
    title: "Booking / Timings / Fees",
    items: [
      { q: "How do I book a trial session?", a: "Click any 'Book a Trial Session' button, fill in your details and we will confirm your slot on WhatsApp." },
      { q: "What are the fees?", a: "Fees depend on the format and batch. [Add your fee structure here] — message us on WhatsApp for current pricing." },
      { q: "Can I change my batch timing?", a: "Yes, batch changes are possible subject to availability. Just let us know in advance." },
      { q: "Do you offer packages or monthly plans?", a: "Yes, monthly and quarterly plans are available. [Add package details here]" },
    ],
  },
];

export const policyLinks = [
  { to: "/privacy-policy", label: "Privacy Policy" },
  { to: "/terms-and-conditions", label: "Terms & Conditions" },
  { to: "/refund-policy", label: "Refund Policy" },
] as const;
