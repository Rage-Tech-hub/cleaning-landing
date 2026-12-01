import { useEffect, useRef, useState } from "react";
import {
  Phone,
  Mail,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  MessageCircle,
  Clock,
  MapPin,
  Check,
  X,
  Sparkles,
  CalendarCheck,
  Camera,
  BadgeCheck,
  ShieldCheck,
  ArrowRight,
  ArrowUpRight,
  Star,
  Quote,
  ChevronDown,
  Home,
  Package,
  Building2,
  KeyRound,
  Shirt,
  BrushCleaning,
  Heart,
  Timer,
  ThumbsUp,
  AlertTriangle,
} from "lucide-react";
import { BUSINESS } from "../data/business";
import brandLogo from "../assets/brand/logo-trimmed.jpg";
import slideCarpet from "../assets/brand/gallery2.jpg";
import slideDescale from "../assets/brand/gallery5.jpg";
import slideDrawer from "../assets/brand/gallery3.jpg";

interface Props {
  onTrack: (event: string, label?: string) => void;
  onOpenBrief: () => void;
}

function InstagramIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}
function FacebookIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

const SLIDES = [
  {
    src: slideCarpet,
    alt: "Real job photo: freshly vacuumed carpet with crisp lines in a tidy Bournemouth living room",
    badge: "Real job photo",
    title: "Fresh carpets, sharp lines",
  },
  {
    src: slideDescale,
    alt: "Real before-and-after photo: shower hose with limescale build-up removed",
    badge: "Real before & after",
    title: "Limescale, gone",
  },
  {
    src: slideDrawer,
    alt: "Real organise job: clothes drawer folded and zoned so everything stays tidy",
    badge: "Real organise job",
    title: "Drawers that stay tidy",
  },
];
const DETAIL_IMG =
  "https://images.pexels.com/photos/9462233/pexels-photo-9462233.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800";
const ROOM_IMG =
  "https://images.pexels.com/photos/10758467/pexels-photo-10758467.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200";
const KITCHEN_IMG =
  "https://images.pexels.com/photos/6195114/pexels-photo-6195114.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800";

function useReveal() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const els = root.querySelectorAll(".reveal");
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-visible");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return ref;
}

function HeroSlider({ onTrack }: { onTrack: (event: string, label?: string) => void }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchX = useRef<number | null>(null);

  const go = (next: number, manual = false) => {
    const wrapped = (next + SLIDES.length) % SLIDES.length;
    setIndex(wrapped);
    if (manual) onTrack("hero_slide", SLIDES[wrapped].title);
  };

  useEffect(() => {
    if (paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setIndex((i) => (i + 1) % SLIDES.length), 5500);
    return () => clearInterval(t);
  }, [paused]);

  return (
    <div
      className="relative overflow-hidden rounded-2xl shadow-soft"
      role="region"
      aria-roledescription="carousel"
      aria-label="Real cleaning work by The Clean and Tidy Space"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") go(index + 1, true);
        if (e.key === "ArrowLeft") go(index - 1, true);
      }}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      onTouchStart={(e) => {
        touchX.current = e.touches[0].clientX;
        setPaused(true);
      }}
      onTouchEnd={(e) => {
        if (touchX.current !== null) {
          const dx = e.changedTouches[0].clientX - touchX.current;
          if (Math.abs(dx) > 40) go(index + (dx < 0 ? 1 : -1), true);
        }
        touchX.current = null;
        setPaused(false);
      }}
    >
      {SLIDES.map((s, i) => (
        <div
          key={s.title}
          className={`transition-opacity duration-700 ease-out ${i === index ? "relative opacity-100" : "pointer-events-none absolute inset-0 opacity-0"}`}
          aria-hidden={i !== index}
        >
          <img
            src={s.src}
            alt={s.alt}
            loading={i === 0 ? "eager" : "lazy"}
            className={`aspect-[4/4.4] w-full object-cover sm:aspect-[4/3.4] lg:aspect-[4/4.2] ${i === index ? "animate-[kenburns_7s_ease-out_forwards]" : ""}`}
          />
        </div>
      ))}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-pine-950/50 via-transparent to-transparent" />
      <div className="absolute top-4 left-4 max-w-[70%] rounded-xl bg-white/95 px-4 py-2.5 shadow-card backdrop-blur">
        <p className="flex items-center gap-1.5 text-[11px] font-bold tracking-widest text-clay-600 uppercase">
          <span className="h-1.5 w-1.5 rounded-full bg-clay-500" /> {SLIDES[index].badge}
        </p>
        <p className="font-display mt-0.5 text-[17px] leading-tight font-semibold text-pine-950">{SLIDES[index].title}</p>
      </div>
      <div className="absolute top-4 right-4 flex items-center gap-2">
        <span className="rounded-full bg-white/95 px-3 py-1.5 text-[12px] font-bold text-pine-950 tabular-nums shadow-card backdrop-blur">
          {index + 1} / {SLIDES.length}
        </span>
        <button
          onClick={() => setPaused(!paused)}
          aria-label={paused ? "Play slideshow" : "Pause slideshow"}
          className="btn-shift flex h-8 w-8 items-center justify-center rounded-full bg-white/95 text-pine-950 shadow-card backdrop-blur hover:bg-white"
        >
          {paused ? <Play className="h-4 w-4" /> : <Pause className="h-4 w-4" />}
        </button>
      </div>
      <button
        onClick={() => go(index - 1, true)}
        aria-label="Previous photo"
        className="btn-shift absolute top-1/2 left-3 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-pine-950 shadow-card hover:bg-white"
      >
        <ChevronLeft className="h-5 w-5" />
      </button>
      <button
        onClick={() => go(index + 1, true)}
        aria-label="Next photo"
        className="btn-shift absolute top-1/2 right-3 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-pine-950 shadow-card hover:bg-white"
      >
        <ChevronRight className="h-5 w-5" />
      </button>
      <div className="absolute right-4 bottom-4 left-4 flex items-center justify-between rounded-xl bg-white/95 p-4 shadow-card backdrop-blur">
        <div className="flex items-center gap-3">
          <img src={brandLogo} alt="" aria-hidden className="h-11 w-11 rounded-xl border border-pine-900/10 bg-white object-contain p-0.5" />
          <div>
            <p className="text-[14px] font-bold text-pine-950">Georgiana runs every job</p>
            <p className="text-[12.5px] text-ink-soft">Direct chat — no call centre</p>
          </div>
        </div>
        <a
          href={BUSINESS.phoneHref}
          onClick={() => onTrack("call_click", "hero_card")}
          className="btn-shift flex h-12 w-12 items-center justify-center rounded-full bg-clay-500 text-white shadow-pop hover:bg-clay-600"
          aria-label="Call now"
        >
          <Phone className="h-5 w-5" />
        </a>
      </div>
    </div>
  );
}

const SERVICES = [
  {
    icon: Home,
    name: "Regular home cleaning",
    tag: "Weekly / fortnightly",
    desc: "Same routine, same faces. Kitchens, bathrooms, dusting, floors and mirrors — kept fresh so dirt never builds up.",
    includes: ["Kitchen + bathroom reset", "Dust, vacuum & mop", "Mirrors & touchpoints"],
  },
  {
    icon: Sparkles,
    name: "One-off & deep reset",
    tag: "Full reset",
    desc: "For homes that need more than a tidy-up — including end-of-tenancy cleans. Built-up grime and the spots daily cleans miss.",
    includes: ["Top-to-bottom clean", "End-of-tenancy cleans", "Skirting, doors & frames"],
  },
  {
    icon: Package,
    name: "Declutter & organise",
    tag: "Our difference",
    desc: "We don't clean around the clutter. Cupboards, wardrobes, spare rooms and moves — sorted with you, not judged.",
    includes: ["Wardrobes & cupboards", "Move & downsize help", "Systems that stay tidy"],
    featured: true,
  },
  {
    icon: KeyRound,
    name: "Airbnb & holiday-let turns",
    tag: "Hosts",
    desc: "Fast, photo-checked turnovers between guests. Linen refresh, restock check and a clean guests review well.",
    includes: ["Between-guest reset", "Photo checklist", "Restock flagging"],
  },
  {
    icon: Building2,
    name: "Office cleaning",
    tag: "Small teams",
    desc: "Desks, kitchens, loos and bins handled after hours or early morning. A tidy office your team notices.",
    includes: ["Desks & shared areas", "Kitchen & washrooms", "Bins & floors"],
  },
  {
    icon: BrushCleaning,
    name: "Carpet & upholstery cleaning",
    tag: "Pro equipment",
    desc: "Professional carpet and upholstery cleaning with pro extraction gear. Send photos of stains and we'll tell you honestly what we can lift.",
    includes: ["Carpets & rugs", "Sofas & upholstery", "Honest stain advice"],
  },
];

const FAQS = [
  {
    q: "How much does it cost?",
    a: "Every home is different, so we quote a fixed price before we start — no hourly clock-watching, no surprise add-ons on the day. Send photos or a short video on WhatsApp with your postcode and what you need, and we'll reply with a fixed quote. You approve it before anything is booked.",
  },
  {
    q: "Do I get the same cleaner each time?",
    a: "Yes — that's the point of a small, owner-led team. Georgiana runs the business and you deal direct with her. For regular slots we keep the same faces coming back, so you don't re-explain your home every visit.",
  },
  {
    q: "Do you bring cleaning supplies?",
    a: "Tell us what you'd prefer when you quote. Many clients like us to bring everything; others prefer their own products for allergies, pets or wooden floors. Either way it's agreed in writing before we start, so no one turns up empty-handed.",
  },
  {
    q: "What if I'm not happy with the clean?",
    a: "Tell us within 48 hours with a photo of what we missed and we'll come back and put it right. That's our fix promise. Full written terms are confirmed at quote, before you pay anything.",
  },
  {
    q: "Which areas do you cover?",
    a: "We're based in Bournemouth and typically help nearby areas too — including Poole, Southbourne, Boscombe and Christchurch. Pop your postcode in the quote form and we'll confirm straight away. If you're outside our patch, we'll say so fast rather than waste your time.",
  },
  {
    q: "Can you help if my home is very cluttered?",
    a: "Yes — this is exactly what we're here for. Moves, downsizes, busy family life, rooms that got away from you — we've seen it. Kind plan, steady progress, tidy that lasts.",
  },
  {
    q: "Do I need to be home during the clean?",
    a: "No. Many clients hand over a key or code once they've met us. We'll agree exactly how we get in and lock up, and we confirm by message when we arrive and leave.",
  },
  {
    q: "Do you do evenings or weekends?",
    a: "We're open Monday to Saturday, 8am to 8pm, and closed Sundays. Early and late slots go first — message us and we'll offer the nearest times.",
  },
];

export default function LandingPage({ onTrack, onOpenBrief }: Props) {
  const rootRef = useReveal();
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [form, setForm] = useState({ name: "", phone: "", service: "Regular home cleaning", details: "" });
  const [sent, setSent] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const whatsappMsg = (custom?: string) => {
    const text = custom ?? "Hi Georgiana! I'd like a fixed quote for cleaning. My name is ___, my postcode is ___, and I need ___.";
    return `${BUSINESS.whatsapp}?text=${encodeURIComponent(text)}`;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const msg = `Hi Georgiana! I'm ${form.name || "[name]"}. I'd like a fixed quote for: ${form.service}. My number is ${form.phone || "[phone]"}. Details: ${form.details || "—"}`;
    onTrack("form_submit", form.service);
    window.open(`${BUSINESS.whatsapp}?text=${encodeURIComponent(msg)}`, "_blank");
    setSent(true);
  };

  return (
    <div ref={rootRef} className="min-h-screen bg-cream text-ink">
      {/* ── Top utility bar ─────────────────────────── */}
      <div className="border-b border-pine-900/10 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-2 text-[12.5px] sm:px-6">
          <p className="flex items-center gap-2 text-ink-soft">
            <MapPin className="h-3.5 w-3.5 text-clay-500" />
            <span className="font-semibold text-pine-950">Bournemouth & nearby</span>
            <span className="hidden sm:inline">• Mon–Sat 8am–8pm • Sun closed</span>
          </p>
          <div className="flex items-center gap-3">
            <button onClick={onOpenBrief} className="hidden text-ink-soft underline-offset-4 hover:text-pine-950 hover:underline sm:inline">
              Owner strategy brief
            </button>
            <a
              href={BUSINESS.phoneHref}
              onClick={() => onTrack("call_click", "topbar")}
              className="flex items-center gap-1.5 font-bold text-clay-600 hover:text-clay-500"
            >
              <Phone className="h-3.5 w-3.5" /> {BUSINESS.phoneDisplay}
            </a>
          </div>
        </div>
      </div>

      {/* ── Header ─────────────────────────── */}
      <header className="sticky top-0 z-50 border-b border-pine-900/10 bg-cream/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <a href="#top" className="flex items-center gap-3">
            <img
              src={brandLogo}
              alt="The Clean and Tidy Space — gold house logo"
              className="h-12 w-12 rounded-2xl border border-pine-900/10 bg-white object-contain p-1 shadow-card"
            />
            <span className="leading-tight">
              <span className="font-display block text-[19px] font-semibold text-pine-950">The Clean and Tidy Space</span>
              <span className="block text-[11.5px] font-medium tracking-wide text-ink-soft uppercase">Cleaning • Tidying • Organising</span>
            </span>
          </a>
          <nav className="hidden items-center gap-7 text-[14.5px] font-medium text-ink-soft lg:flex">
            <a href="#services" className="nav-link hover:text-pine-950">Services</a>
            <a href="#proof" className="nav-link hover:text-pine-950">Reviews</a>
            <a href="#how" className="nav-link hover:text-pine-950">How it works</a>
            <a href="#faq" className="nav-link hover:text-pine-950">FAQ</a>
          </nav>
          <div className="flex items-center gap-2">
            <a
              href={BUSINESS.phoneHref}
              onClick={() => onTrack("call_click", "header")}
              className="btn-shift hidden items-center gap-2 rounded-full border-2 border-pine-900/15 bg-white px-4 py-2.5 text-sm font-semibold text-pine-900 hover:border-clay-500 hover:text-clay-600 sm:flex"
            >
              <Phone className="h-4 w-4" /> Call us
            </a>
            <a
              href="#quote"
              onClick={() => onTrack("quote_view", "header")}
              className="btn-shift flex items-center gap-2 rounded-full bg-clay-500 px-4 py-2.5 text-sm font-semibold text-white shadow-card hover:bg-clay-600 sm:px-5"
            >
              Get a Free Quote <ArrowRight className="h-4 w-4" />
            </a>
            <button
              className="flex h-10 w-10 items-center justify-center rounded-full border border-pine-900/15 lg:hidden"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Menu"
            >
              {menuOpen ? <X className="h-5 w-5" /> : <ChevronDown className="h-5 w-5" />}
            </button>
          </div>
        </div>
        {menuOpen && (
          <nav className="border-t border-pine-900/10 bg-cream px-6 py-4 text-[15px] font-medium lg:hidden">
            {[
              ["Services", "#services"],
              ["Reviews", "#proof"],
              ["How it works", "#how"],
              ["FAQ", "#faq"],
              ["Get a quote", "#quote"],
            ].map(([label, href]) => (
              <a key={href} href={href} onClick={() => setMenuOpen(false)} className="block border-b border-pine-900/5 py-3 last:border-0">
                {label}
              </a>
            ))}
          </nav>
        )}
      </header>

      {/* ── Hero ─────────────────────────── */}
      <section id="top" className="relative overflow-hidden">
        <div className="dot-grid pointer-events-none absolute inset-0 opacity-40" />
        <div className="pointer-events-none absolute -top-32 -right-32 h-[480px] w-[480px] rounded-full bg-sage-200/60 blur-3xl" />
        <div className="pointer-events-none absolute top-64 -left-40 h-[420px] w-[420px] rounded-full bg-honey-300/30 blur-3xl" />
        <div className="relative mx-auto grid max-w-7xl gap-12 px-4 pt-12 pb-16 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:pt-20 lg:pb-24">
          <div>
            <div className="hero-load inline-flex flex-wrap items-center gap-2 rounded-full border border-pine-900/15 bg-white/80 px-4 py-2 text-[12.5px] font-semibold text-pine-900 shadow-sm" style={{ animationDelay: "0ms" }}>
              <span className="flex h-2 w-2 animate-pulse rounded-full bg-clay-500" />
              Owner-led team in Bournemouth
              <span className="text-pine-900/30">•</span>
              <span className="text-ink-soft">Cleaning + tidying in one visit</span>
            </div>
            <h1 className="hero-load font-display mt-5 text-[42px] leading-[1.05] font-semibold text-pine-950 sm:text-[60px] lg:text-[68px]" style={{ animationDelay: "90ms" }}>
              A clean home that <em className="relative inline-block not-italic">
                <span className="relative z-10">stays tidy.</span>
                <svg className="absolute -bottom-2 left-0 z-0 w-full" viewBox="0 0 300 14" fill="none" preserveAspectRatio="none">
                  <path d="M2 10C60 3 180 3 298 8" stroke="#D89D35" strokeWidth="6" strokeLinecap="round" />
                </svg>
              </em>
            </h1>
            <p className="hero-load mt-6 max-w-xl text-[17px] leading-relaxed text-ink-soft sm:text-lg" style={{ animationDelay: "180ms" }}>
              We clean, tidy and organise Bournemouth homes — plus moves, Airbnb turnovers and small offices. Send photos, get a{" "}
              <strong className="font-semibold text-pine-900">fixed quote within 24 hours</strong>, and know the price before we start.
            </p>
            <div className="hero-load mt-7 flex flex-col gap-3 sm:flex-row sm:items-center" style={{ animationDelay: "270ms" }}>
              <a
                href="#quote"
                onClick={() => onTrack("quote_view", "hero")}
                className="btn-shift group flex items-center justify-center gap-2 rounded-2xl bg-clay-500 px-7 py-4 text-[16px] font-bold text-white shadow-pop hover:bg-clay-600"
              >
                Get a Free Quote
                <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
              </a>
              <a
                href={whatsappMsg()}
                target="_blank"
                rel="noreferrer"
                onClick={() => onTrack("whatsapp_click", "hero")}
                className="btn-shift flex items-center justify-center gap-2 rounded-2xl border-2 border-clay-500 bg-white px-7 py-[14px] text-[16px] font-bold text-clay-600 hover:bg-clay-500 hover:text-white"
              >
                <MessageCircle className="h-5 w-5" /> WhatsApp us
              </a>
            </div>
            <div className="hero-load mt-6 flex flex-wrap items-center gap-2.5" style={{ animationDelay: "360ms" }}>
              {[
                { icon: MapPin, label: "Local to Bournemouth" },
                { icon: BadgeCheck, label: "Fixed price — no surprises" },
                { icon: Timer, label: "Reply within 24 hrs, Mon–Sat" },
                { icon: ShieldCheck, label: "48-hour fix promise" },
              ].map((b) => (
                <span key={b.label} className="flex items-center gap-1.5 rounded-full border border-pine-900/10 bg-white px-3.5 py-2 text-[13px] font-semibold text-pine-900 shadow-sm">
                  <b.icon className="h-4 w-4 text-clay-500" /> {b.label}
                </span>
              ))}
            </div>
            <div className="hero-load mt-6 flex items-center gap-3 rounded-2xl border border-pine-900/10 bg-white p-4 shadow-card" style={{ animationDelay: "450ms" }}>
              <Quote className="h-8 w-8 shrink-0 text-clay-500" />
              <div>
                <p className="text-[14.5px] leading-snug text-pine-950">
                  “{BUSINESS.realReview.quote}”
                </p>
                <p className="mt-1 text-[12.5px] font-semibold text-ink-soft">
                  {BUSINESS.realReview.author} • {BUSINESS.realReview.context} •{" "}
                  <a href={BUSINESS.socials.nextdoor} target="_blank" rel="noreferrer" className="underline underline-offset-2 hover:text-pine-900">
                    See on Nextdoor
                  </a>
                </p>
              </div>
            </div>
          </div>

          {/* Hero visual — real-work photo slider */}
          <div className="hero-load relative" style={{ animationDelay: "200ms" }}>
            <HeroSlider onTrack={onTrack} />
            <div className="hero-load absolute -top-5 -left-3 sm:-left-8" style={{ animationDelay: "550ms" }}>
              <div className="animate-float rounded-2xl border border-pine-900/10 bg-white p-3.5 pr-5 shadow-card">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-sage-100 text-pine-800">
                    <BadgeCheck className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-[13px] font-bold text-pine-950">Fixed quote in 24 hrs</p>
                    <p className="text-[12px] text-ink-soft">From photos — price locked</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="hero-load absolute -right-2 -bottom-6 hidden sm:block lg:-right-6" style={{ animationDelay: "650ms" }}>
              <div className="animate-float-slow rounded-2xl border border-pine-900/10 bg-white p-4 pr-6 shadow-card">
                <div className="flex items-center gap-2.5">
                  <Clock className="h-5 w-5 text-clay-500" />
                  <div>
                    <p className="text-[13px] font-bold text-pine-950">Open Mon–Sat, 8am–8pm</p>
                    <p className="text-[12px] text-ink-soft">Closed Sundays • Bournemouth</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Marquee ─────────────────────────── */}
      <div className="marquee-track overflow-hidden border-y border-pine-900/10 bg-sage-100 py-3.5 text-pine-950">
        <div className="animate-marquee flex w-max items-center gap-8 pr-8 text-[13.5px] font-semibold tracking-wide whitespace-nowrap">
          {Array(2)
            .fill([
              "Regular cleaning",
              "One-off deep resets",
              "Declutter & organise",
              "Moves & downsizing",
              "Airbnb turnovers",
              "Office cleaning",
              "Fixed quotes",
              "Bournemouth & nearby",
            ])
            .flat()
            .map((t, i) => (
              <span key={i} className="flex items-center gap-8">
                <span>{t}</span>
                <Sparkles className="h-4 w-4 text-clay-500" />
              </span>
            ))}
        </div>
      </div>

      {/* ── Pain → Solution ─────────────────────────── */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-24">
        <div className="reveal mx-auto max-w-3xl text-center">
          <p className="text-[12.5px] font-bold tracking-[0.18em] text-clay-600 uppercase">Tired of cleaner roulette?</p>
          <h2 className="font-display mt-3 text-[32px] leading-tight font-semibold text-pine-950 sm:text-[46px]">
            The 3 complaints we hear most — and how we answer them
          </h2>
          <p className="mt-4 text-[16px] leading-relaxed text-ink-soft">
            We read hundreds of local cleaning reviews. The same frustrations come up again and again. Here's our fix for each.
          </p>
        </div>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {[
            {
              pain: "“They were late — or never showed.”",
              fix: "Confirmed slot + day-before message",
              body: "You get a set day and time, confirmed by message the day before. If we're ever running late, you hear it from us first — not by waiting at the window.",
              icon: Clock,
            },
            {
              pain: "“The price changed on the day.”",
              fix: "Fixed quote agreed before we start",
              body: "Send photos and your postcode. We reply with one fixed price for the job as described. If something changes, we agree the new price with you before doing extra — never after.",
              icon: BadgeCheck,
            },
            {
              pain: "“They cleaned around the mess.”",
              fix: "We clean + tidy in one visit",
              body: "Most cleaners only wipe surfaces. We also declutter and organise — wardrobes, cupboards, spare rooms — so the clean actually lasts past Tuesday.",
              icon: Package,
            },
          ].map((c, i) => (
            <div key={i} className={`reveal reveal-delay-${i + 1} lift overflow-hidden rounded-2xl border border-pine-900/10 bg-white shadow-card hover:border-clay-500/40`}>
              <div className="bg-sage-50 p-6">
                <div className="flex items-center gap-2 text-[12px] font-bold tracking-widest text-ink-soft uppercase">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-pine-950 text-white">
                    <X className="h-3.5 w-3.5" />
                  </span>
                  The complaint
                </div>
                <p className="font-display mt-2 text-[21px] leading-snug font-medium text-pine-950">{c.pain}</p>
              </div>
              <div className="p-6">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-clay-500 text-white">
                    <Check className="h-5 w-5" strokeWidth={3} />
                  </span>
                  <p className="text-[15px] font-bold text-pine-950">{c.fix}</p>
                </div>
                <p className="mt-3 text-[14.5px] leading-relaxed text-ink-soft">{c.body}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── Services ─────────────────────────── */}
      <section id="services" className="bg-sage-50 py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="reveal flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="text-[12.5px] font-bold tracking-[0.18em] text-clay-600 uppercase">What we do</p>
              <h2 className="font-display mt-3 text-[32px] leading-tight font-semibold text-pine-950 sm:text-[46px]">
                One team for the cleaning <em className="text-pine-600 not-italic underline decoration-honey-400 decoration-4 underline-offset-8">and</em> the tidying
              </h2>
            </div>
            <p className="max-w-md text-[15.5px] leading-relaxed text-ink-soft">
              Pick one service or combine them. Every job starts with photos and ends with a fixed price you approve — nothing vague.
            </p>
          </div>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((s, i) => (
              <article
                key={s.name}
                className={`reveal lift group relative overflow-hidden rounded-2xl border bg-white p-7 shadow-card ${
                  s.featured
                    ? "border-clay-500 ring-2 ring-clay-500/30 hover:border-clay-500"
                    : "border-pine-900/10 hover:border-clay-500/40"
                }`}
                style={{ transitionDelay: `${(i % 3) * 80}ms` }}
              >
                {s.featured && (
                  <span className="absolute top-5 right-5 rounded-full bg-honey-400 px-3 py-1 text-[11px] font-bold tracking-wide text-pine-950 uppercase">
                    Our difference
                  </span>
                )}
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-clay-500 text-white">
                  <s.icon className="h-6 w-6" />
                </span>
                <p className="mt-5 text-[11.5px] font-bold tracking-[0.14em] text-clay-600 uppercase">
                  {s.tag}
                </p>
                <h3 className="font-display mt-1 text-[24px] font-semibold text-pine-950">{s.name}</h3>
                <p className="mt-2 text-[14.5px] leading-relaxed text-ink-soft">{s.desc}</p>
                <ul className="mt-4 space-y-2">
                  {s.includes.map((inc) => (
                    <li key={inc} className="flex items-center gap-2 text-[13.5px] font-medium text-pine-900">
                      <Check className="h-4 w-4 text-clay-600" strokeWidth={3} /> {inc}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <div className="reveal lift mt-8 flex flex-col items-center justify-between gap-4 rounded-2xl border-2 border-dashed border-pine-900/20 bg-white p-6 shadow-card sm:flex-row sm:p-7">
            <div className="flex items-start gap-3">
              <Camera className="mt-0.5 h-6 w-6 shrink-0 text-clay-500" />
              <div>
                <p className="text-[16px] font-bold text-pine-950">Not sure which service you need? Send photos — we'll tell you honestly.</p>
                <p className="mt-1 text-[14px] leading-relaxed text-ink-soft">A 30-second video of the rooms beats three phone calls. Fixed quote within 24 hours, Mon–Sat.</p>
              </div>
            </div>
            <a
              href="#quote"
              onClick={() => onTrack("quote_view", "services_band")}
              className="btn-shift flex shrink-0 items-center gap-2 rounded-2xl bg-clay-500 px-6 py-3.5 text-[15px] font-bold text-white shadow-card hover:bg-clay-600"
            >
              Start my quote <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </section>

      {/* ── Proof ─────────────────────────── */}
      <section id="proof" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-24">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <div className="reveal">
            <p className="text-[12.5px] font-bold tracking-[0.18em] text-clay-600 uppercase">Real words, real neighbours</p>
            <h2 className="font-display mt-3 text-[32px] leading-tight font-semibold text-pine-950 sm:text-[44px]">Small team, honest reviews</h2>
            <p className="mt-4 text-[15.5px] leading-relaxed text-ink-soft">
              We're a local, owner-led business — not a big agency. Below is a genuine public recommendation. We're now collecting Google
              reviews from every job so you can judge us properly.
            </p>
            <div className="mt-6 grid grid-cols-2 gap-3">
              <div className="rounded-2xl border border-pine-900/10 bg-white p-5 text-center shadow-sm">
                <p className="font-display text-[30px] font-bold text-pine-950">1</p>
                <p className="text-[12.5px] font-semibold text-ink-soft">Nextdoor Fave from neighbours</p>
              </div>
              <div className="rounded-2xl border border-pine-900/10 bg-white p-5 text-center shadow-sm">
                <p className="font-display text-[30px] font-bold text-pine-950">6<span className="text-lg"> days</span></p>
                <p className="text-[12.5px] font-semibold text-ink-soft">Open Mon–Sat, 8am–8pm</p>
              </div>
            </div>
            <div className="mt-4 overflow-hidden rounded-2xl border border-pine-900/10 shadow-card">
              <img src={ROOM_IMG} alt="Bright, tidy living room after a reset clean" className="aspect-[16/9] w-full object-cover" loading="lazy" />
              <p className="bg-sage-100 px-4 py-2.5 text-[11.5px] text-ink-soft">Illustrative photo — see the hero slider for real job photos from our work.</p>
            </div>
          </div>
          <div className="space-y-4">
            <figure className="reveal lift rounded-2xl border border-pine-900/10 bg-white p-7 shadow-card sm:p-9">
              <div className="flex items-center gap-1">
                {Array(5)
                  .fill(0)
                  .map((_, i) => (
                    <Star key={i} className="h-4.5 w-4.5 fill-honey-400 text-honey-400" />
                  ))}
                <span className="ml-2 rounded-full bg-sage-100 px-2.5 py-0.5 text-[11px] font-bold tracking-wide text-pine-800 uppercase">Verified public review</span>
              </div>
              <blockquote className="font-display mt-4 text-[24px] leading-snug font-medium text-pine-950 sm:text-[28px]">
                “{BUSINESS.realReview.quote}”
              </blockquote>
              <figcaption className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-pine-900/10 pt-5">
                <div>
                  <p className="text-[15px] font-bold text-pine-950">{BUSINESS.realReview.author}</p>
                  <p className="text-[13px] text-ink-soft">{BUSINESS.realReview.context}</p>
                </div>
                <a
                  href={BUSINESS.socials.nextdoor}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => onTrack("proof_click", "nextdoor")}
                  className="btn-shift flex items-center gap-1.5 rounded-full bg-sage-100 px-4 py-2.5 text-[13.5px] font-semibold text-pine-900 hover:bg-sage-200"
                >
                  Read on Nextdoor <ArrowUpRight className="h-4 w-4" />
                </a>
              </figcaption>
            </figure>
            {[
              { name: "Your street could be next", note: "PLACEHOLDER — this space is reserved for your next Google review with your permission." },
              { name: "Before & after wall", note: "PLACEHOLDER — more real job photos from Bournemouth homes will appear here as the owner shares them." },
            ].map((p, i) => (
              <div
                key={i}
                className={`reveal rounded-2xl border-2 border-dashed border-pine-900/20 bg-white/60 p-6 ${i === 0 ? "reveal-delay-1" : "reveal-delay-2"}`}
              >
                <div className="flex items-start gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sage-100 text-pine-700">
                    {i === 0 ? <Heart className="h-5 w-5" /> : <Shirt className="h-5 w-5" />}
                  </span>
                  <div>
                    <p className="text-[15px] font-bold text-pine-950">{p.name}</p>
                    <p className="mt-1 text-[13.5px] leading-relaxed text-ink-soft">{p.note}</p>
                  </div>
                </div>
              </div>
            ))}
            <div className="reveal reveal-delay-2 flex items-center gap-3 rounded-2xl bg-honey-300/40 p-4 text-[13.5px] leading-relaxed text-pine-950">
              <AlertTriangle className="h-5 w-5 shrink-0 text-clay-600" />
              <p>
                <strong>Our honesty rule:</strong> we only show reviews we can link to. No stock testimonials, no paid stars — ever.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── Why us ─────────────────────────── */}
      <section className="bg-sage-50 py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="reveal mx-auto max-w-3xl text-center">
            <p className="text-[12.5px] font-bold tracking-[0.18em] text-clay-600 uppercase">Why neighbours pick us</p>
            <h2 className="font-display mt-3 text-[32px] leading-tight font-semibold text-pine-950 sm:text-[46px]">Not an agency. Not a stranger rota.</h2>
            <p className="mt-4 text-[16px] leading-relaxed text-ink-soft">
              You message Georgiana. Georgiana quotes, plans and stands behind the job. Simple as that.
            </p>
          </div>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { icon: MessageCircle, title: "You deal direct with the owner", body: "No call centre, no ticket queue. Message on WhatsApp and the person who replies is the person responsible for your clean." },
              { icon: Package, title: "Clean + tidy in one visit", body: "Cupboards, wardrobes, spare rooms and moves — organised with you, then cleaned. One booking, whole room reset." },
              { icon: CalendarCheck, title: "Same faces on repeat visits", body: "Regular weekly or fortnightly slots keep the same team, so your home is done your way without re-explaining." },
              { icon: Camera, title: "Fixed price from photos", body: "Send a quick video, get one fixed price within 24 hours (Mon–Sat). Agree it before we start. No meter running." },
              { icon: ThumbsUp, title: "No-judgement help for big messes", body: "Downsizing, busy family life, rooms that got away from you — we've seen it. Kind plan, steady progress, tidy that lasts." },
              { icon: ShieldCheck, title: "Clear terms before you book", body: "What's included, what costs extra, how keys work — all agreed in writing first. Ask us about insurance and we'll show proof." },
            ].map((f, i) => (
              <div key={i} className="reveal lift rounded-2xl border border-pine-900/10 bg-white p-6 shadow-card hover:border-clay-500/40" style={{ transitionDelay: `${(i % 3) * 80}ms` }}>
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-clay-500 text-white">
                  <f.icon className="h-5.5 w-5.5" />
                </span>
                <h3 className="mt-4 text-[17px] font-bold text-pine-950">{f.title}</h3>
                <p className="mt-2 text-[14px] leading-relaxed text-ink-soft">{f.body}</p>
              </div>
            ))}
          </div>
          <div className="reveal lift mt-8 grid gap-5 rounded-2xl border border-pine-900/10 bg-white p-6 shadow-card sm:p-8 lg:grid-cols-[1fr_320px] lg:items-center">
            <div className="flex items-start gap-4">
              <img src={DETAIL_IMG} alt="Close-up of a detailed kitchen cabinet clean" className="hidden h-28 w-24 shrink-0 rounded-2xl object-cover sm:block" loading="lazy" />
              <div>
                <p className="font-display text-[22px] leading-snug font-semibold text-pine-950">“Your home should be the antidote of stress, not the cause of it.”</p>
                <p className="mt-2 text-[14px] text-ink-soft">— Georgiana Viarba, founder of The Clean and Tidy Space, Bournemouth</p>
              </div>
            </div>
            <a
              href="#quote"
              onClick={() => onTrack("quote_view", "whyus")}
              className="btn-shift flex items-center justify-center gap-2 rounded-2xl bg-clay-500 px-6 py-4 text-[15.5px] font-bold text-white shadow-pop hover:bg-clay-600"
            >
              Meet us with a quote <ArrowRight className="h-5 w-5" />
            </a>
          </div>
        </div>
      </section>

      {/* ── How it works ─────────────────────────── */}
      <section id="how" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-24">
        <div className="reveal mx-auto max-w-2xl text-center">
          <p className="text-[12.5px] font-bold tracking-[0.18em] text-clay-600 uppercase">Easy as 1-2-3</p>
          <h2 className="font-display mt-3 text-[32px] leading-tight font-semibold text-pine-950 sm:text-[46px]">From messy to managed in 3 steps</h2>
          <p className="mt-4 text-[16px] leading-relaxed text-ink-soft">
            No phone tag, no pushy sales calls, no mystery pricing. Here is the whole journey — start to spotless.
          </p>
        </div>
        <div className="relative mt-12">
          <div aria-hidden className="absolute top-[52px] right-[18%] left-[18%] hidden border-t-[3px] border-dashed border-pine-900/20 md:block" />
          <ol className="relative grid gap-8 md:grid-cols-3 md:gap-5">
            {[
              {
                n: "1",
                t: "Send photos + postcode",
                time: "≈ 1 minute",
                d: "Use the quote form below or WhatsApp us direct. A 30-second video of each room plus your postcode is everything we need — and tell us the date you're hoping for.",
                chips: ["30-second room video", "Your postcode", "Your ideal date"],
                icon: Camera,
              },
              {
                n: "2",
                t: "Get your fixed quote",
                time: "Within 24 hrs",
                d: "We reply within 24 hours, Monday to Saturday, with one fixed price, exactly what's included, and the next open slots. You approve it before anything is booked — no obligation.",
                chips: ["One fixed price", "What's included", "Next open slots"],
                icon: BadgeCheck,
              },
              {
                n: "3",
                t: "We clean, tidy & reset",
                time: "Booked day",
                d: "We arrive on time, work through the agreed checklist, and message you when we're done. If anything isn't right, our 48-hour fix promise covers you.",
                chips: ["On-time arrival", "Agreed checklist", "Done message"],
                icon: Sparkles },
            ].map((s, i) => (
              <li key={s.n} className={`reveal reveal-delay-${i + 1} lift relative rounded-2xl border border-pine-900/10 bg-white p-7 shadow-card hover:border-clay-500/40`}>
                <div className="flex items-center gap-3.5">
                  <span className="font-display flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-honey-400 text-[22px] font-bold text-pine-950 shadow-card">
                    {s.n}
                  </span>
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-clay-500 text-white">
                    <s.icon className="h-6 w-6" />
                  </span>
                  <span className="ml-auto shrink-0 rounded-full bg-sage-100 px-3 py-1.5 text-[12px] font-bold whitespace-nowrap text-pine-800">
                    {s.time}
                  </span>
                </div>
                <h3 className="mt-5 text-[19px] font-bold text-pine-950">
                  <span className="text-pine-600">Step {s.n} — </span>
                  {s.t}
                </h3>
                <p className="mt-2 text-[14.5px] leading-relaxed text-ink-soft">{s.d}</p>
                <ul className="mt-4 space-y-2 border-t-2 border-dashed border-pine-900/10 pt-4">
                  {s.chips.map((chip) => (
                    <li key={chip} className="flex items-center gap-2 text-[13.5px] font-semibold text-pine-900">
                      <Check className="h-4 w-4 shrink-0 text-clay-600" strokeWidth={3} /> {chip}
                    </li>
                  ))}
                </ul>
                {i < 2 && (
                  <span aria-hidden className="absolute -bottom-[18px] left-1/2 z-10 flex h-9 w-9 -translate-x-1/2 items-center justify-center rounded-full bg-pine-900 text-honey-300 shadow-card md:hidden">
                    <ChevronDown className="h-5 w-5" />
                  </span>
                )}
              </li>
            ))}
          </ol>
        </div>
        <div className="reveal lift mt-8 grid gap-5 rounded-2xl border border-pine-900/10 bg-sage-50 p-6 shadow-card sm:p-8 lg:grid-cols-[1fr_auto] lg:items-center">
          <div className="flex items-start gap-4">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-clay-500 text-white">
              <Check className="h-6 w-6" strokeWidth={3} />
            </span>
            <div>
              <p className="text-[17px] font-bold text-pine-950">And after step 3? You're covered.</p>
              <p className="mt-1 text-[14px] leading-relaxed text-ink-soft">
                Done-message with photos on request • 48-hour fix promise • receipt plus one-tap rebooking for regulars.
              </p>
            </div>
          </div>
          <div className="flex flex-col gap-2.5 sm:flex-row lg:flex-col xl:flex-row">
            <a
              href="#quote"
              onClick={() => onTrack("quote_view", "how_cta")}
              className="btn-shift flex items-center justify-center gap-2 rounded-2xl bg-clay-500 px-6 py-3.5 text-[15px] font-bold whitespace-nowrap text-white shadow-card hover:bg-clay-600"
            >
              Start step 1 <ArrowRight className="h-4.5 w-4.5" />
            </a>
            <a
              href={whatsappMsg()}
              target="_blank"
              rel="noreferrer"
              onClick={() => onTrack("whatsapp_click", "how_cta")}
              className="btn-shift flex items-center justify-center gap-2 rounded-2xl border-2 border-pine-900/20 bg-white px-6 py-3 text-[15px] font-bold whitespace-nowrap text-pine-900 hover:border-clay-500 hover:text-clay-600"
            >
              <MessageCircle className="h-4.5 w-4.5" /> WhatsApp us
            </a>
          </div>
        </div>
      </section>

      {/* ── Risk reversal ─────────────────────────── */}
      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:pb-24">
        <div className="reveal ticket-edge relative overflow-hidden rounded-2xl bg-gradient-to-br from-clay-500 to-clay-600 p-8 text-white shadow-soft sm:p-12">
          <div className="pointer-events-none absolute -top-20 -right-20 h-64 w-64 rounded-full bg-white/15 blur-2xl" />
          <div className="relative grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
            <div>
              <p className="inline-flex items-center gap-2 rounded-full bg-black/15 px-4 py-1.5 text-[12px] font-bold tracking-widest uppercase">
                <ShieldCheck className="h-4 w-4" /> Our 48-hour fix promise
              </p>
              <h2 className="font-display mt-4 text-[30px] leading-tight font-semibold sm:text-[42px]">
                If we miss anything, we come back and fix it free.
              </h2>
              <ul className="mt-5 space-y-2.5 text-[15px] font-medium">
                {["Send a photo within 48 hours of the clean", "We return and put it right at no extra cost", "Terms agreed in writing before we start — no small print"].map((t) => (
                  <li key={t} className="flex items-start gap-2.5">
                    <Check className="mt-0.5 h-5 w-5 shrink-0" strokeWidth={3} /> {t}
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-[12px] text-white/85">Final written terms confirmed at quote. Owner sign-off pending before launch — see strategy brief.</p>
            </div>
            <div className="flex flex-col gap-3 lg:w-72">
              <a
                href="#quote"
                onClick={() => onTrack("quote_view", "guarantee")}
                className="btn-shift flex items-center justify-center gap-2 rounded-2xl bg-white px-6 py-4 text-[16px] font-bold text-clay-600 hover:bg-cream"
              >
                Claim my free quote <ArrowRight className="h-5 w-5" />
              </a>
              <a
                href={BUSINESS.phoneHref}
                onClick={() => onTrack("call_click", "guarantee")}
                className="btn-shift flex items-center justify-center gap-2 rounded-2xl border-2 border-white/60 px-6 py-[14px] text-[16px] font-bold text-white hover:bg-white/10"
              >
                <Phone className="h-5 w-5" /> {BUSINESS.phoneDisplay}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ── FAQ ─────────────────────────── */}
      <section id="faq" className="bg-sage-50 py-16 lg:py-24">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.85fr_1.15fr]">
          <div className="reveal">
            <p className="text-[12.5px] font-bold tracking-[0.18em] text-clay-600 uppercase">Questions, answered</p>
            <h2 className="font-display mt-3 text-[32px] leading-tight font-semibold text-pine-950 sm:text-[44px]">Everything Bournemouth asks before booking</h2>
            <p className="mt-4 text-[15.5px] leading-relaxed text-ink-soft">Still unsure? Message us — a real person replies Mon–Sat.</p>
            <div className="mt-6 overflow-hidden rounded-2xl border border-pine-900/10 shadow-card">
              <img src={KITCHEN_IMG} alt="Detailed kitchen clean in progress" className="aspect-[4/3] w-full object-cover" loading="lazy" />
            </div>
          </div>
          <div className="space-y-3">
            {FAQS.map((f, i) => {
              const open = openFaq === i;
              return (
                <div
                  key={i}
                  data-open={open}
                  className={`faq-item reveal rounded-2xl border bg-white transition ${open ? "border-pine-900/20 shadow-card" : "border-pine-900/10 hover:border-pine-900/25"}`}
                >
                  <button
                    onClick={() => {
                      setOpenFaq(open ? null : i);
                      onTrack("faq_open", f.q);
                    }}
                    className="flex w-full items-center justify-between gap-4 p-5 text-left"
                    aria-expanded={open}
                  >
                    <span className="text-[15.5px] font-bold text-pine-950">{f.q}</span>
                    <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition ${open ? "rotate-180 bg-clay-500 text-white" : "bg-sage-100 text-pine-900"}`}>
                      <ChevronDown className="h-4.5 w-4.5" />
                    </span>
                  </button>
                  <div className="faq-answer">
                    <div className="faq-inner">
                      <p className="px-5 pb-5 text-[14.5px] leading-relaxed text-ink-soft">{f.a}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── Quote form ─────────────────────────── */}
      <section id="quote" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-24">
        <div className="reveal lift grid overflow-hidden rounded-2xl border border-pine-900/10 bg-white shadow-soft lg:grid-cols-[1fr_1fr]">
          <div className="bg-sage-50 p-8 sm:p-12">
            <p className="text-[12.5px] font-bold tracking-[0.18em] text-clay-600 uppercase">Get your fixed quote</p>
            <h2 className="font-display mt-3 text-[32px] leading-tight font-semibold text-pine-950 sm:text-[44px]">Tell us about your home. We'll do the rest.</h2>
            <ul className="mt-6 space-y-4">
              {[
                { icon: Timer, t: "Reply within 24 hours", d: "Monday to Saturday. Often much faster on WhatsApp." },
                { icon: Camera, t: "Photos = accurate price", d: "After you send this form, we'll ask for a quick video on WhatsApp." },
                { icon: Phone, t: "Prefer to talk?", d: `Call or WhatsApp ${BUSINESS.phoneDisplay} — you'll reach Georgiana direct.` },
              ].map((r) => (
                <li key={r.t} className="flex gap-3.5">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-clay-500 text-white">
                    <r.icon className="h-5.5 w-5.5" />
                  </span>
                  <div>
                    <p className="text-[15.5px] font-bold text-pine-950">{r.t}</p>
                    <p className="text-[14px] leading-relaxed text-ink-soft">{r.d}</p>
                  </div>
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-2.5">
              <a href={BUSINESS.socials.instagram} target="_blank" rel="noreferrer" onClick={() => onTrack("social_click", "instagram")} className="btn-shift flex items-center gap-2 rounded-full border border-pine-900/10 bg-white px-4 py-2.5 text-[13.5px] font-semibold text-pine-900 hover:border-clay-500 hover:text-clay-600">
                <InstagramIcon /> Instagram
              </a>
              <a href={BUSINESS.socials.facebook} target="_blank" rel="noreferrer" onClick={() => onTrack("social_click", "facebook")} className="btn-shift flex items-center gap-2 rounded-full border border-pine-900/10 bg-white px-4 py-2.5 text-[13.5px] font-semibold text-pine-900 hover:border-clay-500 hover:text-clay-600">
                <FacebookIcon /> Facebook
              </a>
              <a href={BUSINESS.socials.nextdoor} target="_blank" rel="noreferrer" onClick={() => onTrack("social_click", "nextdoor")} className="btn-shift flex items-center gap-2 rounded-full border border-pine-900/10 bg-white px-4 py-2.5 text-[13.5px] font-semibold text-pine-900 hover:border-clay-500 hover:text-clay-600">
                <Heart className="h-4 w-4" /> Nextdoor
              </a>
            </div>
          </div>
          <div className="bg-white p-8 text-ink sm:p-12">
            {!sent ? (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label htmlFor="q-name" className="mb-1.5 block text-[13.5px] font-bold text-pine-950">Your name</label>
                  <input
                    id="q-name"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="e.g. Sarah"
                    className="w-full rounded-xl border-2 border-pine-900/15 bg-sage-50 px-4 py-3.5 text-[15px] outline-none placeholder:text-ink-soft/50 focus:border-clay-500"
                  />
                </div>
                <div>
                  <label htmlFor="q-phone" className="mb-1.5 block text-[13.5px] font-bold text-pine-950">Mobile / WhatsApp number</label>
                  <input
                    id="q-phone"
                    required
                    type="tel"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder="e.g. 07700 900000"
                    className="w-full rounded-xl border-2 border-pine-900/15 bg-sage-50 px-4 py-3.5 text-[15px] outline-none placeholder:text-ink-soft/50 focus:border-clay-500"
                  />
                </div>
                <div>
                  <label htmlFor="q-service" className="mb-1.5 block text-[13.5px] font-bold text-pine-950">What do you need?</label>
                  <select
                    id="q-service"
                    value={form.service}
                    onChange={(e) => setForm({ ...form, service: e.target.value })}
                    className="w-full rounded-xl border-2 border-pine-900/15 bg-sage-50 px-4 py-3.5 text-[15px] outline-none focus:border-clay-500"
                  >
                    {["Regular home cleaning", "One-off / deep reset", "End of tenancy clean", "Declutter & organise", "Move / downsize help", "Airbnb turnover", "Office cleaning", "Carpet & upholstery clean", "Something else"].map((s) => (
                      <option key={s}>{s}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor="q-details" className="mb-1.5 block text-[13.5px] font-bold text-pine-950">Postcode + a line about the job</label>
                  <textarea
                    id="q-details"
                    required
                    rows={3}
                    value={form.details}
                    onChange={(e) => setForm({ ...form, details: e.target.value })}
                    placeholder="e.g. BH5 — 2-bed flat, fortnightly clean + spare room sort"
                    className="w-full resize-none rounded-xl border-2 border-pine-900/15 bg-sage-50 px-4 py-3.5 text-[15px] outline-none placeholder:text-ink-soft/50 focus:border-clay-500"
                  />
                </div>
                <button
                  type="submit"
                  className="btn-shift group flex w-full items-center justify-center gap-2 rounded-2xl bg-clay-500 px-6 py-4 text-[16.5px] font-bold text-white shadow-pop hover:bg-clay-600"
                >
                  Send my quote request
                  <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
                </button>
                <p className="text-center text-[12.5px] leading-relaxed text-ink-soft">
                  Sends via WhatsApp to Georgiana — no account, no spam. Prefer email?{" "}
                  <a href={BUSINESS.emailHref} onClick={() => onTrack("email_click", "quote")} className="font-semibold text-clay-600 underline underline-offset-2 hover:text-clay-500">
                    {BUSINESS.email}
                  </a>
                </p>
              </form>
            ) : (
              <div className="flex h-full min-h-[380px] flex-col items-center justify-center text-center">
                <span className="flex h-16 w-16 items-center justify-center rounded-full bg-sage-100 text-clay-600">
                  <Check className="h-8 w-8" strokeWidth={3} />
                </span>
                <h3 className="font-display mt-5 text-[28px] font-semibold text-pine-950">Request sent — nice one{form.name ? `, ${form.name.split(" ")[0]}` : ""}.</h3>
                <p className="mt-2 max-w-sm text-[15px] leading-relaxed text-ink-soft">
                  WhatsApp should have opened with your message. Just press send there, then add a quick video of the rooms for the fastest fixed quote.
                </p>
                <div className="mt-6 flex flex-col gap-2.5 sm:flex-row">
                  <a
                    href={whatsappMsg(`Hi Georgiana! I'm ${form.name}. Following up on my quote for ${form.service}.`)}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-shift flex items-center justify-center gap-2 rounded-2xl bg-clay-500 px-6 py-3.5 text-[15px] font-bold text-white shadow-card hover:bg-clay-600"
                  >
                    <MessageCircle className="h-5 w-5" /> Open WhatsApp again
                  </a>
                  <button
                    onClick={() => {
                      setSent(false);
                      setForm({ name: "", phone: "", service: "Regular home cleaning", details: "" });
                    }}
                    className="btn-shift rounded-2xl border-2 border-pine-900/15 bg-white px-6 py-3.5 text-[15px] font-bold text-pine-900 hover:border-clay-500 hover:text-clay-600"
                  >
                    Start over
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ── Final CTA / NAP ─────────────────────────── */}
      <section className="border-t border-pine-900/10 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
          <div className="grid gap-10 md:grid-cols-3">
            <div className="reveal">
              <div className="flex items-center gap-3">
                <img
                  src={brandLogo}
                  alt="The Clean and Tidy Space — gold house logo"
                  className="h-12 w-12 rounded-2xl border border-pine-900/10 bg-white object-contain p-1"
                />
                <p className="font-display text-[20px] font-semibold text-pine-950">The Clean and Tidy Space</p>
              </div>
              <p className="mt-3 text-[14.5px] leading-relaxed text-ink-soft">
                Cleaning, tidying and organising for Bournemouth homes — run by Georgiana Viarba.
              </p>
              <div className="mt-4 space-y-2 text-[14.5px] font-semibold">
                <a href={BUSINESS.phoneHref} onClick={() => onTrack("call_click", "footer")} className="flex items-center gap-2 text-pine-900 hover:text-clay-600 hover:underline">
                  <Phone className="h-4 w-4" /> {BUSINESS.phoneDisplay}
                </a>
                <a href={BUSINESS.emailHref} onClick={() => onTrack("email_click", "footer")} className="flex items-center gap-2 text-pine-900 hover:text-clay-600 hover:underline">
                  <Mail className="h-4 w-4" /> {BUSINESS.email}
                </a>
                <p className="flex items-center gap-2 text-ink-soft">
                  <MapPin className="h-4 w-4" /> Bournemouth, England
                </p>
                <p className="flex items-center gap-2 text-ink-soft">
                  <Clock className="h-4 w-4" /> Mon–Sat 8am–8pm • Sun closed
                </p>
              </div>
            </div>
            <div className="reveal reveal-delay-1">
              <p className="text-[12.5px] font-bold tracking-[0.16em] text-pine-900 uppercase">Areas we help</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {["Bournemouth", "Poole", "Christchurch", "Southbourne", "Boscombe", "Winton", "Charminster", "Westbourne"].map((a) => (
                  <span key={a} className="rounded-full bg-sage-100 px-3.5 py-1.5 text-[13px] font-semibold text-pine-900">
                    {a}
                  </span>
                ))}
              </div>
              <p className="mt-3 text-[12.5px] leading-relaxed text-ink-soft">Outside these? Ask anyway — if we can't help, we'll say so fast.</p>
            </div>
            <div className="reveal reveal-delay-2">
              <p className="text-[12.5px] font-bold tracking-[0.16em] text-pine-900 uppercase">Ready when you are</p>
              <p className="mt-3 text-[14.5px] leading-relaxed text-ink-soft">Fixed quote within 24 hours, Mon–Sat. No pushy sales — just a clear price.</p>
              <div className="mt-4 flex flex-col gap-2.5">
                <a href="#quote" onClick={() => onTrack("quote_view", "footer")} className="btn-shift flex items-center justify-center gap-2 rounded-2xl bg-clay-500 px-6 py-3.5 text-[15px] font-bold text-white shadow-card hover:bg-clay-600">
                  Get a Free Quote <ArrowRight className="h-4 w-4" />
                </a>
                <a href={whatsappMsg()} target="_blank" rel="noreferrer" onClick={() => onTrack("whatsapp_click", "footer")} className="btn-shift flex items-center justify-center gap-2 rounded-2xl border-2 border-pine-900 bg-white px-6 py-3 text-[15px] font-bold text-pine-900 hover:border-clay-500 hover:bg-clay-500 hover:text-white">
                  <MessageCircle className="h-4 w-4" /> WhatsApp Georgiana
                </a>
              </div>
            </div>
          </div>
          <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-pine-900/10 pt-6 text-[12px] leading-relaxed text-ink-soft sm:flex-row">
            <p>© {new Date().getFullYear()} The Clean and Tidy Space • Bournemouth • Hero photos are real jobs by the business (via Nextdoor); other lifestyle photos are illustrative stock.</p>
            <button onClick={onOpenBrief} className="underline underline-offset-4 hover:text-pine-900">
              View owner strategy brief
            </button>
          </div>
        </div>
      </section>

      {/* ── Sticky mobile bar ─────────────────────────── */}
      <div className="fixed inset-x-0 bottom-0 z-50 border-t border-pine-900/10 bg-white/95 p-3 backdrop-blur-xl md:hidden" style={{ paddingBottom: "max(0.75rem, env(safe-area-inset-bottom))" }}>
        <div className="grid grid-cols-2 gap-2.5">
          <a
            href={BUSINESS.phoneHref}
            onClick={() => onTrack("call_click", "sticky")}
            className="btn-shift flex items-center justify-center gap-2 rounded-xl border-2 border-pine-900 py-3 text-[15px] font-bold text-pine-900"
          >
            <Phone className="h-4.5 w-4.5" /> Call
          </a>
          <a
            href="#quote"
            onClick={() => onTrack("quote_view", "sticky")}
            className="btn-shift flex items-center justify-center gap-2 rounded-xl bg-clay-500 py-3 text-[15px] font-bold text-white shadow-pop hover:bg-clay-600"
          >
            Get quote <ArrowRight className="h-4.5 w-4.5" />
          </a>
        </div>
      </div>
      <div className="h-[76px] md:hidden" />
    </div>
  );
}
