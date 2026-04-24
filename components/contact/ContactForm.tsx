"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState, type FormEvent } from "react";
import { Check, Send, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils/cn";

const sessionTypes = [
  "Headshots",
  "Graduation",
  "Events",
  "Editorial",
  "Not sure yet",
];

type Errors = Partial<Record<"name" | "email" | "session" | "message", string>>;

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "submitting" | "success">(
    "idle"
  );
  const [errors, setErrors] = useState<Errors>({});
  const [form, setForm] = useState({
    name: "",
    email: "",
    session: "",
    date: "",
    message: "",
  });

  const validate = (): Errors => {
    const e: Errors = {};
    if (!form.name.trim()) e.name = "Please share your name.";
    if (!form.email.trim()) e.email = "An email helps me reply.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      e.email = "That email doesn't look quite right.";
    if (!form.session) e.session = "Pick a session type.";
    if (!form.message.trim() || form.message.trim().length < 10)
      e.message = "Tell me a little more (10+ characters).";
    return e;
  };

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const errs = validate();
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;
    setStatus("submitting");
    console.log("[contact form submission]", form);
    await new Promise((r) => setTimeout(r, 900));
    setStatus("success");
  };

  const field =
    "w-full bg-transparent border-b border-border-strong py-3.5 text-ink placeholder:text-muted-2 focus:outline-none focus:border-ink transition-colors duration-300";

  const label =
    "eyebrow text-muted-2 mb-1 transition-colors peer-focus:text-ink";

  return (
    <div className="relative">
      <AnimatePresence mode="wait">
        {status === "success" ? (
          <motion.div
            key="success"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-start gap-6 p-10 bg-cream-deep rounded-sm border border-border"
          >
            <motion.span
              initial={{ scale: 0.6, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{
                delay: 0.15,
                type: "spring",
                stiffness: 320,
                damping: 18,
              }}
              className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-ink text-cream"
            >
              <Check size={22} />
            </motion.span>
            <div>
              <h3 className="font-display text-3xl md:text-4xl">
                Message received.
              </h3>
              <p className="mt-3 text-muted leading-relaxed max-w-md">
                Thank you, {form.name.split(" ")[0] || "friend"}. I&apos;ll be
                in touch within a day or two — usually sooner. In the meantime,
                keep an eye on your inbox.
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                setForm({
                  name: "",
                  email: "",
                  session: "",
                  date: "",
                  message: "",
                });
                setStatus("idle");
              }}
              className="text-sm tracking-[0.14em] uppercase font-medium underline underline-offset-4 decoration-ink/30 hover:decoration-ink"
            >
              Send another
            </button>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            onSubmit={onSubmit}
            noValidate
            className="flex flex-col gap-8"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <Field label="Your name" htmlFor="name" error={errors.name} labelClass={label}>
                <input
                  id="name"
                  type="text"
                  autoComplete="name"
                  placeholder="Jane Doe"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className={cn(field, "peer")}
                />
              </Field>
              <Field label="Email" htmlFor="email" error={errors.email} labelClass={label}>
                <input
                  id="email"
                  type="email"
                  autoComplete="email"
                  placeholder="you@domain.com"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className={cn(field, "peer")}
                />
              </Field>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <Field
                label="Session type"
                htmlFor="session"
                error={errors.session}
                labelClass={label}
              >
                <select
                  id="session"
                  value={form.session}
                  onChange={(e) => setForm({ ...form, session: e.target.value })}
                  className={cn(field, "peer appearance-none cursor-pointer")}
                >
                  <option value="">Choose one…</option>
                  {sessionTypes.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </Field>
              <Field label="Preferred date" htmlFor="date" labelClass={label}>
                <input
                  id="date"
                  type="date"
                  value={form.date}
                  onChange={(e) => setForm({ ...form, date: e.target.value })}
                  className={cn(field, "peer")}
                />
              </Field>
            </div>

            <Field
              label="Tell me about the session"
              htmlFor="message"
              error={errors.message}
              labelClass={label}
            >
              <textarea
                id="message"
                rows={5}
                placeholder="A few words on the story, the mood, the people involved…"
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className={cn(field, "peer resize-none")}
              />
            </Field>

            <div className="flex items-center justify-between pt-4 border-t border-border">
              <p className="text-xs text-muted max-w-xs">
                By sending this, you agree I&apos;ll use your info only to
                respond to your enquiry.
              </p>
              <button
                type="submit"
                disabled={status === "submitting"}
                className="group relative inline-flex items-center gap-2 rounded-full bg-ink text-cream px-7 py-3.5 text-sm tracking-[0.12em] uppercase font-medium hover:bg-accent-deep transition-colors disabled:opacity-70"
              >
                <span>
                  {status === "submitting" ? "Sending" : "Send message"}
                </span>
                {status === "submitting" ? (
                  <Loader2 size={15} className="animate-spin" />
                ) : (
                  <Send
                    size={14}
                    className="transition-transform duration-500 group-hover:translate-x-0.5"
                  />
                )}
              </button>
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}

function Field({
  label,
  htmlFor,
  error,
  labelClass,
  children,
}: {
  label: string;
  htmlFor: string;
  error?: string;
  labelClass: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col">
      <label htmlFor={htmlFor} className={labelClass}>
        {label}
      </label>
      {children}
      <AnimatePresence>
        {error && (
          <motion.p
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="mt-2 text-xs text-accent-deep"
          >
            {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}
