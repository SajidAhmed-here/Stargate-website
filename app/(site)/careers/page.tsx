import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import SubmissionForm, { type FieldDef } from "@/components/SubmissionForm";
import styles from "../forms.module.css";

export const metadata: Metadata = {
  title: "Work with us",
  description: "Join the Stargate team and help people find their way into higher education.",
};

const fields: FieldDef[] = [
  { name: "fullName", label: "Full name", type: "text", required: true, autoComplete: "name" },
  { name: "email", label: "Email", type: "email", required: true, autoComplete: "email" },
  { name: "phone", label: "Phone number", type: "tel", required: true, autoComplete: "tel" },
  {
    name: "position",
    label: "Role you're interested in",
    type: "select",
    required: true,
    options: ["Student adviser", "Admissions coordinator", "Partnerships", "Marketing", "Something else"],
  },
  {
    name: "experience",
    label: "Relevant experience",
    type: "textarea",
    required: true,
    rows: 4,
    placeholder: "Education, recruitment, customer service or anything else you think is relevant.",
  },
  { name: "message", label: "Why Stargate?", type: "textarea", rows: 3 },
];

export default function CareersPage() {
  return (
    <>
      <PageHeader
        image={{ src: "/images/photos/careers.jpg", alt: "Colleagues talking around a meeting table" }}
        title="Work with us."
        lede="We're looking for patient, honest people who like explaining complicated things simply. Tell us about yourself."
      />
      <section className={styles.section}>
        <div className={`wrap ${styles.layout}`}>
          <div className={styles.formCol}>
            <SubmissionForm
              type="JOB_APPLICATION"
              fields={fields}
              submitLabel="Send my details"
              successTitle="Thanks for getting in touch."
              successMessage="We read every message. If there's a role that fits, we'll contact you to arrange a conversation."
            />
          </div>
          <aside className={styles.aside}>
            <div className={styles.block}>
              <h2 className="h4">What we value</h2>
              <ul className={styles.plain}>
                <li>Honesty, even when the answer is &ldquo;this course isn&rsquo;t right for you&rdquo;.</li>
                <li>Clarity: every next step written down.</li>
                <li>Care, from the first call to the first day.</li>
              </ul>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
