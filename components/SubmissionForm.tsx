"use client";

import { useRef, useState, type FormEvent } from "react";
import styles from "./SubmissionForm.module.css";

export interface FieldDef {
  name: string;
  label: string;
  type: "text" | "email" | "tel" | "date" | "select" | "textarea";
  placeholder?: string;
  hint?: string;
  required?: boolean;
  options?: string[];
  rows?: number;
  autoComplete?: string;
  /** Span both columns on wide screens. */
  wide?: boolean;
}

type Ctl = HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement;

type Status = "idle" | "submitting" | "success" | "error";

interface Props {
  type: string;
  fields: FieldDef[];
  submitLabel: string;
  successTitle: string;
  successMessage: string;
  defaultValues?: Record<string, string>;
}

export default function SubmissionForm({
  type,
  fields,
  submitLabel,
  successTitle,
  successMessage,
  defaultValues = {},
}: Props) {
  const [status, setStatus] = useState<Status>("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const [invalid, setInvalid] = useState<Record<string, boolean>>({});
  const successRef = useRef<HTMLDivElement>(null);

  function checkField(el: Ctl) {
    setInvalid((prev) => ({ ...prev, [el.name]: !el.checkValidity() }));
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;

    if (!form.checkValidity()) {
      const next: Record<string, boolean> = {};
      form.querySelectorAll<HTMLInputElement>("input, select, textarea").forEach((el) => {
        next[el.name] = !el.checkValidity();
      });
      setInvalid(next);
      form.querySelector<HTMLElement>(":invalid")?.focus();
      return;
    }

    setStatus("submitting");
    setErrorMsg("");

    const data = new FormData(form);
    const name = (data.get("fullName") as string)?.trim() || (data.get("name") as string)?.trim() || "";

    const details = fields
      .filter((f) => f.name !== "fullName" && f.name !== "name")
      .map((f) => [f.name, (data.get(f.name) as string)?.trim()] as const)
      .filter(([, v]) => v)
      .map(([k, v]) => `${k}: ${v}`)
      .join(" | ");

    try {
      const res = await fetch("/api/submissions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, type, details }),
      });
      const result = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(result.error || "");
      setStatus("success");
      form.reset();
      requestAnimationFrame(() => successRef.current?.focus());
    } catch (err) {
      setStatus("error");
      const msg = err instanceof Error && err.message ? err.message : "";
      setErrorMsg(
        msg ||
          "Your details weren’t sent because the connection dropped. Check your internet and try again, or call us instead."
      );
    }
  }

  if (status === "success") {
    return (
      <div ref={successRef} tabIndex={-1} className={styles.success} role="status">
        <h2 className="h3">{successTitle}</h2>
        <p className="body">{successMessage}</p>
        <button type="button" className="btn btn-line" onClick={() => setStatus("idle")}>
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className={styles.form}>
      {fields.map((f) => {
        const id = `f-${f.name}`;
        const hintId = f.hint ? `${id}-hint` : undefined;
        const errId = `${id}-err`;
        const isInvalid = invalid[f.name];
        const common = {
          id,
          name: f.name,
          required: f.required,
          className: "control",
          defaultValue: defaultValues[f.name] ?? "",
          "aria-invalid": isInvalid || undefined,
          "aria-describedby": [hintId, isInvalid ? errId : null].filter(Boolean).join(" ") || undefined,
          onBlur: (e: { currentTarget: Ctl }) =>
            invalid[f.name] !== undefined || e.currentTarget.value ? checkField(e.currentTarget) : undefined,
          onInput: (e: { currentTarget: Ctl }) =>
            invalid[f.name] && checkField(e.currentTarget),
        };

        return (
          <div
            key={f.name}
            className={`field ${f.type === "textarea" || f.wide ? styles.wide : ""}`}
          >
            <label htmlFor={id} className="field-label">
              {f.label}
              {!f.required && <span className="optional"> (optional)</span>}
            </label>
            {f.hint && (
              <p id={hintId} className="field-hint">
                {f.hint}
              </p>
            )}
            {f.type === "select" ? (
              <select {...common} onChange={(e) => invalid[f.name] && checkField(e.currentTarget)}>
                <option value="" disabled={f.required}>
                  {f.placeholder ?? "Choose one"}
                </option>
                {f.options?.map((o) => (
                  <option key={o} value={o}>
                    {o}
                  </option>
                ))}
              </select>
            ) : f.type === "textarea" ? (
              <textarea {...common} placeholder={f.placeholder} rows={f.rows || 4} />
            ) : (
              <input {...common} type={f.type} placeholder={f.placeholder} autoComplete={f.autoComplete} />
            )}
            {isInvalid && (
              <p id={errId} className={styles.fieldError}>
                {f.type === "email"
                  ? "Enter an email address like name@example.com."
                  : f.type === "select"
                    ? `Choose an option for “${f.label.toLowerCase()}”.`
                    : `Enter your ${f.label.toLowerCase()}.`}
              </p>
            )}
          </div>
        );
      })}

      {status === "error" && (
        <p role="alert" className={`${styles.wide} ${styles.formError}`}>
          {errorMsg}
        </p>
      )}

      <div className={styles.wide}>
        <button type="submit" className="btn btn-gold" disabled={status === "submitting"}>
          {status === "submitting" ? "Sending…" : submitLabel}
        </button>
      </div>
    </form>
  );
}
