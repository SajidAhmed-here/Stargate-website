import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import SubmissionForm, { type FieldDef } from "@/components/SubmissionForm";
import { COURSES, getCourse } from "@/lib/courses";
import { CONTACT } from "@/lib/site";
import styles from "../forms.module.css";

export const metadata: Metadata = {
  title: "Book a free consultation",
  description: "Tell us where you're starting from. An adviser will call you back within one working day.",
};

const STARTING_POINTS = [
  "Leaving school or college",
  "An adult without the usual qualifications",
  "Returning to study after time out",
  "I already have a degree",
  "I'm a parent or family member",
];

const fields: FieldDef[] = [
  { name: "fullName", label: "Full name", type: "text", required: true, autoComplete: "name" },
  { name: "phone", label: "Phone number", type: "tel", required: true, autoComplete: "tel", hint: "We'll call you on this number." },
  { name: "email", label: "Email", type: "email", required: true, autoComplete: "email" },
  {
    name: "startingPoint",
    label: "Where are you starting from?",
    type: "select",
    required: true,
    options: STARTING_POINTS,
  },
  {
    name: "course",
    label: "Course you're interested in",
    type: "select",
    options: ["Not sure yet", ...COURSES.map((c) => c.title)],
    placeholder: "Not sure yet",
    wide: true,
  },
  {
    name: "message",
    label: "Anything we should know",
    type: "textarea",
    rows: 4,
    placeholder: "For example, the best time to call, or what you'd like to do after your course.",
  },
];

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ course?: string }>;
}) {
  const { course: courseSlug } = await searchParams;
  const course = courseSlug ? getCourse(courseSlug) : undefined;

  return (
    <>
      <PageHeader
        image={{ src: "/images/photos/contact.jpg", alt: "A smiling woman checking her phone at her desk" }}
        title="Book a free consultation."
        lede="Tell us where you're starting from. An adviser will call you back within one working day to talk it through."
      />

      <section className={styles.section}>
        <div className={`wrap ${styles.layout}`}>
          <div className={styles.formCol}>
            <SubmissionForm
              type="CONTACT"
              fields={fields}
              submitLabel="Book my consultation"
              successTitle="Consultation requested."
              successMessage="Thank you. An adviser will call you within one working day. If you'd rather not wait, call us on +44 7404 766169."
              defaultValues={course ? { course: course.title } : {}}
            />
          </div>

          <aside className={styles.aside}>
            <div className={styles.block}>
              <h2 className="h4">What happens next</h2>
              <ol className={styles.next}>
                <li>We call you, at a time that suits you.</li>
                <li>We talk through your background, goals and week. About 30 minutes.</li>
                <li>You get a written shortlist and one clear next step. No pressure to apply.</li>
              </ol>
            </div>
            <div className={styles.block}>
              <h2 className="h4">Prefer to talk now?</h2>
              <p className={styles.contactLine}>
                <a href={CONTACT.phoneHref}>{CONTACT.phone}</a>
              </p>
              <p className={styles.contactLine}>
                <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
              </p>
              <p className="small">{CONTACT.hours}</p>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
