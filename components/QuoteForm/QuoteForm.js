"use client";
import { useState } from "react";
import { FaWhatsapp } from "react-icons/fa6";
import styles from "./QuoteForm.module.css";
import SectionTitle from "@/components/SectionTitle/SectionTitle";
import { QUOTE_SECTION, FIELD_RULES, SERVICE_OPTIONS, PROPERTY_OPTIONS, FREQUENCY_OPTIONS } from "@/data/quoteForm";
import { validateQuote } from "@/lib/validate";

const INITIAL = { name: "", phone: "", service: "", property: "", frequency: "", surface: "", message: "", website: "" };

// Description des champs : ajoutez/retirez un champ ici (et dans FIELD_RULES)
const FIELDS = [
  { name: "name", type: "text", autoComplete: "name" },
  { name: "phone", type: "tel", autoComplete: "tel" },
  { name: "service", type: "select", options: SERVICE_OPTIONS },
  { name: "property", type: "select", options: PROPERTY_OPTIONS },
  { name: "frequency", type: "select", options: FREQUENCY_OPTIONS },
  { name: "surface", type: "text", inputMode: "numeric" },
  { name: "message", type: "textarea", wide: true },
];

export default function QuoteForm() {
  const [values, setValues] = useState(INITIAL);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error
  const [serverError, setServerError] = useState("");

  const onChange = (e) => setValues((v) => ({ ...v, [e.target.name]: e.target.value }));

  async function onSubmit(e) {
    e.preventDefault();
    setServerError("");
    const check = validateQuote(values);
    setErrors(check.errors);
    if (!check.ok) return;

    setStatus("sending");
    try {
      const res = await fetch("/api/devis", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(values) });
      const data = await res.json();
      if (!res.ok) { setErrors(data.errors || {}); setServerError(data.error || ""); setStatus("error"); return; }
      window.open(data.url, "_blank", "noopener,noreferrer");
      setValues(INITIAL);
      setStatus("sent");
    } catch {
      setServerError("Connexion impossible. Réessayez.");
      setStatus("error");
    }
  }

  return (
    <section id="devis" className={`section ${styles.section}`}>
      <div className={`container ${styles.wrap}`}>
        <SectionTitle title={QUOTE_SECTION.title} text={QUOTE_SECTION.text} />
        <form className={styles.form} onSubmit={onSubmit} noValidate>
          {FIELDS.map((f) => {
            const rule = FIELD_RULES[f.name];
            const id = `f-${f.name}`;
            const common = { id, name: f.name, value: values[f.name], onChange, "aria-invalid": !!errors[f.name], autoComplete: f.autoComplete, inputMode: f.inputMode };
            return (
              <div key={f.name} className={`${styles.field} ${f.wide ? styles.wide : ""}`}>
                <label htmlFor={id}>{rule.label}{rule.optional && <em> (facultatif)</em>}</label>
                {f.type === "select" ? (
                  <select {...common}>
                    <option value="">Choisir…</option>
                    {Object.entries(f.options).map(([k, label]) => <option key={k} value={k}>{label}</option>)}
                  </select>
                ) : f.type === "textarea" ? (
                  <textarea rows={4} maxLength={rule.max} {...common} />
                ) : (
                  <input type={f.type} {...common} />
                )}
                {errors[f.name] && <small role="alert">{errors[f.name]}</small>}
              </div>
            );
          })}

          {/* Champ piège anti-robots : invisible pour les humains */}
          <input className={styles.trap} name="website" value={values.website} onChange={onChange} tabIndex={-1} autoComplete="off" aria-hidden="true" />

          <div className={`${styles.wide} ${styles.footer}`}>
            <button className="btn btnPrimary" disabled={status === "sending"}>
              <FaWhatsapp /> {status === "sending" ? "Envoi…" : QUOTE_SECTION.submit}
            </button>
            {status === "sent" && <p role="status">Merci ! WhatsApp s'est ouvert avec votre demande. Envoyez le message pour finaliser.</p>}
            {serverError && <p role="alert" className={styles.err}>{serverError}</p>}
          </div>
        </form>
      </div>
    </section>
  );
}