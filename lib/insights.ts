/**
 * Insights: plain-English guides. Stored here (no database needed).
 * Keep every claim within the brand's claims audit: no guarantees, no visa
 * advice, no figures without a source. Point to GOV.UK for amounts that change.
 */

export interface Article {
  slug: string;
  title: string;
  excerpt: string;
  topic: string;
  date: string; // ISO
  image: string;
  imageAlt: string;
  sections: { heading?: string; paragraphs: string[]; list?: string[] }[];
}

export const ARTICLES: Article[] = [
  {
    slug: "what-is-a-foundation-year",
    title: "What is a foundation year, and is it right for you?",
    excerpt:
      "A foundation year adds one year to the start of a degree, so you can build the skills you need first. Here’s who it suits and how it works.",
    topic: "Entry routes",
    date: "2026-12-01",
    image: "/images/photos/article-foundation.jpg",
    imageAlt: "A student sketching in a notebook at a wooden desk",
    sections: [
      {
        paragraphs: [
          "A foundation year is an extra year at the start of an honours degree. It is designed for people who don’t meet the standard entry requirements, often because they don’t have A-levels, or because they have been away from education for a while.",
          "When you finish the foundation year, you carry straight on into the first year of the degree. You don’t apply again. In total, a degree with a foundation year usually takes four years.",
        ],
      },
      {
        heading: "What you study in the foundation year",
        paragraphs: [
          "The foundation year mixes study skills with an introduction to your subject. Expect modules on academic writing, research, working with numbers and data, and the basics of the field you’ve chosen.",
        ],
        list: [
          "How to research, reference and write at university level",
          "Working with numbers, IT and data",
          "An introduction to your subject",
          "Working with others and managing your time",
        ],
      },
      {
        heading: "Who it suits",
        paragraphs: [
          "Foundation years suit school leavers whose results didn’t go to plan, adults returning to study, and anyone who wants a gentler start. Some courses also consider work and life experience, particularly for applicants aged 21 and over.",
        ],
      },
      {
        heading: "How to tell if it’s right for you",
        paragraphs: [
          "The quickest way is to talk it through. In a free consultation we look at your qualifications and experience, explain which routes are open to you, and tell you honestly if a different route would suit you better.",
        ],
      },
    ],
  },
  {
    slug: "hnd-or-degree",
    title: "HND or degree: which route should you take?",
    excerpt:
      "Both lead to good jobs and both can lead to a full honours degree. The difference is in how you get there.",
    topic: "Choosing a course",
    date: "2026-11-24",
    image: "/images/photos/article-hnd.jpg",
    imageAlt: "Building plans, a spirit level and a drill on a workbench",
    sections: [
      {
        paragraphs: [
          "A Higher National Diploma (HND) is a practical, career-focused qualification at university level. It usually takes two years. An honours degree usually takes three years, or four with a foundation year.",
        ],
      },
      {
        heading: "How they compare",
        paragraphs: ["Neither route is better. They suit different people and different plans."],
        list: [
          "An HND is shorter and more hands-on, with a strong focus on skills for work.",
          "A degree goes deeper into theory and research, and finishes with a BA, BSc or LLB.",
          "After an HND you can go into work, or top up to a full honours degree, usually with one more year.",
        ],
      },
      {
        heading: "The top-up route",
        paragraphs: [
          "Many students start with an HND and then take a one-year top-up. This gives you a full honours degree, with a natural stopping point after two years if your plans change.",
        ],
      },
      {
        heading: "Still not sure?",
        paragraphs: [
          "Tell us what you enjoy, what you want to do next and how much time you have each week. We’ll suggest the route that fits and explain why.",
        ],
      },
    ],
  },
  {
    slug: "student-finance-explained",
    title: "Student finance, explained in plain English",
    excerpt:
      "Tuition fee loans, maintenance loans and repayments: what they are, who can get them, and where to check the current amounts.",
    topic: "Money",
    date: "2026-11-17",
    image: "/images/photos/article-finance.jpg",
    imageAlt: "Hands typing on a laptop beside a wallet and a cup of tea",
    sections: [
      {
        paragraphs: [
          "Most eligible UK students don’t pay tuition fees up front. Instead, they can apply for a tuition fee loan, which is paid directly to the university or college.",
        ],
      },
      {
        heading: "The two main loans",
        paragraphs: [],
        list: [
          "Tuition fee loan: covers your course fees and is paid straight to your university or college.",
          "Maintenance loan: helps with living costs such as rent, food and travel, and is paid to you.",
        ],
      },
      {
        heading: "How repayment works",
        paragraphs: [
          "You only start repaying once you have left your course and your income is above a set threshold. Repayments are taken as a percentage of what you earn above that threshold, not as a fixed monthly bill.",
          "The exact thresholds and amounts change, so always check the current figures on GOV.UK before you make a decision.",
        ],
      },
      {
        heading: "Applying on time",
        paragraphs: [
          "Apply as soon as you have chosen your course, even before your place is confirmed. Applying early helps make sure your funding is ready when the course starts. We help students complete their application step by step.",
        ],
      },
    ],
  },
  {
    slug: "returning-to-study-as-an-adult",
    title: "Going back to study as an adult",
    excerpt:
      "There’s no upper age limit for a degree. Here’s what returning to study looks like, and how people fit it around work and family.",
    topic: "Adult learners",
    date: "2026-11-10",
    image: "/images/photos/article-adult.jpg",
    imageAlt: "A woman choosing a book from the shelves at home",
    sections: [
      {
        paragraphs: [
          "Plenty of people start university in their 30s, 40s and beyond. Many have been working, raising a family or caring for someone, and now want a qualification that opens new doors.",
        ],
      },
      {
        heading: "You may not need A-levels",
        paragraphs: [
          "Foundation years and HNDs are designed for students without the standard entry requirements. Some courses also consider work and life experience, particularly for applicants aged 21 and over.",
        ],
      },
      {
        heading: "Fitting study around your life",
        paragraphs: [
          "Most of the courses we advise on are taught on campus about two days a week, so many students keep working while they study. Some master’s degrees can be studied online, part-time.",
        ],
      },
      {
        heading: "Where to start",
        paragraphs: ["A free conversation with an adviser is a good first step. We’ll ask about:"],
        list: [
          "What you’ve studied and done before",
          "What you want to do next",
          "How much time you have each week, and which city suits you",
        ],
      },
    ],
  },
];

export function getArticle(slug: string) {
  return ARTICLES.find((a) => a.slug === slug);
}

export function readingTime(a: Article) {
  const words = a.sections
    .flatMap((s) => [s.heading ?? "", ...s.paragraphs, ...(s.list ?? [])])
    .join(" ")
    .split(/\s+/).length;
  return Math.max(2, Math.round(words / 200));
}

export function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
}
