/**
 * Site-wide copy and facts. Everything here should pass the brand's claims
 * audit: no guaranteed outcomes, no visa advice, no figure without a source.
 */

export const CONTACT = {
  email: "info@stargateeducationconsultants.com",
  phone: "+44 7404 766169",
  phoneHref: "tel:+447404766169",
  hours: "Monday to Friday, 9am to 6pm",
};

/** Cities where our courses are taught (see lib/courses.ts for the map). */
export const CAMPUSES = [
  "London",
  "Birmingham",
  "Bristol",
  "Derby",
  "Leeds",
  "Luton",
  "Manchester",
  "Newcastle",
  "Nottingham",
  "Sunderland",
];

/** Key points for the homepage slider. Photos are CC0 (StockSnap), except London. */
export const SLIDES = [
  {
    key: "guidance",
    tab: "Free guidance",
    title: "Free, one‑to‑one guidance",
    text: "Talk through your options with a real adviser. Our help costs you nothing: we are paid by the universities and colleges we work with when a student enrols.",
    image: "/images/photos/listening.jpg",
    alt: "Two women talking one to one at a round table by a window",
    href: "/contact",
    cta: "Book a free consultation",
  },
  {
    key: "no-a-levels",
    tab: "No A-levels",
    title: "No A-levels? There’s still a way in.",
    text: "Foundation years and HNDs are designed for students without the standard entry requirements. We’ll show you which ones fit.",
    image: "/images/photos/no-a-levels.jpg",
    alt: "A student reading at a table in a bright study space",
    href: "/courses?level=foundation-year",
    cta: "See foundation year courses",
  },
  {
    key: "around-life",
    tab: "Around your life",
    title: "Study around work and family",
    text: "Most of our courses are taught on campus about two days a week, so many students keep working while they study.",
    image: "/images/photos/study-life.jpg",
    alt: "A mother taking notes at the kitchen table while her young son draws beside her",
    href: "/how-it-works",
    cta: "See how it works",
  },
  {
    key: "cities",
    tab: "10 cities",
    title: "Ten cities, plus online",
    text: "Campuses from London to Newcastle, and master’s degrees you can study online, part-time.",
    image: "/images/places/london.jpg",
    alt: "The City of London skyline across the River Thames",
    href: "/courses",
    cta: "Find a course near you",
  },
  {
    key: "finance",
    tab: "Student finance",
    title: "Help with student finance",
    text: "We explain tuition fee and maintenance loans in plain English, and help you get your application in on time.",
    image: "/images/photos/finance.jpg",
    alt: "Small stacks of coins on a table",
    href: "/services",
    cta: "See our services",
  },
  {
    key: "graduate",
    tab: "Graduate",
    title: "Finish with a UK qualification",
    text: "Every course on our list leads to a UK award: an HND, an honours degree or a master’s.",
    image: "/images/photos/graduate.jpg",
    alt: "A smiling graduate holding her cap on her head",
    href: "/courses",
    cta: "Browse all courses",
  },
] as const;

/** Photos that need a credit line. Course photos are CC0 (StockSnap). */
export const PHOTO_CREDITS = [
  {
    what: "City of London skyline",
    who: "Diliff",
    licence: "CC BY-SA 3.0",
    licenceUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
    source: "https://commons.wikimedia.org/wiki/File:City_of_London_skyline_from_London_City_Hall_-_Oct_2008.jpg",
    note: "Cropped",
  },
  {
    what: "Photos of people, places and courses",
    who: "StockSnap contributors",
    licence: "CC0 1.0",
    licenceUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
    source: "https://stocksnap.io",
    note: "Resized",
  },
];

export const SERVICES = [
  {
    key: "consultation",
    title: "Admission consultation",
    text: "We look at your background, your goals and your week, then tell you plainly which courses fit and which don't.",
    detail: [
      "An honest read of your eligibility",
      "A shortlist of courses that suit your goals",
      "Campus and timetable options near you",
    ],
  },
  {
    key: "application",
    title: "Application support",
    text: "Forms, documents and your personal statement, checked line by line before anything is sent.",
    detail: ["Personal statement review", "Document checklist", "Deadlines tracked for you"],
  },
  {
    key: "finance",
    title: "Student finance guidance",
    text: "How tuition fee and maintenance loans work, what you may be eligible for, and how to apply on time.",
    detail: ["Eligibility explained", "Help with the application", "Repayment in plain English"],
  },
  {
    key: "interview",
    title: "Interview preparation",
    text: "Many courses include an academic interview. We run practice sessions so you walk in ready.",
    detail: ["Mock interviews", "Likely questions, talked through", "Feedback you can use"],
  },
  {
    key: "career",
    title: "Career advice",
    text: "We connect the course to the work you want, so the degree is a step towards something.",
    detail: ["Course-to-career mapping", "Progression routes after an HND", "Postgraduate options"],
  },
  {
    key: "cv",
    title: "CV help",
    text: "Some courses ask for a CV before you start. We help you write one that tells your story well.",
    detail: ["Structure and wording", "Experience framed for admissions", "A version you can keep using"],
  },
] as const;

/** The three steps, in the brand's own words: choose, apply, enrol. */
export const STEPS = [
  {
    word: "Choose",
    title: "A free conversation",
    text: "Tell us where you are starting from. We listen, check your eligibility and shortlist courses that fit your life.",
    time: "About 30 minutes",
  },
  {
    word: "Apply",
    title: "Your application, done properly",
    text: "We help with the form, your personal statement, documents, student finance and interview practice.",
    time: "Usually a few weeks",
  },
  {
    word: "Enrol",
    title: "Through the door",
    text: "When the university makes its decision, we help you accept, enrol and prepare for your first day.",
    time: "Until your first day",
  },
];

export const WORRIES = [
  {
    q: "University isn’t for people like me.",
    a: "Universities admit students from every background, and many run support for people who are first in their family to study.",
  },
  {
    q: "I’m too old.",
    a: "There is no upper age limit for a degree. Plenty of students start in their 30s, 40s and beyond.",
  },
  {
    q: "I don’t have the right qualifications.",
    a: "Foundation years and HNDs are designed for this. Some courses also consider work and life experience, often from age 21.",
  },
  {
    q: "I can’t afford it.",
    a: "Eligible UK students can get a tuition fee loan, repaid only once their earnings pass a set threshold.",
  },
];

/**
 * Testimonials from students the team has advised.
 * Confirm written consent before publishing under the Stargate name.
 */
export const TESTIMONIALS = [
  {
    quote:
      "Staff are all good listeners and professional, and I felt at ease explaining my story and future aspirations. They easily pointed me in the right direction.",
    name: "Seline Ahmat",
    role: "Second-year law student",
  },
  {
    quote:
      "I struggled for months to find the right education consultants. Finding them made the process seamless and stress free.",
    name: "Simon Adeniyi",
    role: "Business management graduate",
  },
  {
    quote:
      "The team are friendly and very patient when listening to the needs of prospective students. A team full of humour goes a long way too.",
    name: "John Thompson",
    role: "Computing student",
  },
];
