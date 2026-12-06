import { createFileRoute } from "@tanstack/react-router";
import { useRef, useState } from "react";
import { ArrowRight, ChevronDown, ChevronUp, Mail, MessageCircle, Phone, Ticket, User } from "lucide-react";
import { toast } from "sonner";
import emailjs from "@emailjs/browser";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { Button as StatefulButton } from "@/components/ui/stateful-button";
import SpotlightCard from "@/components/ui/spotlight-card";
import { useAuth } from "@/lib/auth-context";
import { api } from "@/lib/api";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Support | Bookfleet" },
      {
        name: "description",
        content:
          "Reach Bookfleet support for delivery queries, business enquiries and delivery partner help. Email us at contact@bookfleet.in",
      },
      { property: "og:title", content: "Support | Bookfleet" },
      {
        property: "og:description",
        content: "Support for customers, businesses and delivery partners.",
      },
    ],
  }),
  component: ContactPage,
});

const EMAILJS_SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID ?? "";
const EMAILJS_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID ?? "";
const EMAILJS_AUTOREPLY_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_AUTOREPLY_TEMPLATE_ID ?? "";
const EMAILJS_PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY ?? "";

const TICKET_CATEGORIES = [
  { value: "booking",   label: "Booking Issue" },
  { value: "payment",   label: "Payment Issue" },
  { value: "driver",    label: "Driver Complaint" },
  { value: "technical", label: "Technical Problem" },
  { value: "other",     label: "Other" },
] as const;

function SupportTicketSection() {
  const { user, openAuth } = useAuth();
  const [expanded, setExpanded] = useState(false);
  const [subject, setSubject] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState<string>("other");
  const [bookingId, setBookingId] = useState("");
  const [loading, setLoading] = useState(false);

  const submitTicket = async () => {
    if (!user) { openAuth(); return; }
    if (!subject.trim() || !description.trim()) {
      toast.error("Please fill in subject and description.");
      return;
    }
    setLoading(true);
    try {
      await api.post("/support/tickets", {
        subject: subject.trim(),
        description: description.trim(),
        category,
        ...(bookingId.trim() ? { booking_id: bookingId.trim() } : {}),
      });
      toast.success("Ticket submitted", { description: "We'll get back to you as soon as possible." });
      setSubject(""); setDescription(""); setBookingId(""); setCategory("other");
      setExpanded(false);
    } catch (e: any) {
      toast.error(e?.message ?? "Failed to submit ticket. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mt-8 rounded-2xl border border-border bg-muted/40 p-6">
      <button
        onClick={() => setExpanded((v) => !v)}
        className="flex w-full items-center justify-between"
      >
        <div className="flex items-center gap-3">
          <Ticket className="size-5 text-brand" />
          <div className="text-left">
            <p className="font-bold">Raise a Support Ticket</p>
            <p className="text-xs text-muted-foreground">For booking, payment, or driver issues</p>
          </div>
        </div>
        {expanded ? <ChevronUp className="size-4 text-muted-foreground" /> : <ChevronDown className="size-4 text-muted-foreground" />}
      </button>

      {expanded && (
        <div className="mt-5 space-y-3 border-t border-border pt-5">
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full rounded-xl border border-input bg-background px-3 py-2.5 text-sm outline-none focus:border-brand"
          >
            {TICKET_CATEGORIES.map((c) => (
              <option key={c.value} value={c.value}>{c.label}</option>
            ))}
          </select>
          <input
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            placeholder="Subject"
            className="w-full rounded-xl border border-input bg-background px-3 py-2.5 text-sm outline-none focus:border-brand"
          />
          <input
            value={bookingId}
            onChange={(e) => setBookingId(e.target.value)}
            placeholder="Booking ID (optional)"
            className="w-full rounded-xl border border-input bg-background px-3 py-2.5 text-sm outline-none focus:border-brand"
          />
          <textarea
            rows={4}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Describe your issue in detail…"
            className="w-full resize-none rounded-xl border border-input bg-background px-3 py-2.5 text-sm outline-none focus:border-brand"
          />
          <button
            onClick={submitTicket}
            disabled={loading}
            className="w-full rounded-xl bg-brand py-2.5 text-sm font-bold text-white transition-opacity hover:opacity-90 disabled:opacity-50"
          >
            {loading ? "Submitting…" : user ? "Submit Ticket" : "Sign in to Submit"}
          </button>
        </div>
      )}
    </div>
  );
}

function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const formRef = useRef<HTMLFormElement>(null);

  const submitForm = async (): Promise<void> => {
    const templateParams = { from_name: name, from_email: email, message };
    await emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, templateParams, EMAILJS_PUBLIC_KEY);
    await emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_AUTOREPLY_TEMPLATE_ID, templateParams, EMAILJS_PUBLIC_KEY);
    setName(""); setEmail(""); setMessage("");
    toast.success("Message sent", { description: "We'll reply to your query as soon as possible." });
  };

  return (
    <div className="min-h-screen">
      <SiteHeader overlay />
      <main>
        {/* ── Hero ── */}
        <section className="relative overflow-hidden rounded-b-3xl text-ink-foreground">
          <img
            src="/assets/contact-hero-bg.png"
            alt=""
            aria-hidden
            className="absolute inset-0 size-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-black/20" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
          <div className="container-page relative pb-24 pt-44">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand">Support</p>
            <h1 className="mt-3 text-4xl font-extrabold leading-tight md:text-5xl">
              How can we help?
            </h1>
            <p className="mt-4 max-w-sm text-lg opacity-70">
              Our support team is here to help you with any queries about deliveries, payments,
              or your account.
            </p>
          </div>
        </section>

        {/* ── Get in touch + Form ── */}
        <section className="container-page grid gap-12 py-16 lg:grid-cols-[1fr_520px]">
          {/* Left — contact info */}
          <div>
            <h2 className="text-2xl font-extrabold">Get in touch</h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Whether it's a delivery query, a business enquiry, or delivery partner support —
              we're here to help.
            </p>

            <ul className="mt-8 space-y-6">
              {[
                {
                  icon: Mail,
                  label: "Email",
                  value: "contact@bookfleet.in",
                  link: "Send us an email",
                  href: "mailto:contact@bookfleet.in",
                },
                {
                  icon: Phone,
                  label: "Phone",
                  value: "Available on request",
                  link: "Contact us for phone support",
                  href: "mailto:contact@bookfleet.in",
                },
                {
                  icon: MessageCircle,
                  label: "Website",
                  value: "bookfleet.in",
                  link: "bookfleet.in",
                  href: "https://bookfleet.in",
                },
              ].map(({ icon: Icon, label, value, link, href }) => (
                <li key={label} className="flex items-start gap-4">
                  <div className="grid size-11 shrink-0 place-items-center rounded-full bg-brand/10 ring-1 ring-brand/20">
                    <Icon className="size-5 text-brand" />
                  </div>
                  <div>
                    <p className="font-bold">{label}</p>
                    <p className="mt-0.5 text-sm text-muted-foreground">{value}</p>
                    <a
                      href={href}
                      target={href.startsWith("http") ? "_blank" : undefined}
                      rel="noopener noreferrer"
                      className="mt-1 inline-block text-sm font-semibold text-brand hover:underline"
                    >
                      {link}
                    </a>
                  </div>
                </li>
              ))}
            </ul>

            <SupportTicketSection />

            <div className="mt-8 rounded-2xl border border-border bg-muted/40 p-6">
              <h3 className="font-bold">Quick links</h3>
              <ul className="mt-4 space-y-2 text-sm">
                {[
                  { label: "Track your order", href: "/track" },
                  { label: "Become a delivery partner", href: "/partner" },
                  { label: "Business partnership", href: "/business" },
                ].map((l) => (
                  <li key={l.label}>
                    <a
                      href={l.href}
                      className="flex items-center justify-between rounded-lg px-3 py-2 transition-colors hover:bg-muted"
                    >
                      <span className="font-medium">{l.label}</span>
                      <ArrowRight className="size-3.5 text-brand" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right — form */}
          <SpotlightCard theme="light" className="h-fit" style={{ padding: 0, borderRadius: '1rem' }}>
          <form
            ref={formRef}
            onSubmit={(e) => e.preventDefault()}
            className="p-7"
          >
            <h2 className="text-xl font-extrabold">Send a message</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              We'll get back to you as soon as possible.
            </p>

            <div className="mt-6 space-y-3">
              <div className="flex items-center gap-3 rounded-xl border border-input px-4 py-3 transition-colors focus-within:border-ring">
                <User className="size-4 shrink-0 text-muted-foreground" />
                <input
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  className="w-full bg-transparent text-sm outline-none placeholder:text-muted-foreground"
                />
              </div>

              <div className="flex items-center gap-3 rounded-xl border border-input px-4 py-3 transition-colors focus-within:border-ring">
                <Mail className="size-4 shrink-0 text-muted-foreground" />
                <input
                  required
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email address"
                  className="w-full bg-transparent text-sm outline-none placeholder:text-muted-foreground"
                />
              </div>

              <div className="flex gap-3 rounded-xl border border-input px-4 py-3 transition-colors focus-within:border-ring">
                <MessageCircle className="mt-0.5 size-4 shrink-0 text-muted-foreground" />
                <textarea
                  required
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="How can we help you?"
                  className="w-full resize-none bg-transparent text-sm outline-none placeholder:text-muted-foreground"
                />
              </div>
            </div>

            <StatefulButton
              type="button"
              className="mt-5 w-full rounded-xl py-3.5 text-sm font-bold"
              onClick={() => {
                if (!formRef.current?.reportValidity()) return;
                return submitForm();
              }}
            >
              Send message
            </StatefulButton>
          </form>
          </SpotlightCard>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
