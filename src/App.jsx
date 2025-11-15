
import React, { useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { CheckCircle2, Clock, DollarSign, Mail, Phone, Rocket, Shield, Star, Upload } from "lucide-react";

/**
 * Ready‑to‑deploy React single‑file site for a freelance dev.
 *
 * ✅ Zero‑backend option: Deploy on Netlify and enable form capture.
 *    - Keep <form> with data-netlify="true"
 *    - Add a site build (this single file) and Netlify will collect submissions.
 *    - Submissions appear in Netlify Dashboard → Forms, and you can add email notifications.
 *
 * 🔁 Alternate: set WEBHOOK_URL below to post JSON to your API / Zapier / Make / Slack, etc.
 *    - e.g. const WEBHOOK_URL = "https://hooks.zapier.com/...";
 *
 * 🎨 Styling: Tailwind + simple UI components; animations via Framer Motion; icons via lucide-react.
 */

// ======= OPTIONAL: Webhook target (leave as "" to use Netlify Forms) =======
const WEBHOOK_URL = ""; // e.g. "https://hooks.zapier.com/..." or "/api/submit" if you add a backend

// ======= Brand & Meta =======
const BRAND = {
  name: "Alok Gupta — Full‑Stack Engineer",
  tagline: "I design, build, and launch production software fast.",
  cta: "Get a project quote",
  email: "hello@yourdomain.dev",
  phone: "+91 90000 00000",
  heroPoints: [
    { icon: <Rocket className="w-5 h-5" />, text: "MVPs in weeks, not months" },
    { icon: <Shield className="w-5 h-5" />, text: "Clean, secure, tested code" },
    { icon: <Star className="w-5 h-5" />, text: "100% satisfaction guarantee" },
  ],
};

// ======= Utilities =======
function formatINR(n) { try { return new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(Number(n || 0)); } catch { return `₹${n}`; } }

// ======= Main App =======
export default function FreelancerSite() {
  const [busy, setBusy] = useState(false);
  const [ok, setOk] = useState(false);
  const [err, setErr] = useState("");
  const [budgetPreview, setBudgetPreview] = useState("");
  const formRef = useRef(null);

  const today = useMemo(() => new Date().toISOString().slice(0, 10), []);

  async function submit(e) {
    e.preventDefault();
    setBusy(true); setErr("");
    const form = formRef.current;
    const data = new FormData(form);

    // Honeypot for bots
    if (data.get("bot-field")) { setBusy(false); return; }

    const payload = {
      name: data.get("name"),
      email: data.get("email"),
      phone: data.get("phone"),
      requirements: data.get("requirements"),
      deadline: data.get("deadline"),
      budget: data.get("budget"),
      attachments: (form?.attachments?.files?.length || 0) > 0 ? Array.from(form.attachments.files).map(f => ({ name: f.name, size: f.size, type: f.type })) : [],
      timestamp: new Date().toISOString(),
      source: window.location.href,
    };

    try {
      if (WEBHOOK_URL) {
        // JSON POST to your webhook/API
        const r = await fetch(WEBHOOK_URL, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
        if (!r.ok) throw new Error(`Webhook error ${r.status}`);
        setOk(true); form.reset();
      } else {
        // Netlify Forms fallback: submit as urlencoded form POST
        const encoded = new URLSearchParams();
        for (const [k, v] of Object.entries(payload)) {
          if (Array.isArray(v)) encoded.append(k, JSON.stringify(v));
          else encoded.append(k, v ?? "");
        }
        encoded.append("form-name", "project-quote");

        const r = await fetch("/", {
          method: "POST",
          headers: { "Content-Type": "application/x-www-form-urlencoded" },
          body: encoded.toString(),
        });
        if (r.ok) { setOk(true); form.reset(); }
        else throw new Error(`Form submit failed (${r.status})`);
      }
    } catch (e) {
      setErr(e.message || "Something went wrong. Please try again or email me.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white text-slate-800">
      {/* NAVBAR */}
      <header className="sticky top-0 z-40 backdrop-blur bg-white/70 border-b">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-2xl bg-slate-900 text-white grid place-items-center font-bold">AG</div>
            <div>
              <div className="font-semibold">{BRAND.name}</div>
              <div className="text-xs text-slate-500">{BRAND.tagline}</div>
            </div>
          </div>
          <div className="hidden md:flex items-center gap-6 text-sm">
            <a href="#services" className="hover:text-slate-900 text-slate-600">Services</a>
            <a href="#work" className="hover:text-slate-900 text-slate-600">Recent Work</a>
            <a href="#faq" className="hover:text-slate-900 text-slate-600">FAQ</a>
            <a href="#contact" className="hover:text-slate-900 text-slate-600">Contact</a>
            <a href="#quote"><Button className="rounded-2xl">{BRAND.cta}</Button></a>
          </div>
        </div>
      </header>

      {/* HERO */}
      <section className="max-w-6xl mx-auto px-4 pt-14 pb-10 grid md:grid-cols-2 gap-10 items-center">
        <div>
          <motion.h1 initial={{opacity:0, y:20}} animate={{opacity:1, y:0}} transition={{duration:0.5}} className="text-4xl md:text-5xl font-extrabold tracking-tight">Ship faster. Ship better.</motion.h1>
          <p className="mt-4 text-lg text-slate-600">Custom web & mobile apps, APIs, automations, and dashboards. Fixed‑price or hourly. Clear milestones. Frequent demos.</p>
          <ul className="mt-6 grid sm:grid-cols-3 gap-3">
            {BRAND.heroPoints.map((p, i) => (
              <li key={i} className="flex items-center gap-2 text-sm bg-white rounded-2xl border p-3 shadow-sm">
                {p.icon}<span>{p.text}</span>
              </li>
            ))}
          </ul>
          <div className="mt-6 flex gap-3">
            <a href="#quote"><Button size="lg" className="rounded-2xl">{BRAND.cta}</Button></a>
            <a href="#work"><Button variant="outline" size="lg" className="rounded-2xl">See recent work</Button></a>
          </div>
          <div className="mt-4 text-sm text-slate-500 flex items-center gap-2"><Shield className="w-4 h-4"/> NDA‑friendly • Source code ownership • Invoice & GST‑ready</div>
        </div>
        <div className="relative">
          <div className="absolute -inset-6 bg-gradient-to-tr from-indigo-200 via-emerald-200 to-sky-200 blur-2xl opacity-60 rounded-full" />
          <Card className="relative rounded-3xl shadow-xl">
            <CardHeader>
              <CardTitle className="text-xl">What you get</CardTitle>
            </CardHeader>
            <CardContent className="grid gap-4">
              <Feature icon={<Clock className="w-5 h-5"/>} title="Fast iterations" desc="Weekly sprints with demo builds and changelogs."/>
              <Feature icon={<DollarSign className="w-5 h-5"/>} title="Transparent pricing" desc="Fixed scope quotes or flexible hourly with caps."/>
              <Feature icon={<CheckCircle2 className="w-5 h-5"/>} title="Reliable delivery" desc="Proven track record across 40+ projects."/>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="max-w-6xl mx-auto px-4 py-12">
        <h2 className="text-2xl md:text-3xl font-bold">Services</h2>
        <div className="mt-6 grid md:grid-cols-3 gap-6">
          <ServiceCard title="Full‑stack apps" points={["React / Next.js frontends","Node / Python APIs","Postgres / Supabase / Firebase"]}/>
          <ServiceCard title="Automation" points={["AI assistants & agents","Scrapers & ETL pipelines","Workflow orchestration"]}/>
          <ServiceCard title="Dashboards" points={["Real‑time analytics","Admin panels","Role‑based access"]}/>
        </div>
      </section>

      {/* WORK */}
      <section id="work" className="max-w-6xl mx-auto px-4 py-12">
        <h2 className="text-2xl md:text-3xl font-bold">Recent Work</h2>
        <div className="mt-6 grid md:grid-cols-3 gap-6">
          {[
            { title: "B2B SaaS Billing", desc: "Usage‑metered billing service with Stripe + webhooks.", stat: "Saved 10+ hrs/wk" },
            { title: "Ops Dashboard", desc: "Logistics control center with live maps & alerts.", stat: "Cut SLA breaches 35%" },
            { title: "Auto‑reporting", desc: "Headless scraper + PDF reports + email digests.", stat: "ROI in 6 weeks" },
          ].map((w, i) => (
            <Card key={i} className="rounded-3xl">
              <CardHeader><CardTitle className="text-lg">{w.title}</CardTitle></CardHeader>
              <CardContent>
                <p className="text-slate-600 text-sm">{w.desc}</p>
                <div className="mt-3 text-xs font-medium text-emerald-700 bg-emerald-50 inline-block px-2 py-1 rounded-full">{w.stat}</div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* QUOTE FORM */}
      <section id="quote" className="max-w-6xl mx-auto px-4 py-12">
        <div className="grid lg:grid-cols-2 gap-8 items-start">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold">Tell me about your project</h2>
            <p className="mt-2 text-slate-600">Share your requirements, target deadline, and the budget you have in mind. I reply within 24 hours with next steps.</p>

            <Card className="mt-6 rounded-3xl shadow-lg">
              <CardContent className="p-6">
                {ok ? (
                  <SuccessPanel onReset={() => setOk(false)} />
                ) : (
                  <form ref={formRef} onSubmit={submit} name="project-quote" method="POST" data-netlify="true" data-netlify-honeypot="bot-field" className="grid gap-4">
                    {/* Netlify needs this hidden input */}
                    <input type="hidden" name="form-name" value="project-quote" />
                    <input type="hidden" name="bot-field" />

                    <div className="grid md:grid-cols-2 gap-4">
                      <Field label="Your name" required>
                        <Input name="name" placeholder="Jane Doe" required />
                      </Field>
                      <Field label="Email" required>
                        <Input name="email" type="email" placeholder="you@company.com" required />
                      </Field>
                    </div>

                    <div className="grid md:grid-cols-2 gap-4">
                      <Field label="Phone (optional)">
                        <Input name="phone" type="tel" placeholder="+91 ..." />
                      </Field>
                      <Field label="Target deadline" required>
                        <Input name="deadline" type="date" min={today} required />
                      </Field>
                    </div>

                    <Field label="Project requirements" required>
                      <Textarea name="requirements" placeholder="What are we building? Who will use it? Must‑haves vs nice‑to‑haves…" className="min-h-[120px]" required />
                    </Field>

                    <Field label="Budget (₹)" hint={budgetPreview && `≈ ${budgetPreview}`}>
                      <Input name="budget" type="number" min={0} step={1000} placeholder="e.g. 150000" onChange={(e) => setBudgetPreview(formatINR(e.target.value))} />
                    </Field>

                    <Field label={<span className="inline-flex items-center gap-2"><Upload className="w-4 h-4"/> Attachments (optional)</span>} hint="Specs, wireframes, screenshots…">
                      <Input id="attachments" name="attachments" type="file" multiple />
                    </Field>

                    {err && <div className="text-sm text-red-600 bg-red-50 border border-red-200 p-3 rounded-xl">{err}</div>}

                    <div className="flex items-center gap-3">
                      <Button type="submit" disabled={busy} className="rounded-2xl px-6">
                        {busy ? "Sending…" : "Submit request"}
                      </Button>
                      <span className="text-xs text-slate-500">Or email me at <a className="underline" href={`mailto:${BRAND.email}`}>{BRAND.email}</a></span>
                    </div>
                  </form>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Sidebar: Social proof */}
          <aside className="space-y-4">
            <Testimonial name="CTO, Fintech" quote="Alok delivered a rock‑solid MVP in 4 weeks and iterated rapidly based on user feedback."/>
            <Testimonial name="Founder, Logistics" quote="Exceptional clarity in scoping and communication. Hit every milestone on time."/>
            <Testimonial name="PM, SaaS" quote="Clean architecture, tests, and great docs. Handover was effortless for our team."/>
          </aside>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="max-w-6xl mx-auto px-4 py-12">
        <h2 className="text-2xl md:text-3xl font-bold">FAQ</h2>
        <div className="mt-6 grid md:grid-cols-2 gap-6">
          <Faq q="How fast can we start?" a="Usually within a week. I begin with a short discovery call, then a scoped proposal."/>
          <Faq q="Do you sign NDAs?" a="Yes. I can sign yours or provide a standard mutual NDA."/>
          <Faq q="What is your pricing?" a="Fixed‑price for well‑defined scopes or hourly (₹/hr) with weekly caps and transparent timesheets."/>
          <Faq q="Who owns the source code?" a="You do. Code is delivered under your organization with full access from day one."/>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="max-w-6xl mx-auto px-4 py-12">
        <Card className="rounded-3xl">
          <CardContent className="p-6 grid md:grid-cols-3 gap-6 items-center">
            <div className="md:col-span-2">
              <h3 className="text-xl font-semibold">Prefer a quick chat?</h3>
              <p className="text-slate-600">Book a 15‑minute intro call and we’ll see if there’s a fit.</p>
            </div>
            <div className="grid gap-2">
              <a href="https://cal.com" target="_blank" rel="noreferrer"><Button className="rounded-2xl w-full">Book an intro call</Button></a>
              <div className="flex items-center gap-3 text-sm text-slate-600 justify-center">
                <Mail className="w-4 h-4"/> <a className="underline" href={`mailto:${BRAND.email}`}>{BRAND.email}</a>
                <span className="mx-2">•</span>
                <Phone className="w-4 h-4"/> <a className="underline" href={`tel:${BRAND.phone}`}>{BRAND.phone}</a>
              </div>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* FOOTER */}
      <footer className="border-t py-10">
        <div className="max-w-6xl mx-auto px-4 text-sm text-slate-500 flex flex-col md:flex-row items-center justify-between gap-3">
          <div>© {new Date().getFullYear()} {BRAND.name}. All rights reserved.</div>
          <div className="flex items-center gap-4">
            <a href="#privacy" className="hover:text-slate-900">Privacy</a>
            <a href="#terms" className="hover:text-slate-900">Terms</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

// ======= Reusable Components =======
function Feature({ icon, title, desc }) {
  return (
    <div className="flex items-start gap-3">
      <div className="mt-1 text-slate-700">{icon}</div>
      <div>
        <div className="font-medium">{title}</div>
        <div className="text-sm text-slate-600">{desc}</div>
      </div>
    </div>
  );
}

function ServiceCard({ title, points = [] }) {
  return (
    <Card className="rounded-3xl">
      <CardHeader><CardTitle className="text-lg">{title}</CardTitle></CardHeader>
      <CardContent>
        <ul className="text-sm text-slate-600 space-y-2 list-disc pl-5">
          {points.map((p, i) => <li key={i}>{p}</li>)}
        </ul>
      </CardContent>
    </Card>
  );
}

function Testimonial({ name, quote }) {
  return (
    <Card className="rounded-3xl">
      <CardContent className="p-6">
        <div className="flex gap-3 items-start">
          <Star className="w-5 h-5 shrink-0" />
          <blockquote className="text-slate-700">“{quote}”</blockquote>
        </div>
        <div className="mt-3 text-sm text-slate-500">— {name}</div>
      </CardContent>
    </Card>
  );
}

// Added Faq component for preview readiness
function Faq({ q, a }) {
  return (
    <Card className="rounded-3xl">
      <CardHeader><CardTitle className="text-lg">{q}</CardTitle></CardHeader>
      <CardContent>
        <p className="text-slate-600 text-sm">{a}</p>
      </CardContent>
    </Card>
  );
}

function Field({ label, children, hint, required }) {
  return (
    <label className="grid gap-1">
      <span className="text-sm font-medium text-slate-700 flex items-center gap-1">{label} {required && <span className="text-red-500">*</span>}</span>
      {children}
      {hint && <span className="text-xs text-slate-500">{hint}</span>}
    </label>
  );
}

function SuccessPanel({ onReset }) {
  return (
    <div className="grid place-items-center text-center gap-3 py-10">
      <CheckCircle2 className="w-10 h-10 text-emerald-600" />
      <h3 className="text-xl font-semibold">Thanks! Your request has been received.</h3>
      <p className="text-slate-600 max-w-md text-sm">I’ll review your requirements and get back within 24 hours. If it’s urgent, feel free to call or email.
      </p>
      <div className="flex gap-3">
        <a href={`mailto:${BRAND.email}`}><Button className="rounded-2xl" variant="outline"><Mail className="w-4 h-4 mr-2"/>Email me</Button></a>
        <Button className="rounded-2xl" onClick={onReset}>Submit another</Button>
      </div>
    </div>
  );
}

// ======= SEO helpers (optional) =======
export const Head = () => (
  <>
    <title>{BRAND.name} — Freelance Software Development</title>
    <meta name="description" content="Freelance full‑stack engineer for web apps, APIs, and automations. Get a fixed‑price quote with clear milestones." />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
  </>
);
