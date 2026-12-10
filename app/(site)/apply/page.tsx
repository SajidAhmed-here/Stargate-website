import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import SubmissionForm, { type FieldDef } from "@/components/SubmissionForm";
import { COURSES, getCourse } from "@/lib/courses";
import styles from "../forms.module.css";

export const metadata: Metadata = {
  title: "Start your application",
  description: "Send us your details and your adviser will prepare your university application with you.",
};

const fields: FieldDef[] = [
  { name: "fullName", label: "Full name", type: "text", required: true, autoComplete: "name" },
  { name: "dob", label: "Date of birth", type: "date", required: true, autoComplete: "bday" },
  { name: "email", label: "Email", type: "email", required: true, autoComplete: "email" },
  { name: "phone", label: "Phone number", type: "tel", required: true, autoComplete: "tel" },
  {
    name: "course",
    label: "Course you want to apply for",
    type: "select",
    required: true,
    options: ["Not sure yet", ...COURSES.map((c) => c.title)],
    wide: true,
  },
  {
    name: "address",
    label: "Home address",
    type: "textarea",
    required: true,
    rows: 3,
    hint: "Universities use this to check your fee status.",
  },
  {
    name: "ni_number",
    label: "National Insurance number",
    type: "text",
    placeholder: "QQ 12 34 56 A",
    hint: "Only if you have one. It helps with student finance.",
  },
  {
    name: "gender",
    label: "Gender",
    type: "select",
    options: ["Female", "Male", "Another term", "Prefer not to say"],
  },
  { name: "emergency_contact", label: "Emergency contact number", type: "tel", required: true, wide: true },
];

export default async function ApplyPage({ searchParams }: { searchParams: Promise<{ course?: string }> }) {
  const { course: courseSlug } = await searchParams;
  const course = courseSlug ? getCourse(courseSlug) : undefined;
  return (
    <>
      <PageHeader
        image={{ src: "/images/photos/apply.jpg", alt: "A student with a laptop on her lap, writing notes" }}
        title="Start your application."
        lede="Send us your details and your adviser will prepare the university application with you. Nothing is submitted without your say-so."
      >
        <p className="small">
          Not sure which course yet?{" "}
          <Link href="/contact" className="text-link">
            Book a free consultation first
          </Link>
        </p>
      </PageHeader>

      <section className={styles.section}>
        <div className={`wrap ${styles.layout}`}>
          <div className={styles.formCol}>
            <SubmissionForm
              type="STUDENT_APPLICATION"
              fields={fields}
              defaultValues={course ? { course: course.title } : {}}
              submitLabel="Send my details"
              successTitle="Details received."
              successMessage="Thank you. Your adviser will call you within one working day to go through your application together."
            />
          </div>
          <aside className={styles.aside}>
            <div className={styles.block}>
              <h2 className="h4">How we use your details</h2>
              <p className="small">
                We use them only to prepare your application and contact you about it. We share them with a
                university only when you ask us to apply on your behalf.
              </p>
            </div>
            <div className={styles.block}>
              <h2 className="h4">What you&rsquo;ll need later</h2>
              <ul className={styles.plain}>
                <li>Photo ID, such as a passport or driving licence.</li>
                <li>Any qualifications you have, at any level.</li>
                <li>A short CV if the course asks for one. We&rsquo;ll help.</li>
              </ul>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
