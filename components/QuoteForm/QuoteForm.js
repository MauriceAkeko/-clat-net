"use client";
import { useState } from "react";
import { FaWhatsapp } from "react-icons/fa6";
import styles from "./QuoteForm.module.css";
import SectionTitle from "@/components/SectionTitle/SectionTitle";
import { QUOTE_SECTION, FIELD_RULES, SERVICE_OPTIONS, PROPERTY_OPTIONS, FREQUENCY_OPTIONS } from "@/data/quoteForm";
import { validateQuote } from "@/lib/validate";

const INITIAL = { name: "", phone: "", service: "", property: "", frequency: "", surface: "", message: "", website: "" };
const TIMEOUT_MS = 15000;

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

// L'onglet est ouvert pendant le clic (sinon iPhone et Android le bloquent),
// puis dirigé vers WhatsApp quand la réponse du serveur arrive.
function openWhatsApp(popup, url) {
  if (popup && !popup.closed) {
    try { popup.opener = null; } catch {}
    popup.location.href = url;
  } else {
    window.location.assign(url); // repli : même onglet
  }
}

export default function QuoteForm() {
  const [values, setValues] = useState(INITIAL);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error
  const [serverError, setServerError] = useState("");

  const onChange = (e) => setValues((v) => ({ ...v, [e.target.name]: e.target.value }));

  async function onSubmit(e) {
    e.preventDefault();
    if (status === "sending") return;
    setServerError("");

    const check = validateQuote(values);
    setErrors(check.errors);
    if (!check.ok) {
      setStatus("idle");
      const first = FIELDS.find((f) => check.errors[f.name]);
      if (first) document.getElementById(`f-${first.name}`)?.focus();
      return;
    }

    setStatus("sending");
    const popup = window.open("", "_blank"); // doit être appelé avant le premier await

    try {
      const res = await fetch("/api/devis", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
        signal: typeof AbortSignal !== "undefined" && AbortSignal.timeout ? AbortSignal.timeout(TIMEOUT_MS) : undefined,
      });
      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        popup?.close();
        setErrors(data.errors || {});
        setServerError(data.errors ? "Vérifiez les champs indiqués." : data.error || "Une erreur est survenue. Réessayez.");
        setStatus("error");
        return;
      }

      if (data.url && data.url !== "#") openWhatsApp(popup, data.url);
      else popup?.close();

      setValues(INITIAL);
      setErrors({});
      setStatus("sent");
    } catch {
      popup?.close();
      setServerError("Connexion impossible. Vérifiez votre réseau et réessayez.");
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
            const errId = `${id}-err`;
            const common = {
              id,
              name: f.name,
              value: values[f.name],
              onChange,