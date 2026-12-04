"use client";

import { useEffect, useId, useRef, useState } from "react";
import clsx from "clsx";
import { CircleAlert, MailCheck, Send } from "lucide-react";
import Button from "@/components/ui/Button";

const caption = "block font-mono text-label font-bold text-subtext1 uppercase";
const input =
  "mt-2 block w-full resize-y rounded-xs border bg-base px-3 py-2.5 font-body text-text placeholder:text-subtext1 focus:shadow-press-sm"; // resize-y: the textarea grows down only
const empty = { name: "", email: "", subject: "", message: "" };
const required = ["name", "email", "message"]; // in page order, to focus the first error

function validate({ name, email, message }) {
  const errors = {};
  if (!name.trim()) errors.name = "Enter your name.";
  if (!email.trim()) errors.email = "Enter your email address, so I can reply.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) errors.email = "Enter an email address like name@example.com.";
  if (!message.trim()) errors.message = "Write a message.";
  else if (message.trim().length < 10) errors.message = "Write a little more: at least 10 characters.";
  return errors;
}

/**
 * The contact form, with inline validation:
 * - a field's error appears once you leave it with something typed, or when you try to send;
 * - errors update as you type, and sending with errors moves focus to the first one;
 * - each error is tied to its field (aria-invalid + aria-describedby).
 *
 * It sends through Formspree when `formspreeId` is set. Otherwise it opens the
 * visitor's email app with the message filled in (a mailto: link).
 *
 * @param {{ email: string, formspreeId?: string }} props  email: where messages go
 */
export default function ContactForm({ email, formspreeId }) {
  const id = useId();
  const [values, setValues] = useState(empty);
  const [touched, setTouched] = useState({});
  const [tried, setTried] = useState(false); // tried to send at least once: show every error
  const [status, setStatus] = useState("editing"); // editing | sending | failed | sent | opened
  const doneHeading = useRef(null);

  const errors = validate(values);
  const shown = (name) => ((tried || touched[name]) && errors[name]) || null;

  // After sending, the form is replaced by a message: move focus to it
  useEffect(() => {
    if (status === "sent" || status === "opened") doneHeading.current?.focus();
  }, [status]);

  const field = (name) => ({
    id: `${id}-${name}`,
    name,
    value: values[name],
    onChange: (event) => setValues((current) => ({ ...current, [name]: event.target.value })),
    // Only judge a field after something was typed in it; empty fields are flagged when sending
    onBlur: () => values[name].trim() && setTouched((current) => ({ ...current, [name]: true })),
    "aria-invalid": shown(name) ? true : undefined,
    "aria-describedby": shown(name) ? `${id}-${name}-error` : undefined,
    className: clsx(input, shown(name) ? "border-danger" : "border-ink"),
  });

  const error = (name) =>
    shown(name) && (
      <p id={`${id}-${name}-error`} className="mt-1.5 flex items-start gap-1.5 text-[0.95rem] text-danger">
        <CircleAlert aria-hidden="true" size={16} className="mt-1 shrink-0" />
        {errors[name]}
      </p>
    );

  const submit = async (event) => {
    event.preventDefault();
    setTried(true);
    const form = event.currentTarget;
    const firstError = required.find((name) => errors[name]);
    if (firstError) {
      form.elements.namedItem(firstError)?.focus();
      return;
    }
    if (form.elements.namedItem("_gotcha").value) return; // the hidden field only bots fill in

    const message = {
      name: values.name.trim(),
      email: values.email.trim(),
      subject: values.subject.trim() || `Portfolio message from ${values.name.trim()}`,
      message: values.message.trim(),
    };

    if (!formspreeId) {
      const body = `${message.message}\n\n${message.name}\n${message.email}`;
      window.location.assign(`mailto:${email}?subject=${encodeURIComponent(message.subject)}&body=${encodeURIComponent(body)}`);
      setStatus("opened");
      return;
    }

    setStatus("sending");
    try {
      const response = await fetch(`https://formspree.io/f/${formspreeId}`, {
        method: "POST",
        headers: { Accept: "application/json", "Content-Type": "application/json" },
        body: JSON.stringify({ ...message, _subject: message.subject }),
      });
      setStatus(response.ok ? "sent" : "failed");
    } catch {
      setStatus("failed");
    }
  };

  const startOver = () => {
    setValues(empty);
    setTouched({});
    setTried(false);
    setStatus("editing");
  };

  if (status === "sent" || status === "opened") {
    return (
      <div className="mt-6">
        <MailCheck aria-hidden="true" size={28} className="text-link" />
        <h3 ref={doneHeading} tabIndex={-1} className="mt-3 text-h3">
          {status === "sent" ? `Thanks, ${values.name.trim()}!` : "Your email app should now be open"}
        </h3>
        <p className="mt-2 max-w-measure text-subtext1">
          {status === "sent" ? (
            <>Your message is on its way. I’ll reply to {values.email.trim()} as soon as I can.</>
          ) : (
            <>
              The message is ready to send from there. If nothing opened, email me at{" "}
              <a href={`mailto:${email}`} className="text-link underline decoration-1 hover:decoration-2">
                {email}
              </a>
              .
            </>
          )}
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          {status === "opened" && (
            <Button variant="outline" size="sm" onClick={() => setStatus("editing")}>
              Back to the form
            </Button>
          )}
          <Button variant={status === "sent" ? "outline" : "ghost"} size="sm" onClick={startOver}>
            Write a new message
          </Button>
        </div>
      </div>
    );
  }

  return (
    <form noValidate onSubmit={submit} className="mt-6 space-y-5">
      <div className="grid gap-5 md:grid-cols-2">
        <div>
          <label htmlFor={`${id}-name`} className={caption}>
            Name
          </label>
          <input type="text" autoComplete="name" required {...field("name")} />
          {error("name")}
        </div>
        <div>
          <label htmlFor={`${id}-email`} className={caption}>
            Email
          </label>
          <input type="email" autoComplete="email" spellCheck={false} required {...field("email")} />
          {error("email")}
        </div>
      </div>

      <div>
        <label htmlFor={`${id}-subject`} className={caption}>
          Subject <span className="normal-case tracking-normal">(optional)</span>
        </label>
        <input type="text" {...field("subject")} />
      </div>

      <div>
        <label htmlFor={`${id}-message`} className={caption}>
          Message
        </label>
        <textarea rows={6} required {...field("message")} />
        {error("message")}
      </div>

      {/* Honeypot: hidden from people, so only spam bots fill it in */}
      <div hidden>
        <label>
          Leave this empty <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      {status === "failed" && (
        <p role="alert" className="flex items-start gap-2 text-danger">
          <CircleAlert aria-hidden="true" size={18} className="mt-1 shrink-0" />
          <span>
            Sorry, the message couldn’t be sent. Please try again, or email me at{" "}
            <a href={`mailto:${email}`} className="underline decoration-1 hover:decoration-2">
              {email}
            </a>
            .
          </span>
        </p>
      )}

      <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
        <Button type="submit" disabled={status === "sending"}>
          <Send aria-hidden="true" size={16} />
          {status === "sending" ? "Sending…" : "Send message"}
        </Button>
        {!formspreeId && <p className="text-[0.95rem] text-subtext1">This opens your email app with the message ready.</p>}
      </div>
    </form>
  );
}
