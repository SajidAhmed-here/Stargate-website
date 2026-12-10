import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import SubmissionForm, { type FieldDef } from "@/components/SubmissionForm";
import content from "../content.module.css";
import forms from "../forms.module.css";

export const metadata: Metadata = {
  title: "Partner with us",
  description:
    "Refer students to Stargate. We give them honest advice and handle the application; you earn an agreed commission when they enrol.",
};

const fields: FieldDef[] = [
  { name: "fullName", label: "Full name", type: "text", required: true, autoComplete: "name" },
  { name: "email", label: "Email", type: "email", required: true, autoComplete: "email" },
  { name: "phone", label: "Phone number", type: "tel", required: true, autoComplete: "tel" },
  { name: "company", label: "Company or organisation", type: "text", autoComplete: "organization" },
  { name: "country", label: "Where you are based", type: "text", required: true, placeholder: "City and country" },
  {
    name: "experience",
    label: "Recruitment experience",
    type: "select",
    required: true,
    options: ["None yet", "Less than 1 year", "1 to 3 years", "3 to 5 years", "More than 5 years"],
  },
  {
    name: "message",
    label: "Tell us about the people you work with",
    type: "textarea",
    rows: 4,
    placeholder: "For example, community groups, employers, colleges or your own network.",
  },
];

const STEPS = [
  { t: "Register", d: "Send the form below. We call you to agree terms, including your commission, in writing." },
  { t: "Refer", d: "Introduce people who are thinking about university. You don't need to know the system." },
  { t: "We advise and apply", d: "We give each person honest advice and handle their application with them." },
  { t: "You are paid", d: "When a student you referred enrols, we pay the commission we agreed." },
];

const ASK = [
  "Never promise anyone a place. Universities decide.",
  "Never give visa or immigration advice.",
  "Tell people plainly that you are paid for referrals.",
  "Send people to us, not to a course they haven't discussed with us.",
];

export default function BecomePartnerPage() {
  return (
    <>
      <PageHeader
        image={{ src: "/images/photos/partners.jpg", alt: "Two people shaking hands across a desk" }}
        title="Refer students. We take care of the rest."
        lede="For recruiters, community organisations and anyone who meets people thinking about university. You introduce them; we advise them honestly and handle the application."
      >
        <a href="#partner-form" className="btn btn-gold">
          Register as a partner
        </a>
      </PageHeader>

      <section className={content.section} aria-labelledby="partner-steps">
        <div className="wrap">
          <h2 id="partner-steps" className={`h2 ${content.blockTitle}`}>
            How it works.
          </h2>
          <ol className={content.grid4} data-reveal-group>
            {STEPS.map((s, i) => (
              <li key={s.t} className={content.ruled}>
                <p className="label">Step {i + 1}</p>
                <h3 className="h3">{s.t}</h3>
                <p className="small">{s.d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="surface-white band-tight" aria-labelledby="partner-ask">
        <div className={`wrap ${content.twoCol}`}>
          <h2 id="partner-ask" className="h2">
            What we ask of every partner.
          </h2>
          <div className={content.stack}>
            <p className="lede">
              Our name rests on honest advice, so yours does too when you work with us.
            </p>
            <ul className={forms.plain}>
              {ASK.map((a) => (
                <li key={a}>{a}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section id="partner-form" className={`band ${forms.section}`} aria-labelledby="partner-form-title">
        <div className={`wrap ${forms.layout}`}>
          <div className={forms.formCol}>
            <h2 id="partner-form-title" className="h3" style={{ marginBottom: 28 }}>
              Register as a partner
            </h2>
            <SubmissionForm
              type="AGENT_ENQUIRY"
              fields={fields}
              submitLabel="Register as a partner"
              successTitle="Registration received."
              successMessage="Thank you. Our partnerships team will call you within two working days to talk through terms."
            />
          </div>
          <aside className={forms.aside}>
            <div className={forms.block}>
              <h2 className="h4">Commission</h2>
              <p className="small">
                Agreed with you in writing before you refer anyone, and paid when a student you referred enrols.
              </p>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
