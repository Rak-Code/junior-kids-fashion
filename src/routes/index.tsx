import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import {
  Sparkles, ShieldCheck, Camera, Users, MapPin, HeartHandshake,
  ArrowRight, Phone, Mail, Instagram, Facebook, Star, CheckCircle2,
  Tv, ShoppingBag, Megaphone, FolderHeart, GraduationCap, Share2,
  ChevronRight, Send, Quote,
} from "lucide-react";
import { Navbar } from "@/components/site/Navbar";
import { Counter } from "@/components/site/Counter";
import {
  Accordion, AccordionContent, AccordionItem, AccordionTrigger,
} from "@/components/ui/accordion";
import { submitContactForm } from "@/lib/contact";
import hero1 from "@/assets/hero1.jpg";
import hero2 from "@/assets/hero2.jpg";
import hero3 from "@/assets/hero3.jpg";
import hero4 from "@/assets/hero4.jpg";
import hero5 from "@/assets/hero5.jpg";
import hero6 from "@/assets/hero6.jpg";
import hero7 from "@/assets/hero7.jpg";
import hero8 from "@/assets/hero8.jpg";
import hero9 from "@/assets/hero9.jpg";
import hero10 from "@/assets/hero10.jpg";
import hero11 from "@/assets/hero11.jpg";
import brandLogo from "@/assets/new_logo.jpeg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Junior Kids Fashion Week — Celebrating Young Talent" },
      { name: "description", content: "Junior Kids Fashion Week connects young talent with fashion shoots, TV commercials, brand campaigns, and verified opportunities across India." },
      { property: "og:title", content: "Junior Kids Fashion Week — Discover. Nurture. Showcase." },
      { property: "og:description", content: "Connecting aspiring child models with genuine, verified opportunities nationwide." },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div id="top" className="min-h-screen bg-background text-foreground">
      <Navbar />
      <Hero />
      <TrustBar />
      <About />
      <WhyUs />
      <Services />
      <Gallery />
      <Stories />
      <Impact />
      <Process />
      <FAQ />
      <Contact />
      <Footer />
      <FloatingActions />
    </div>
  );
}

/* ---------------- HERO ---------------- */
function Hero() {
  const navigate = useNavigate();

  return (
    <section className="relative overflow-hidden bg-gradient-hero pt-28 pb-16 sm:pt-32 sm:pb-20 lg:pt-40 lg:pb-28">
      {/* floating shapes */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute -top-20 -left-20 h-72 w-72 rounded-full bg-mist/20 blur-3xl animate-float-slow" />
        <div className="absolute top-40 -right-10 h-96 w-96 rounded-full bg-mist-soft/40 blur-3xl animate-float-slower" />
        <div className="absolute bottom-0 left-1/3 h-64 w-64 rounded-full bg-mist/10 blur-3xl animate-float-slow" />
      </div>

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:gap-12 lg:grid-cols-2">
        <div className="animate-fade-up">
          <span className="inline-flex max-w-full items-center gap-2 rounded-full border border-mist/30 bg-white/70 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-mist-deep backdrop-blur sm:px-4 sm:text-xs">
            <Sparkles size={14} /> India's #1 Kids Talent Platform
          </span>

          <h1 className="mt-6 font-display text-4xl font-black leading-[1.08] sm:text-6xl lg:text-7xl">
            India's Trusted
            <br />
            Platform for
            <br />
            <span className="text-gradient-minimal">Young Talent.</span>
          </h1>

          <p className="mt-5 max-w-xl text-base leading-7 text-muted-foreground sm:mt-6 sm:text-lg">
            Connecting aspiring child models with genuine opportunities in
            fashion, advertising, television, digital campaigns, and brand
            collaborations across India.
          </p>

          <div className="mt-8 grid gap-3 sm:flex sm:flex-wrap sm:gap-4">
            <button
              onClick={() => navigate({ to: "/register" })}
              className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-secondary px-6 py-3.5 text-sm font-semibold text-secondary-foreground shadow-luxe transition-transform hover:scale-[1.03] sm:w-auto sm:px-7 sm:py-4"
            >
              Register Now
              <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
            </button>
            <a
              href="#stories"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-mist/40 bg-white/60 px-6 py-3.5 text-sm font-semibold text-foreground backdrop-blur transition-colors hover:bg-white sm:w-auto sm:px-7 sm:py-4"
            >
              View Success Stories
            </a>
          </div>

          <div className="mt-8 flex items-center gap-4 sm:mt-10 sm:gap-6">
            <div className="flex -space-x-3">
              {[hero2, hero3, hero4, hero5].map((src, i) => (
                <img
                  key={i}
                  src={src}
                  alt=""
                  loading="lazy"
                  className="h-10 w-10 rounded-full border-2 border-background object-cover"
                />
              ))}
            </div>
            <div>
              <div className="flex items-center gap-1 text-mist">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} size={14} fill="currentColor" />
                ))}
              </div>
              <p className="text-xs text-muted-foreground">
                Loved by 5,000+ parents across India
              </p>
            </div>
          </div>
        </div>

        {/* Right visual */}
        <div className="relative animate-fade-up">
          <div className="relative mx-auto aspect-[4/5] w-full max-w-[20rem] overflow-hidden rounded-2xl bg-card shadow-luxe sm:max-w-md sm:rounded-[2rem]">
            <img
              src={hero1}
              alt="Young Indian child model"
              width={1024}
              height={1280}
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 ring-1 ring-inset ring-white/60" />
          </div>

          {/* floating chips */}
          <div className="absolute -left-4 top-10 hidden rounded-2xl glass p-3 shadow-card sm:flex items-center gap-3 animate-float-slow">
            <div className="grid h-10 w-10 place-items-center rounded-xl bg-secondary text-secondary-foreground">
              <Camera size={18} />
            </div>
            <div>
              <p className="text-xs text-muted-foreground">This week</p>
              <p className="text-sm font-semibold">12 new campaigns</p>
            </div>
          </div>

          <div className="absolute -right-4 bottom-10 hidden rounded-2xl glass p-3 shadow-card sm:flex items-center gap-3 animate-float-slower">
            <div className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-minimal text-secondary-foreground">
              <ShieldCheck size={18} />
            </div>
            <div>
              <p className="text-xs text-muted-foreground">100% verified</p>
              <p className="text-sm font-semibold">Parent approved</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- TRUST BAR ---------------- */
function TrustBar() {
  const items = [
    { n: 5000, s: "+", label: "Registered Kids" },
    { n: 100, s: "+", label: "Brand Collaborations" },
    { n: 50, s: "+", label: "Cities Covered" },
    { n: 95, s: "%", label: "Parent Satisfaction" },
    { n: 1000, s: "+", label: "Verified Projects" },
  ];
  return (
    <section className="border-y border-border bg-secondary py-8 text-secondary-foreground sm:py-10">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-5 px-4 sm:grid-cols-3 sm:gap-6 lg:grid-cols-5">
        {items.map((it) => (
          <div key={it.label} className="text-center">
            <div className="font-display text-2xl font-extrabold text-gradient-minimal sm:text-3xl">
              <Counter to={it.n} suffix={it.s} />
            </div>
            <div className="mt-1 text-xs font-medium uppercase tracking-wider text-secondary-foreground/70">
              {it.label}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ---------------- ABOUT ---------------- */
function About() {
  const pillars = [
    { icon: Sparkles, title: "Our Mission", body: "Create a safe, transparent platform where young Indian talent can shine confidently." },
    { icon: HeartHandshake, title: "Our Vision", body: "To be India's most trusted home for child talent, brands, and parents alike." },
    { icon: ShieldCheck, title: "Core Values", body: "Trust, transparency, child safety, and genuine opportunities — always." },
  ];
  return (
    <section id="about" className="py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-2">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-mist-deep">About Us</span>
            <h2 className="mt-3 font-display text-3xl font-extrabold leading-tight sm:text-5xl">
              Where every child <span className="text-gradient-minimal">gets a stage.</span>
            </h2>
            <p className="mt-6 text-lg text-muted-foreground">
              Junior Kids Fashion Week is dedicated to discovering,
              nurturing, and promoting young talent across India. We provide
              opportunities for children to participate in fashion shoots, TV
              commercials, digital campaigns, influencer collaborations, and
              talent showcases.
            </p>
            <p className="mt-4 text-muted-foreground">
              Our mission is to create a safe, transparent, and professional
              environment where aspiring child models can gain exposure and
              connect with genuine opportunities.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4">
            {pillars.map(({ icon: Icon, title, body }) => (
              <div key={title} className="group rounded-2xl border border-border bg-card p-6 shadow-card transition-all hover:-translate-y-1 hover:shadow-luxe">
                <div className="flex items-start gap-4">
                  <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-gradient-minimal text-secondary-foreground">
                    <Icon size={20} />
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-bold">{title}</h3>
                    <p className="mt-1 text-sm text-muted-foreground">{body}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- WHY US ---------------- */
function WhyUs() {
  const features = [
    { icon: CheckCircle2, title: "Genuine Opportunities", desc: "Only verified casting calls and brand collaborations — no paid gimmicks." },
    { icon: ShieldCheck, title: "Child Safety First", desc: "Parent involvement at every step with transparent communication." },
    { icon: Camera, title: "Portfolio Guidance", desc: "Professional support for building stand-out modeling portfolios." },
    { icon: Users, title: "Industry Connections", desc: "Direct access to brands, agencies, photographers and casting teams." },
    { icon: MapPin, title: "Pan India Reach", desc: "Opportunities in Mumbai, Delhi, Bangalore, and 50+ Indian cities." },
    { icon: HeartHandshake, title: "Personalized Support", desc: "Dedicated assistance throughout your child's modeling journey." },
  ];
  return (
    <section id="why" className="relative bg-secondary py-16 text-secondary-foreground sm:py-24">
      <div className="mx-auto max-w-7xl px-4">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-mist">Why Choose Us</span>
          <h2 className="mt-3 font-display text-3xl font-extrabold leading-tight sm:text-5xl">
            Built on <span className="text-gradient-minimal">trust, transparency</span> and real opportunities.
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:mt-14 sm:grid-cols-2 lg:grid-cols-3">
          {features.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="group relative overflow-hidden rounded-2xl border border-mist/15 bg-white/[0.03] p-7 transition-all hover:border-mist/40 hover:bg-white/[0.06]">
              <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-gradient-minimal opacity-0 blur-2xl transition-opacity group-hover:opacity-30" />
              <div className="relative">
                <div className="grid h-12 w-12 place-items-center rounded-xl bg-gradient-minimal text-secondary-foreground">
                  <Icon size={20} />
                </div>
                <h3 className="mt-5 font-display text-xl font-bold">{title}</h3>
                <p className="mt-2 text-sm text-secondary-foreground/70">{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- SERVICES ---------------- */
function Services() {
  const services = [
    { icon: Camera, title: "Kids Modeling", desc: "Curated modeling opportunities for children aged 2–16." },
    { icon: ShoppingBag, title: "Brand Collaborations", desc: "Partner with leading lifestyle and kidswear brands." },
    { icon: Tv, title: "TV Commercial Casting", desc: "Auditions for national and regional TVCs." },
    { icon: Sparkles, title: "Fashion Shoots", desc: "Editorial, catalogue, and lookbook campaigns." },
    { icon: Megaphone, title: "Influencer Campaigns", desc: "Build your child's social presence the right way." },
    { icon: FolderHeart, title: "Portfolio Development", desc: "Professional shoots, design and digital portfolios." },
    { icon: GraduationCap, title: "Talent Grooming", desc: "Confidence, expression and on-set readiness." },
    { icon: Share2, title: "Social Promotions", desc: "Strategic visibility across Instagram and reels." },
  ];
  return (
    <section id="services" className="py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-mist-deep">Services</span>
            <h2 className="mt-3 font-display text-3xl font-extrabold leading-tight sm:text-5xl">
              Everything your <span className="text-gradient-minimal">rising star</span> needs.
            </h2>
          </div>
          <p className="max-w-md text-muted-foreground">
            From the first portfolio shoot to national campaigns — we guide every step with care and craft.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:mt-14 sm:grid-cols-2 lg:grid-cols-4">
          {services.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="group relative flex flex-col rounded-2xl border border-border bg-card p-6 shadow-card transition-all hover:-translate-y-1 hover:border-mist/40 hover:shadow-luxe">
              <div className="grid h-11 w-11 place-items-center rounded-xl bg-accent text-foreground transition-colors group-hover:bg-gradient-minimal group-hover:text-secondary-foreground">
                <Icon size={18} />
              </div>
              <h3 className="mt-5 font-display text-lg font-bold">{title}</h3>
              <p className="mt-2 flex-1 text-sm text-muted-foreground">{desc}</p>
              <a href="#contact" className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-mist-deep transition-colors hover:text-mist">
                Learn more <ChevronRight size={14} />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- GALLERY ---------------- */
function Gallery() {
  const images = [
    { src: hero2, h: "h-80" },
    { src: hero3, h: "h-[26rem]" },
    { src: hero4, h: "h-96" },
    { src: hero5, h: "h-72" },
    { src: hero6, h: "h-[22rem]" },
    { src: hero7, h: "h-80" },
    { src: hero8, h: "h-96" },
    { src: hero9, h: "h-72" },
    { src: hero10, h: "h-[26rem]" },
    { src: hero11, h: "h-80" },
  ];
  return (
    <section id="gallery" className="bg-muted py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-mist-deep">Gallery</span>
          <h2 className="mt-3 font-display text-3xl font-extrabold leading-tight sm:text-5xl">
            Moments from our <span className="text-gradient-minimal">rising stars.</span>
          </h2>
        </div>

        <div className="mt-10 columns-1 gap-5 sm:mt-14 sm:columns-2 lg:columns-3">
          {images.map((img, i) => (
            <div key={i} className="mb-5 break-inside-avoid overflow-hidden rounded-2xl shadow-card transition-all hover:shadow-luxe">
              <img
                src={img.src}
                alt={`Featured shoot ${i + 1}`}
                loading="lazy"
                className={`w-full ${img.h} object-cover transition-transform duration-700 hover:scale-105`}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- STORIES ---------------- */
function Stories() {
  const stories = [
    { name: "Reena Solanki", role: "Mother of Rishi", rating: 5, text: "Rishi always wanted to be in front of the camera. With Junior Kids Fashion Week, he got selected for a top clothing brand shoot. The entire process was professional and transparent." },
    { name: "Arvind Nayar", role: "Father of Vivek", rating: 5, text: "We tried other agencies before but never got a proper call. The team here genuinely care about kids and keep parents informed at every step." },
    { name: "Sakina Kazi", role: "Mother of Mahek", rating: 5, text: "The team guided us from the start — portfolio shoot, outfits, auditions. Mahek now works with two kidswear brands and is growing as an influencer." },
    { name: "Deepak Rana", role: "Father of Krishiv", rating: 5, text: "I was worried about scams. They explained everything clearly. Krishiv got featured in a toy brand ad within a month of joining." },
    { name: "Rupal Jain", role: "Mother of Binal", rating: 5, text: "Five months in and Binal has worked on two influencer reels and a regional fashion catalogue. The team is responsive and very organised." },
    { name: "Kavita Mathur", role: "Mother of Ira", rating: 5, text: "Ira was camera-shy but talented. She not only overcame that, she got selected for a storytelling video. So proud watching her confidence grow." },
  ];
  return (
    <section id="stories" className="py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-mist-deep">Success Stories</span>
          <h2 className="mt-3 font-display text-3xl font-extrabold leading-tight sm:text-5xl">
            What parents <span className="text-gradient-minimal">say about us.</span>
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:mt-14 md:grid-cols-2 lg:grid-cols-3">
          {stories.map((s) => (
            <div key={s.name} className="relative flex flex-col rounded-2xl border border-border bg-card p-7 shadow-card transition-all hover:-translate-y-1 hover:shadow-luxe">
              <Quote size={28} className="text-mist/40" />
              <p className="mt-4 flex-1 text-sm leading-relaxed text-foreground/80">"{s.text}"</p>
              <div className="mt-6 flex items-center justify-between border-t border-border pt-4">
                <div>
                  <p className="font-display text-base font-bold">{s.name}</p>
                  <p className="text-xs text-muted-foreground">{s.role}</p>
                </div>
                <div className="flex items-center gap-0.5 text-mist">
                  {Array.from({ length: s.rating }).map((_, i) => (
                    <Star key={i} size={14} fill="currentColor" />
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- IMPACT ---------------- */
function Impact() {
  const stats = [
    { n: 5000, s: "+", label: "Registered Kids" },
    { n: 100, s: "+", label: "Brand Collaborations" },
    { n: 50, s: "+", label: "Cities Covered" },
    { n: 95, s: "%", label: "Parent Satisfaction" },
    { n: 1000, s: "+", label: "Successful Projects" },
  ];
  return (
    <section className="relative overflow-hidden bg-gradient-hero py-16 sm:py-24">
      <div aria-hidden className="pointer-events-none absolute -top-20 right-10 h-72 w-72 rounded-full bg-mist/20 blur-3xl" />
      <div className="relative mx-auto max-w-7xl px-4">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-mist-deep">Our Impact</span>
          <h2 className="mt-3 font-display text-3xl font-extrabold leading-tight sm:text-5xl">
            Numbers that <span className="text-gradient-minimal">tell our story.</span>
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-3 sm:mt-14 sm:gap-5 md:grid-cols-3 lg:grid-cols-5">
          {stats.map((it) => (
            <div key={it.label} className="rounded-2xl glass p-6 text-center shadow-card">
              <div className="font-display text-3xl font-black text-gradient-minimal sm:text-4xl">
                <Counter to={it.n} suffix={it.s} />
              </div>
              <p className="mt-2 text-xs font-medium uppercase tracking-wider text-muted-foreground">
                {it.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- PROCESS ---------------- */
function Process() {
  const steps = [
    { t: "Register Online", d: "Share your child's basic details in under 2 minutes." },
    { t: "Profile Review", d: "Our team reviews and shortlists your profile carefully." },
    { t: "Portfolio Guidance", d: "We help build a strong, professional portfolio." },
    { t: "Opportunity Matching", d: "Get matched with verified, brand-safe projects." },
    { t: "Campaign Participation", d: "On-set support, coordination and parent involvement." },
    { t: "Career Growth", d: "Long-term planning for sustainable opportunities." },
  ];
  return (
    <section id="process" className="bg-secondary py-16 text-secondary-foreground sm:py-24">
      <div className="mx-auto max-w-7xl px-4">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-mist">Our Process</span>
          <h2 className="mt-3 font-display text-3xl font-extrabold leading-tight sm:text-5xl">
            From registration to <span className="text-gradient-minimal">spotlight.</span>
          </h2>
        </div>

        <div className="relative mt-10 sm:mt-16">
          <div className="absolute left-1/2 top-0 hidden h-full w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-mist/40 to-transparent lg:block" />
          <div className="space-y-10">
            {steps.map((s, i) => (
              <div
                key={s.t}
                className={`grid grid-cols-1 items-center gap-6 lg:grid-cols-2 ${
                  i % 2 === 1 ? "lg:[&>div:first-child]:order-2" : ""
                }`}
              >
                <div className={i % 2 === 0 ? "lg:text-right" : ""}>
                  <div className={`inline-flex items-center gap-3 ${i % 2 === 0 ? "lg:flex-row-reverse" : ""}`}>
                    <span className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-minimal font-display text-lg font-black text-secondary-foreground">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <h3 className="font-display text-2xl font-bold">{s.t}</h3>
                  </div>
                  <p className="mt-3 max-w-md text-sm text-secondary-foreground/70">
                    {s.d}
                  </p>
                </div>
                <div className="hidden lg:block" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- FAQ ---------------- */
function FAQ() {
  const faqs = [
    { q: "What age groups can join?", a: "We accept children between the ages of 2 and 16 years across all genders, body types and backgrounds." },
    { q: "Do parents need to be involved?", a: "Absolutely. Parental involvement and consent is mandatory at every stage — from profile review to on-set coordination." },
    { q: "How are opportunities shared?", a: "Once shortlisted, we reach out directly via call and WhatsApp with full project details, brand information and timelines." },
    { q: "Is previous experience required?", a: "No prior experience is needed. We work with first-timers as well as experienced child models." },
  ];
  return (
    <section id="faq" className="py-16 sm:py-24">
      <div className="mx-auto max-w-3xl px-4">
        <div className="text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-mist-deep">FAQ</span>
          <h2 className="mt-3 font-display text-3xl font-extrabold leading-tight sm:text-5xl">
            Questions, <span className="text-gradient-minimal">answered.</span>
          </h2>
        </div>

        <Accordion type="single" collapsible className="mt-12 space-y-3">
          {faqs.map((f, i) => (
            <AccordionItem
              key={i}
              value={`item-${i}`}
              className="overflow-hidden rounded-2xl border border-border bg-card px-5 shadow-card"
            >
              <AccordionTrigger className="font-display text-base font-semibold hover:no-underline">
                {f.q}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground">
                {f.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}

/* ---------------- CONTACT ---------------- */
function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    parent: "",
    child: "",
    age: "",
    city: "",
    mobile: "",
    email: "",
    message: "",
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      await submitContactForm({
        parentName: formData.parent,
        childName: formData.child,
        age: parseInt(formData.age),
        city: formData.city,
        mobileNumber: formData.mobile,
        email: formData.email,
        message: formData.message,
      });

      setSubmitted(true);
      setFormData({
        parent: "",
        child: "",
        age: "",
        city: "",
        mobile: "",
        email: "",
        message: "",
      });

      // Reset success message after 5 seconds
      setTimeout(() => setSubmitted(false), 5000);
    } catch (err: any) {
      setError(err.message || "Failed to submit form. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="bg-secondary py-16 text-secondary-foreground sm:py-24">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-4 lg:grid-cols-2">
        <div>
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-mist">Get in Touch</span>
          <h2 className="mt-3 font-display text-3xl font-extrabold leading-tight sm:text-5xl">
            Let's make your child a <span className="text-gradient-minimal">rising star.</span>
          </h2>
          <p className="mt-4 max-w-md text-secondary-foreground/70">
            Tell us a little about your child and we'll get in touch with verified, age-appropriate opportunities.
          </p>

          <div className="mt-10 space-y-5">
            <ContactItem icon={Phone} label="Altamash Shaikh" value="+91 91693 33346" href="tel:+919169333346" />
            <ContactItem icon={Mail} label="Email" value="Info@juniorkidsfashionweek.com" href="mailto:Info@juniorkidsfashionweek.com" />
            <ContactItem icon={MapPin} label="Office Address" value="A-104, Shree Ganesh Industrial Estate, Near Gajanan Society, Akurli Road, Kurla West, Mumbai, Maharashtra 400070" href="https://goo.gl/maps/XYZ123" />
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          className="rounded-3xl glass-dark p-6 sm:p-8 shadow-luxe"
        >
          <h3 className="font-display text-2xl font-bold">Register Your Child</h3>
          <p className="mt-1 text-sm text-secondary-foreground/70">We'll get back within 24 hours.</p>

          {error && (
            <div className="mt-4 rounded-lg bg-red-500/20 px-4 py-2 text-sm text-red-300 border border-red-500/40">
              {error}
            </div>
          )}

          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Field 
              label="Parent Name" 
              name="parent" 
              value={formData.parent}
              onChange={handleInputChange}
              disabled={loading}
            />
            <Field 
              label="Child Name" 
              name="child" 
              value={formData.child}
              onChange={handleInputChange}
              disabled={loading}
            />
            <Field 
              label="Age" 
              name="age" 
              type="number" 
              value={formData.age}
              onChange={handleInputChange}
              disabled={loading}
            />
            <Field 
              label="City" 
              name="city" 
              value={formData.city}
              onChange={handleInputChange}
              disabled={loading}
            />
            <Field 
              label="Mobile Number" 
              name="mobile" 
              type="tel" 
              value={formData.mobile}
              onChange={handleInputChange}
              disabled={loading}
            />
            <Field 
              label="Email" 
              name="email" 
              type="email" 
              value={formData.email}
              onChange={handleInputChange}
              disabled={loading}
            />
          </div>

          <div className="mt-4">
            <label className="text-xs font-semibold uppercase tracking-wider text-secondary-foreground/70">Message</label>
            <textarea
              name="message"
              rows={4}
              required
              disabled={loading}
              value={formData.message}
              onChange={handleInputChange}
              className="mt-2 w-full rounded-xl border border-mist/20 bg-white/5 px-4 py-3 text-sm text-secondary-foreground outline-none transition-colors placeholder:text-secondary-foreground/40 focus:border-mist disabled:opacity-50 disabled:cursor-not-allowed"
              placeholder="Tell us briefly about your child…"
            />
          </div>

          <button
            type="submit"
            disabled={loading || submitted}
            className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-minimal py-4 text-sm font-bold text-secondary-foreground shadow-luxe transition-transform hover:scale-[1.01] disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {submitted ? (
              "✓ Thank you! We'll be in touch."
            ) : loading ? (
              "Submitting..."
            ) : (
              <>Submit Registration <Send size={16} /></>
            )}
          </button>
        </form>
      </div>
    </section>
  );
}

function ContactItem({ icon: Icon, label, value, href }: { icon: any; label: string; value: string; href: string }) {
  return (
    <a href={href} className="flex items-center gap-4 group">
      <span className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-minimal text-secondary-foreground transition-transform group-hover:scale-110">
        <Icon size={18} />
      </span>
      <span>
        <span className="block text-xs font-medium uppercase tracking-wider text-secondary-foreground/60">{label}</span>
        <span className="block font-semibold">{value}</span>
      </span>
    </a>
  );
}

function Field({ label, name, type = "text", value = "", onChange, disabled = false }: { label: string; name: string; type?: string; value?: string; onChange: (e: React.ChangeEvent<HTMLInputElement>) => void; disabled?: boolean }) {
  return (
    <label className="block">
      <span className="text-xs font-semibold uppercase tracking-wider text-secondary-foreground/70">{label}</span>
      <input
        name={name}
        type={type}
        required
        disabled={disabled}
        maxLength={120}
        value={value}
        onChange={onChange}
        className="mt-2 w-full rounded-xl border border-mist/20 bg-white/5 px-4 py-3 text-sm text-secondary-foreground outline-none transition-colors placeholder:text-secondary-foreground/40 focus:border-mist disabled:opacity-50 disabled:cursor-not-allowed"
        placeholder={label}
      />
    </label>
  );
}

/* ---------------- FOOTER ---------------- */
function Footer() {
  return (
    <footer className="bg-secondary text-secondary-foreground">
      <div className="border-t border-mist/15">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 py-16 md:grid-cols-4">
          <div>
            <div className="flex items-center gap-2">
              <img src={brandLogo} alt="Junior Kids Fashion Week" className="h-14 w-auto max-w-40 rounded-lg object-contain" />
              <span className="font-display text-base font-bold">
                Junior Kids
                <br />
                <span className="text-gradient-minimal">Fashion Week</span>
              </span>
            </div>
            <p className="mt-4 text-sm text-secondary-foreground/70">
              India's most trusted platform for genuine kids casting and brand collaborations.
            </p>
          </div>

          <FooterCol title="Quick Links" links={[
            { l: "About", h: "#about" }, { l: "Why Us", h: "#why" },
            { l: "Gallery", h: "#gallery" }, { l: "Stories", h: "#stories" },
            { l: "FAQ", h: "#faq" },
          ]} />

          <FooterCol title="Services" links={[
            { l: "Kids Modeling", h: "#services" }, { l: "Brand Collaborations", h: "#services" },
            { l: "TV Commercials", h: "#services" }, { l: "Fashion Shoots", h: "#services" },
            { l: "Influencer Campaigns", h: "#services" },
          ]} />

          <div>
            <h4 className="font-display text-sm font-bold uppercase tracking-wider text-mist">Contact</h4>
            <ul className="mt-4 space-y-3 text-sm text-secondary-foreground/70">
              <li>Altamash Shaikh</li>
              <li><a href="tel:+919169333346" className="hover:text-mist">+91 91693 33346</a></li>
              <li><a href="mailto:Info@juniorkidsfashionweek.com" className="hover:text-mist break-all">Info@juniorkidsfashionweek.com</a></li>
              <li><a href="https://goo.gl/maps/XYZ123" className="hover:text-mist" target="_blank" rel="noreferrer">View on Google Maps</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-mist/10 py-6">
          <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 text-xs text-secondary-foreground/60 sm:flex-row">
            <p>© {new Date().getFullYear()} Junior Kids Fashion Week. All rights reserved.</p>
            <p>Crafted with care for India's young talent.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, links }: { title: string; links: { l: string; h: string }[] }) {
  return (
    <div>
      <h4 className="font-display text-sm font-bold uppercase tracking-wider text-mist">{title}</h4>
      <ul className="mt-4 space-y-3 text-sm text-secondary-foreground/70">
        {links.map((l) => (
          <li key={l.l}><a href={l.h} className="hover:text-mist">{l.l}</a></li>
        ))}
      </ul>
    </div>
  );
}

/* ---------------- FLOATING ACTIONS ---------------- */
function FloatingActions() {
  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col gap-3">
      <a
        href="https://wa.me/919169333346?text=Hello%2C%20I%20would%20like%20to%20know%20more%20about%20Junior%20Kids%20Fashion%20Week."
        target="_blank"
        rel="noreferrer"
        aria-label="Chat with Junior Kids Fashion Week on WhatsApp"
        title="Chat with Junior Kids Fashion Week on WhatsApp"
        className="grid h-12 w-12 place-items-center rounded-full bg-[#25D366] text-white shadow-luxe transition-transform hover:scale-110"
      >
        <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M.057 24l1.687-6.163a11.867 11.867 0 0 1-1.587-5.946C.16 5.335 5.495 0 12.05 0a11.817 11.817 0 0 1 8.413 3.488 11.824 11.824 0 0 1 3.48 8.414c-.003 6.557-5.338 11.892-11.893 11.892a11.9 11.9 0 0 1-5.688-1.448L.057 24zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884a9.86 9.86 0 0 0 1.51 5.26L4.5 19.5l3.155-.807zM17.075 14.5c-.149-.247-.55-.395-1.151-.695-.602-.3-3.555-1.756-4.106-1.955-.55-.2-.95-.3-1.35.3-.4.6-1.55 1.95-1.9 2.35-.35.4-.7.45-1.3.15-2.7-1.35-4.5-2.4-6.3-5.45-.475-.825.475-.765 1.36-2.535.15-.3.075-.55-.025-.75-.1-.2-.9-2.15-1.225-2.95-.325-.775-.65-.675-.9-.675-.225-.025-.5-.025-.75-.025-.25 0-.7.1-1.05.5-.35.4-1.4 1.35-1.4 3.3 0 1.95 1.45 3.85 1.65 4.1.2.25 2.85 4.35 6.9 6.1 4.05 1.75 4.05 1.15 4.8 1.1.75-.05 2.4-.975 2.75-1.925.35-.95.35-1.75.25-1.925z"/></svg>
      </a>
      <a
        href="tel:+919169333346"
        aria-label="Call"
        className="grid h-12 w-12 place-items-center rounded-full bg-gradient-minimal text-secondary-foreground shadow-luxe transition-transform hover:scale-110"
      >
        <Phone size={18} />
      </a>
    </div>
  );
}
