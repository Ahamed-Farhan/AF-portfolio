import { useEffect, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import emailjs from "@emailjs/browser";
import {
  Mail,
  Github,
  Linkedin,
  FileDown,
  MapPin,
  Send,
  Check,
  ArrowUpRight,
  Loader2,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { z } from "zod";
import { Container } from "@/components/layout/container";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/reveal";
import { Magnetic } from "@/components/motion/magnetic";
import { cn } from "@/lib/utils";
import { siteConfig } from "@/config/site";

const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name").max(80, "Name is too long"),
  email: z
    .string()
    .trim()
    .min(1, "Email is required")
    .email("Enter a valid email address")
    .max(160, "Email is too long"),
  subject: z
    .string()
    .trim()
    .min(3, "Add a short subject")
    .max(120, "Subject is too long"),
  message: z
    .string()
    .trim()
    .min(20, "Tell me a little more (20 characters minimum)")
    .max(1500, "Message must be under 1500 characters"),
});

type Fields = z.infer<typeof contactSchema>;
type Errors = Partial<Record<keyof Fields, string>>;

const emptyFields: Fields = { name: "", email: "", subject: "", message: "" };

type SocialCard = {
  icon: LucideIcon;
  label: string;
  value: string;
  href?: string;
  external?: boolean;
};

const socialCards: SocialCard[] = [
  {
    icon: Mail,
    label: "Email",
    value: siteConfig.social.email.replace("mailto:", ""),
    href: siteConfig.social.email,
  },
  {
    icon: Github,
    label: "GitHub",
    value: "View my code",
    href: siteConfig.social.github,
    external: true,
  },
  {
    icon: Linkedin,
    label: "LinkedIn",
    value: "Let's connect",
    href: siteConfig.social.linkedin,
    external: true,
  },
  {
    icon: FileDown,
    label: "Resume",
    value: "Download PDF",
    href: "/resume.pdf",
  },
  { icon: MapPin, label: "Location", value: "India — open to remote" },
];

function SocialCardItem({ icon: Icon, label, value, href, external }: SocialCard) {
  const inner = (
    <>
      <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-xl border border-hairline bg-surface-gradient text-foreground transition-colors duration-300 group-hover:border-hairline-strong">
        <Icon aria-hidden="true" className="size-[1.05rem]" />
      </span>
      <span className="min-w-0">
        <span className="block text-sm font-medium text-foreground">{label}</span>
        <span className="block truncate text-xs text-muted-foreground">{value}</span>
      </span>
      {href && (
        <ArrowUpRight
          aria-hidden="true"
          className="ml-auto size-4 shrink-0 text-muted-foreground opacity-0 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100"
        />
      )}
    </>
  );

  const classes = cn(
    "group relative flex w-full items-center gap-3 overflow-hidden rounded-2xl border border-hairline bg-surface p-3.5 text-left",
    "elevation-1 transition-[transform,box-shadow,border-color] duration-400 ease-[var(--ease-premium)]",
    href &&
      "focus-ring hover:-translate-y-1 hover:border-hairline-strong hover:elevation-3 active:translate-y-0",
  );

  if (!href) {
    return <div className={classes}>{inner}</div>;
  }

  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noreferrer noopener" } : {})}
      {...(label === "Resume" ? { download: "" } : {})}
      aria-label={`${label} — ${value}`}
      className={classes}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{
          background:
            "radial-gradient(120% 100% at 0% 0%, color-mix(in oklab, var(--brand) 16%, transparent) 0%, transparent 62%)",
        }}
      />
      {inner}
    </a>
  );
}

function Field({
  id,
  label,
  error,
  children,
}: {
  id: string;
  label: string;
  error?: string | undefined;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-1.5">
      <label
        htmlFor={id}
        className="block text-xs font-medium tracking-wide text-muted-foreground"
      >
        {label}
      </label>
      {children}
      <AnimatePresence initial={false}>
        {error && (
          <motion.p
            id={`${id}-error`}
            role="alert"
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            className="text-xs text-destructive"
          >
            {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}

const controlClass = [
  "w-full rounded-xl border border-hairline bg-background/70 px-3.5 py-2.5 text-sm text-foreground",
  "placeholder:text-muted-foreground/70",
  "transition-[border-color,box-shadow,background-color] duration-300 ease-[var(--ease-swift)]",
  "hover:border-hairline-strong",
  "focus:border-transparent focus:bg-background focus:outline-none",
  "focus:ring-2 focus:ring-ring focus:ring-offset-2 focus:ring-offset-background",
  "disabled:cursor-not-allowed disabled:opacity-55",
].join(" ");

export function Contact() {
  const reduced = useReducedMotion();
  const [fields, setFields] = useState<Fields>(emptyFields);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");

  function update(key: keyof Fields, value: string) {
    setFields((f) => ({ ...f, [key]: value }));
    if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }));
  }

  useEffect(() => {
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;
    if (publicKey) {
      emailjs.init({ publicKey });
    }
  }, []);

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const parsed = contactSchema.safeParse(fields);
    if (!parsed.success) {
      const next: Errors = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0] as keyof Fields;
        if (!next[key]) next[key] = issue.message;
      }
      setErrors(next);
      return;
    }

    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

    if (!serviceId || !templateId || !publicKey) {
      setStatus("idle");
      setErrors({
        message: "Email delivery is not configured yet. Add EmailJS keys in your .env file.",
      });
      return;
    }

    setStatus("sending");
    const { name, subject, message, email } = parsed.data;

    try {
      await emailjs.send(
        serviceId,
        templateId,
        {
          from_name: name,
          from_email: email,
          subject,
          message,
        },
        { publicKey },
      );
      setErrors({});
      setStatus("sent");
    } catch (error) {
      console.error("EmailJS send failed:", error);
      setStatus("idle");
      setErrors({
        message: "Your message could not be sent right now. Please email me directly.",
      });
    }
  }

  function reset() {
    setFields(emptyFields);
    setErrors({});
    setStatus("idle");
  }

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative overflow-hidden py-20 sm:py-28"
    >

      {/* Background */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-hero" />
        <div className="hero-aurora absolute inset-x-0 top-[-10%] h-[70%]" />
        <motion.div
          className="absolute left-[6%] top-[18%] size-40 rounded-full bg-brand-gradient opacity-[0.16] blur-2xl"
          animate={reduced ? {} : { y: [0, -22, 0], x: [0, 12, 0] }}
          transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute bottom-[10%] right-[8%] size-52 rounded-full bg-brand-gradient opacity-[0.12] blur-3xl"
          animate={reduced ? {} : { y: [0, 26, 0], x: [0, -14, 0] }}
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      <Container>
        <div className="grid items-start gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-16">
          {/* Left */}
          <div>
            <Reveal>
              <p className="text-eyebrow mb-3 flex items-center gap-2.5">
                <span aria-hidden="true" className="h-px w-6 bg-hairline-strong" />
                Contact
              </p>
              <h2 id="contact-heading" className="text-headline">
                Let&rsquo;s Build Something Great Together
              </h2>

              <p className="text-body-lg mt-4 max-w-xl">
                Whether it&rsquo;s software engineering, AI, full-stack development, or
                exciting opportunities, I&rsquo;d love to hear from you.
              </p>
            </Reveal>

            <Reveal delay={0.08} className="mt-6">
              <span className="inline-flex items-center gap-2 rounded-full border border-hairline bg-surface px-3.5 py-1.5 text-xs font-medium text-foreground elevation-1">
                <span className="relative flex size-2">
                  {!reduced && (
                    <span className="absolute inline-flex size-full animate-ping rounded-full bg-chart-3 opacity-70" />
                  )}
                  <span className="relative inline-flex size-2 rounded-full bg-chart-3" />
                </span>
                Available for opportunities &amp; collaborations
              </span>
            </Reveal>

            <RevealGroup className="mt-8 grid gap-3 sm:grid-cols-2" stagger={0.07}>
              {socialCards.map((card) => (
                <RevealItem key={card.label}>
                  <SocialCardItem {...card} />
                </RevealItem>
              ))}
            </RevealGroup>
          </div>

          {/* Right — form */}
          <Reveal delay={0.06}>
            <div className="glass-panel relative overflow-hidden p-5 sm:p-7">
              <AnimatePresence mode="wait" initial={false}>
                {status === "sent" ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    className="flex min-h-[26rem] flex-col items-center justify-center gap-4 text-center"
                  >
                    <motion.span
                      initial={{ scale: 0.6, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ type: "spring", stiffness: 220, damping: 16 }}
                      className="inline-flex size-16 items-center justify-center rounded-full border border-hairline bg-surface elevation-2"
                    >
                      <Check aria-hidden="true" className="size-7 text-chart-3" />
                    </motion.span>
                    <div>
                      <h3 className="text-title">Message sent successfully</h3>
                      <p className="text-body-lg mt-2 text-sm">
                        Thanks for reaching out. I&apos;ll get back to you as soon as possible.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={reset}
                      className="focus-ring press-soft mt-1 rounded-full border border-hairline bg-surface px-4 py-2 text-sm font-medium text-foreground transition-colors hover:border-hairline-strong"
                    >
                      Send another message
                    </button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    noValidate
                    onSubmit={onSubmit}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="space-y-4"
                  >
                    <div className="grid gap-4 sm:grid-cols-2">
                      <Field id="name" label="Name" error={errors.name}>
                        <input
                          id="name"
                          name="name"
                          autoComplete="name"
                          maxLength={80}
                          placeholder="Your name"
                          value={fields.name}
                          onChange={(e) => update("name", e.target.value)}
                          aria-invalid={!!errors.name}
                          aria-describedby={errors.name ? "name-error" : undefined}
                          className={controlClass}
                        />
                      </Field>
                      <Field id="email" label="Email" error={errors.email}>
                        <input
                          id="email"
                          name="email"
                          type="email"
                          autoComplete="email"
                          maxLength={160}
                          placeholder="you@company.com"
                          value={fields.email}
                          onChange={(e) => update("email", e.target.value)}
                          aria-invalid={!!errors.email}
                          aria-describedby={errors.email ? "email-error" : undefined}
                          className={controlClass}
                        />
                      </Field>
                    </div>

                    <Field id="subject" label="Subject" error={errors.subject}>
                      <input
                        id="subject"
                        name="subject"
                        maxLength={120}
                        placeholder="Opportunity, collaboration, or a question"
                        value={fields.subject}
                        onChange={(e) => update("subject", e.target.value)}
                        aria-invalid={!!errors.subject}
                        aria-describedby={errors.subject ? "subject-error" : undefined}
                        className={controlClass}
                      />
                    </Field>

                    <Field id="message" label="Message" error={errors.message}>
                      <textarea
                        id="message"
                        name="message"
                        rows={6}
                        maxLength={1500}
                        placeholder="Tell me a bit about what you're working on…"
                        value={fields.message}
                        onChange={(e) => update("message", e.target.value)}
                        aria-invalid={!!errors.message}
                        aria-describedby={errors.message ? "message-error" : undefined}
                        className={cn(controlClass, "resize-y min-h-32")}
                      />
                    </Field>

                    <div className="flex flex-col-reverse items-stretch gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
                      <p className="text-xs text-muted-foreground">
                        {fields.message.trim().length}/1500 characters
                      </p>
                      <Magnetic strength={0.18} className="w-full sm:w-auto">
                        <button
                          type="submit"
                          disabled={status === "sending"}
                          className={cn(
                            "focus-ring group inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl px-5 text-sm font-medium sm:w-auto",
                            "bg-primary text-primary-foreground elevation-2",
                            "transition-[transform,box-shadow,opacity] duration-300 ease-[var(--ease-premium)]",
                            "hover:elevation-3 active:scale-[0.98]",
                            "disabled:pointer-events-none disabled:opacity-60",
                          )}
                        >
                          {status === "sending" ? (
                            <>
                              <Loader2 aria-hidden="true" className="size-4 animate-spin" />
                              Sending…
                            </>
                          ) : (
                            <>
                              Send message
                              <Send
                                aria-hidden="true"
                                className="size-4 transition-transform duration-300 ease-[var(--ease-premium)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                              />
                            </>
                          )}
                        </button>
                      </Magnetic>
                    </div>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
