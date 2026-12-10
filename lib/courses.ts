import { COURSE_DATA } from "./courses.data";

/*
 * Courses are described by level, subject area and where they are taught.
 * Institutions are never named on the site: students choose a course and a
 * city, and we match them to the right provider in conversation.
 */

export type Level = "foundation-year" | "direct" | "foundation-degree" | "hnd" | "top-up" | "masters" | "other";
export type Area =
  | "business"
  | "health"
  | "psychology"
  | "law"
  | "tech"
  | "marketing"
  | "creative"
  | "hospitality"
  | "construction";

export interface Course {
  slug: string;
  title: string;
  award: string | null;
  name: string;
  level: Level;
  area: Area;
  image: string;
  imageAlt: string;
  cities: string[];
  online: boolean;
  duration: string | null;
  mode: string;
  summary: string;
  overview: string[];
  modules: { label: string; items: string[] }[];
  entry: string[];
  careers: { area: string; roles: string }[];
}

export const LEVELS: Record<Level, { name: string; short: string; plural: string }> = {
  "foundation-year": { name: "Degree with foundation year", short: "Foundation year", plural: "Degrees with a foundation year" },
  direct: { name: "Honours degree", short: "Degree", plural: "Honours degrees" },
  "foundation-degree": { name: "Foundation degree", short: "Foundation degree", plural: "Foundation degrees" },
  hnd: { name: "Higher National Diploma", short: "HND", plural: "HNDs" },
  "top-up": { name: "Top-up degree", short: "Top-up", plural: "Top-up degrees" },
  masters: { name: "Master’s degree", short: "Master’s", plural: "Master’s degrees" },
  other: { name: "New course", short: "New", plural: "New courses" },
};

export const LEVEL_ORDER: Level[] = ["foundation-year", "hnd", "foundation-degree", "top-up", "direct", "masters", "other"];

export const AREAS: Record<Area, { name: string; image: string; alt: string }> = {
  business: { name: "Business and finance", image: "/images/courses/business_0.jpg", alt: "A team meeting around a table" },
  health: { name: "Health and social care", image: "/images/courses/care_6.jpg", alt: "A carer comforting an older woman" },
  psychology: { name: "Psychology and counselling", image: "/images/courses/psychology_1.jpg", alt: "A woman looking out of a window" },
  law: { name: "Law and criminology", image: "/images/courses/law_2.jpg", alt: "Stone columns of a courthouse" },
  tech: { name: "Computing and technology", image: "/images/courses/computing_2.jpg", alt: "A woman working at two computer screens" },
  marketing: { name: "Marketing and digital", image: "/images/courses/marketing_1.jpg", alt: "A phone showing a social media feed" },
  creative: { name: "Fashion and design", image: "/images/courses/fashion_2.jpg", alt: "A vintage sewing machine" },
  hospitality: { name: "Tourism, hospitality and events", image: "/images/courses/tourism_2.jpg", alt: "A busy airport concourse" },
  construction: { name: "Construction and projects", image: "/images/courses/construction_1.jpg", alt: "Cranes over a building site" },
};

export const AREA_ORDER: Area[] = [
  "business",
  "health",
  "psychology",
  "tech",
  "law",
  "marketing",
  "creative",
  "hospitality",
  "construction",
];

/** Where courses are taught, with real coordinates for the campus map. */
export const CITIES: { name: string; lat: number; lon: number }[] = [
  { name: "London", lat: 51.507, lon: -0.128 },
  { name: "Birmingham", lat: 52.486, lon: -1.89 },
  { name: "Bristol", lat: 51.455, lon: -2.588 },
  { name: "Derby", lat: 52.922, lon: -1.476 },
  { name: "Leeds", lat: 53.801, lon: -1.549 },
  { name: "Luton", lat: 51.879, lon: -0.418 },
  { name: "Manchester", lat: 53.481, lon: -2.242 },
  { name: "Newcastle", lat: 54.978, lon: -1.618 },
  { name: "Nottingham", lat: 52.954, lon: -1.158 },
  { name: "Sunderland", lat: 54.906, lon: -1.381 },
];

export const COURSES: Course[] = COURSE_DATA;

export function getCourse(slug: string) {
  return COURSES.find((c) => c.slug === slug);
}

export function coursesInArea(area: Area) {
  return COURSES.filter((c) => c.area === area);
}

export function coursesInCity(city: string) {
  return COURSES.filter((c) => c.cities.includes(city));
}

export function onlineCourses() {
  return COURSES.filter((c) => c.online);
}

/** "London, Leeds and 3 more" — short enough for a card. */
export function placesLabel(c: Pick<Course, "cities" | "online">, max = 2) {
  const places = [...c.cities, ...(c.online ? ["Online"] : [])];
  if (places.length <= max + 1) return places.join(", ");
  return `${places.slice(0, max).join(", ")} and ${places.length - max} more`;
}

/** Related courses: same area first, then same level. */
export function relatedTo(course: Course, n = 3) {
  const others = COURSES.filter((c) => c.slug !== course.slug);
  const sameArea = others.filter((c) => c.area === course.area);
  const sameLevel = others.filter((c) => c.level === course.level && c.area !== course.area);
  return [...sameArea, ...sameLevel].slice(0, n);
}
