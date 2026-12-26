"use client";

import { useEffect, useState, FormEvent } from "react";
import axios from "axios";
import type { en } from "../data/en";
import { Icon } from "../icons";

type Labels = Pick<typeof en, "invalidEmail" | "email" | "name" | "phone" | "message" | "send" | "sending" | "success" | "invalid" | "error" | "subscribe" | "subscribed" | "interest">;

export default function ContactForm({ labels, newsletter = false, productIds = [], products = [] }: {
  labels: Labels; newsletter?: boolean; productIds?: string[]; products?: string[];
}) {
  const [status, setStatus] = useState<"idle" | "invalid" | "sending" | "success" | "error">("idle");
  const [message, setMessage] = useState("");
  useEffect(() => {
    if (newsletter) return;
    const product = new URLSearchParams(window.location.search).get("product");
    const index = productIds.indexOf(product ?? "");
    if (index >= 0) setMessage(labels.interest + ": " + products[index] + "\n");
  }, [newsletter, productIds, products, labels.interest]);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if (status === "sending") return;
    if (!form.checkValidity()) {
      setStatus("invalid");
      return;
    }
    const data = new FormData(form);
    const email = data.get("user_email");
    const name = data.get("user_name");
    const phone = data.get("user_phone");
    setStatus("sending");
    try {
      await axios.post("https://4yf5huxfv0.execute-api.us-east-1.amazonaws.com/prod/send-email", {
        to: "jacobmousa@yahoo.com",
        subject: newsletter ? "Newsletter Subscribe" : `Email from Site ${name}`,
        body: newsletter ? `Please subscribe me to updates.\nEmail: ${email}` :
          `From:${name}\nPhone:${phone}\nEmail:${email}\n${message}`
      });
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") return <p role="status">{newsletter ? labels.subscribed : labels.success}</p>;
  return (
    <form className={newsletter ? "newsletter" : "contact"} onSubmit={submit} noValidate>
      {!newsletter && <>
        <label>{labels.name}<input name="user_name" autoComplete="name" required dir="auto" pattern=".*\S.*" /></label>
        <label>{labels.phone}<input name="user_phone" type="tel" autoComplete="tel" required dir="ltr" pattern=".*[0-9٠-٩].*" /></label>
      </>}
      <label className="full">{!newsletter && labels.email}
        <input name="user_email" type="email" autoComplete="email" required dir="ltr"
          placeholder={newsletter ? labels.email : undefined} aria-label={labels.email} />
      </label>
      {!newsletter && <label className="full">{labels.message}
        <textarea name="message" rows={5} dir="auto" required value={message} onChange={event => setMessage(event.target.value)} />
      </label>}
      <button className="button" disabled={status === "sending"}>
        {status === "sending" ? labels.sending : newsletter ? labels.subscribe : labels.send}
        {!newsletter && <Icon name="arrow" />}
      </button>
      {status === "invalid" && <p role="alert" className="full">{newsletter ? labels.invalidEmail : labels.invalid}</p>}
      {status === "error" && <p role="alert" className="full">{labels.error}</p>}
    </form>
  );
}
