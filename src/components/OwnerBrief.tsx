import { useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  AlertTriangle,
  BadgeCheck,
  Check,
  CircleHelp,
  ClipboardList,
  Crosshair,
  ExternalLink,
  FileText,
  FlaskConical,
  Gauge,
  Search,
  ShieldCheck,
  Swords,
  Target,
  TriangleAlert,
  TrendingUp,
} from "lucide-react";
import { BUSINESS, COMPETITORS, PAIN_POINTS, FIVE_STAR_LANGUAGE, UNKNOWNS_CHECKLIST, AB_TESTS, type SourcedFact } from "../data/business";
import brandLogo from "../assets/brand/logo-trimmed.jpg";

interface Props {
  onBack: () => void;
  events: Record<string, number>;
}

function Label({ label }: { label: SourcedFact["label"] }) {
  const styles =
    label === "VERIFIED"
      ? "bg-emerald-100 text-emerald-800 border-emerald-300"
      : label === "INFERRED"
        ? "bg-amber-100 text-amber-900 border-amber-300"
        : "bg-red-50 text-red-800 border-red-200";
  return (
    <span className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[10.5px] font-bold tracking-wide ${styles}`}>
      {label === "VERIFIED" ? <BadgeCheck className="h-3 w-3" /> : label === "INFERRED" ? <CircleHelp className="h-3 w-3" /> : <TriangleAlert className="h-3 w-3" />}
      {label}
    </span>
  );
}

function FactRow({ title, fact }: { title: string; fact: SourcedFact }) {
  return (
    <div className="rounded-2xl border border-pine-900/10 bg-white p-4">
      <div className="flex items-start justify-between gap-2">
        <p className="text-[12px] font-bold tracking-wider text-ink-soft uppercase">{title}</p>
        <Label label={fact.label} />
      </div>
      <p className="mt-1.5 text-[14.5px] font-semibold text-pine-950">{fact.value}</p>
      {fact.note && <p className="mt-1 text-[12.5px] leading-relaxed text-ink-soft">{fact.note}</p>}
      {fact.source && (
        <a href={fact.source} target="_blank" rel="noreferrer" className="mt-1.5 inline-flex items-center gap-1 text-[12px] font-semibold text-pine-700 underline underline-offset-2 hover:text-pine-900">
          {fact.source.replace("https://", "").slice(0, 52)}… <ExternalLink className="h-3 w-3" />
        </a>
      )}
    </div>
  );
}

const TABS = [
  { id: "audit", label: "1 • Brand audit", icon: Search },
  { id: "competitors", label: "2 • Competitors", icon: Swords },
  { id: "positioning", label: "3 • Positioning", icon: Crosshair },
  { id: "checklist", label: "4 • Launch checklist", icon: ClipboardList },
  { id: "tests", label: "5 • Tests & tracking", icon: FlaskConical },
  { id: "summary", label: "Strategy brief", icon: FileText },
] as const;

type TabId = (typeof TABS)[number]["id"];

export default function OwnerBrief({ onBack, events }: Props) {
  const [tab, setTab] = useState<TabId>("audit");
  const [checked, setChecked] = useState<Record<number, boolean>>({});
  const [approved, setApproved] = useState(false);

  const toggle = (i: number) => setChecked((c) => ({ ...c, [i]: !c[i] }));
  const doneCount = Object.values(checked).filter(Boolean).length;

  return (
    <div className="min-h-screen bg-pine-950 text-white">
      {/* header */}
      <div className="sticky top-0 z-50 border-b border-white/10 bg-pine-950/95 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3.5 sm:px-6">
          <button onClick={onBack} className="flex items-center gap-2 rounded-full bg-white/10 px-4 py-2.5 text-[13.5px] font-semibold transition hover:bg-white/20">
            <ArrowLeft className="h-4 w-4" /> Back to landing page
          </button>
          <p className="hidden text-[13px] text-white/60 sm:block">Stages 1–3 brief + Stage 5 deliverables • For owner eyes only</p>
          <span className="rounded-full bg-honey-400 px-3.5 py-1.5 text-[12px] font-bold text-pine-950">CHECKPOINT — approval needed</span>
        </div>
        <div className="mx-auto flex max-w-7xl gap-2 overflow-x-auto px-4 pb-3 sm:px-6">
          {TABS.map((t) => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={`flex shrink-0 items-center gap-2 rounded-full px-4 py-2.5 text-[13px] font-bold whitespace-nowrap transition ${
                tab === t.id ? "bg-white text-pine-950" : "bg-white/10 text-white/75 hover:bg-white/20 hover:text-white"
              }`}
            >
              <t.icon className="h-4 w-4" /> {t.label}
            </button>
          ))}
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:py-14">
        {/* ═══ TAB: AUDIT ═══ */}
        {tab === "audit" && (
          <div className="space-y-8">
            <div>
              <p className="text-[12px] font-bold tracking-[0.2em] text-honey-300 uppercase">Stage 1 — Business & brand audit</p>
              <h1 className="font-display mt-2 text-[32px] leading-tight font-semibold sm:text-[46px]">
                The Clean and Tidy Space: what we verified
              </h1>
              <p className="mt-3 max-w-3xl text-[15px] leading-relaxed text-white/70">
                Industry: <strong className="text-white">residential cleaning + home organising/decluttering</strong> with light commercial
                (office) and Airbnb turnovers — a boutique owner-led service in Bournemouth, not a volume agency. Every claim below is
                labelled per ground rules. Nothing is invented.
              </p>
            </div>

            <div className="flex flex-col items-start gap-5 rounded-[24px] bg-white p-5 text-ink sm:flex-row sm:items-center">
              <img src={brandLogo} alt="Retrieved brand logo of The Clean and Tidy Space" className="h-28 w-auto shrink-0 rounded-2xl border border-pine-900/10 object-contain" />
              <div>
                <p className="text-[12px] font-bold tracking-wider text-ink-soft uppercase">Retrieved brand logo [VERIFIED]</p>
                <p className="mt-1 text-[14.5px] font-semibold text-pine-950">
                  Actual logo file from the Nextdoor business page — now used in the header, footer, hero card and favicon.
                </p>
                <div className="mt-2.5 flex flex-wrap items-center gap-2">
                  <span className="flex items-center gap-1.5 rounded-full bg-cream px-3 py-1.5 text-[12px] font-bold text-pine-950">
                    <span className="h-4 w-4 rounded-full border border-black/10" style={{ background: "#D89D35" }} /> Gold #D89D35
                  </span>
                  <span className="flex items-center gap-1.5 rounded-full bg-cream px-3 py-1.5 text-[12px] font-bold text-pine-950">
                    <span className="h-4 w-4 rounded-full border border-black/10" style={{ background: "#0071BD" }} /> Blue #0071BD
                  </span>
                  <a href="https://nextdoor.co.uk/pages/the-clean-and-tidy-space/photos/" target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-[12px] font-semibold text-pine-700 underline underline-offset-2">
                    source <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              </div>
            </div>

            <div className="grid gap-4 text-ink md:grid-cols-2 lg:grid-cols-3">
              <FactRow title="Owner" fact={BUSINESS.owner} />
              <FactRow title="Current tagline (exact)" fact={BUSINESS.tagline} />
              <FactRow title="Facebook positioning (exact)" fact={BUSINESS.facebookLine} />
              <FactRow title="Phone / WhatsApp" fact={BUSINESS.phoneFact} />
              <FactRow title="Hours" fact={BUSINESS.hours} />
              <FactRow title="Service city" fact={BUSINESS.city} />
              <FactRow title="London coverage?" fact={BUSINESS.londonService} />
              <FactRow title="Wider area (inferred)" fact={BUSINESS.inferredArea} />
              <FactRow title="Years active" fact={BUSINESS.yearsInBusiness} />
              <FactRow title="Logo file" fact={BUSINESS.logo} />
              <FactRow title="Brand colours" fact={BUSINESS.brandColors} />
              <FactRow title="Pricing" fact={BUSINESS.pricing} />
              <FactRow title="Insurance" fact={BUSINESS.insurance} />
              <FactRow title="Guarantee" fact={BUSINESS.guarantee} />
              <FactRow title="Street address" fact={BUSINESS.address} />
            </div>

            <div className="rounded-[24px] border border-white/12 bg-white/[0.05] p-6 sm:p-8">
              <h2 className="font-display text-[22px] font-semibold">Verified services (from Nextdoor + Facebook)</h2>
              <div className="mt-4 grid gap-3 md:grid-cols-2">
                {BUSINESS.services.map((s, i) => (
                  <div key={i} className="flex items-start gap-3 rounded-2xl bg-white/[0.06] p-4">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-emerald-400/20 text-emerald-300">
                      <Check className="h-4.5 w-4.5" strokeWidth={3} />
                    </span>
                    <div>
                      <p className="text-[14px] font-semibold">{s.value}</p>
                      <div className="mt-1.5 flex flex-wrap items-center gap-2">
                        <Label label={s.label} />
                        {s.source && (
                          <a href={s.source} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-[11.5px] text-white/60 underline underline-offset-2 hover:text-white">
                            source <ExternalLink className="h-3 w-3" />
                          </a>
                        )}
                      </div>
                      {s.note && <p className="mt-1 text-[12px] text-white/60">{s.note}</p>}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-[24px] border border-white/12 bg-white/[0.05] p-6 sm:p-8">
              <div className="flex items-center gap-3">
                <Gauge className="h-6 w-6 text-honey-300" />
                <h2 className="font-display text-[22px] font-semibold">Current presence — conversion audit (no website exists)</h2>
              </div>
              <p className="mt-2 text-[14px] text-white/65">
                Client has <strong className="text-white">no website and no findable Google Business Profile</strong> — the audit below
                covers the Facebook + Instagram + Nextdoor footprint, ranked by likely revenue impact.
              </p>
              <ol className="mt-5 space-y-3">
                {[
                  ["#1 — Invisible where money is searched", "No owned page ranking for “cleaners in Bournemouth”. All demand flows to OneCall (139 reviews), Toughmuck (402), Revive. Every week without a page + GBP is lost quote requests."],
                  ["#2 — No frictionless quote path", "Prospects must DM and wait with no structure. No 4-field form, no photo-quote prompt, no response-time promise. Each extra step loses ~20–30% (estimate — see tracking tab)."],
                  ["#3 — Proof gap: 1 Fave vs 40–400 reviews", "One Nextdoor Fave + one written recommendation vs competitors' double/triple-digit Google counts. Comparison shoppers bounce in seconds."],
                  ["#4 — Zero pricing signal", "Competitors publish £22/hr, £25/room, £44–£66 bands. With no numbers at all, price-anxious visitors assume ‘expensive’ and leave. Fixed-quote model fixes this without publishing rates."],
                  ["#5 — Split identity: Bournemouth vs London", "Brief names both cities; only Bournemouth is verified. Advertising London unconfirmed risks wasted ad spend + bad reviews from uncovered jobs."],
                ].map(([t, d]) => (
                  <li key={t} className="rounded-2xl bg-white/[0.06] p-5">
                    <p className="text-[15px] font-bold text-honey-300">{t}</p>
                    <p className="mt-1 text-[14px] leading-relaxed text-white/75">{d}</p>
                  </li>
                ))}
              </ol>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <div className="rounded-[24px] bg-emerald-400/10 p-6">
                <h3 className="text-[15px] font-bold text-emerald-300">Proof assets on file (real)</h3>
                <ul className="mt-3 space-y-2 text-[14px] text-white/80">
                  <li>• Nextdoor: 1 Fave + 1 written recommendation (J.T., Poole, Aug 2021)</li>
                  <li>• “Team is growing” + office service added Feb 2023 (growth signal)</li>
                  <li>• Direct owner contact (WhatsApp) — trust advantage over agencies</li>
                  <li>• Actual logo + 3 real job photos + service flyers retrieved from Nextdoor — used across the page</li>
                </ul>
              </div>
              <div className="rounded-[24px] bg-red-400/10 p-6">
                <h3 className="text-[15px] font-bold text-red-300">Explicitly NOT claimed (no proof found)</h3>
                <ul className="mt-3 space-y-2 text-[14px] text-white/80">
                  <li>• No star rating, review count, years-in-business figure, awards</li>
                  <li>• No licence number (note: UK domestic cleaners need none — but insurance proof still required)</li>
                  <li>• No prices, no written guarantee, no insurance docs on file (logo + brand colours now VERIFIED)</li>
                </ul>
              </div>
            </div>
          </div>
        )}

        {/* ═══ TAB: COMPETITORS ═══ */}
        {tab === "competitors" && (
          <div className="space-y-8">
            <div>
              <p className="text-[12px] font-bold tracking-[0.2em] text-honey-300 uppercase">Stage 2 — Competitor analysis</p>
              <h1 className="font-display mt-2 text-[32px] leading-tight font-semibold sm:text-[46px]">5 direct competitors, Bournemouth</h1>
              <p className="mt-3 max-w-3xl text-[15px] leading-relaxed text-white/70">
                <strong className="text-white">How chosen:</strong> “[service] Bournemouth” searches across Google-style ranking pages
                (topratedhousecleaners.co.uk, bournemouthfinder.co.uk) + Checkatrade + brand-site fetches, ranked by review volume ×
                rating × listing visibility. These are who a “cleaners in Bournemouth” searcher actually compares you against.
              </p>
            </div>
            <div className="space-y-4">
              {COMPETITORS.map((c, i) => (
                <article key={c.name} className="overflow-hidden rounded-[24px] border border-white/12 bg-white/[0.05]">
                  <div className="flex flex-col gap-3 border-b border-white/10 p-6 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <p className="text-[11.5px] font-bold tracking-widest text-honey-300 uppercase">Competitor {i + 1}</p>
                      <h2 className="font-display mt-1 text-[24px] font-semibold">{c.name}</h2>
                      <a href={c.url} target="_blank" rel="noreferrer" className="mt-1 inline-flex items-center gap-1 text-[13px] text-white/60 underline underline-offset-2 hover:text-white">
                        {c.url} <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    </div>
                    <div className="flex shrink-0 gap-2.5">
                      <span className="rounded-2xl bg-white px-4 py-2.5 text-center">
                        <span className="block text-[19px] font-bold text-pine-950">★ {c.rating}</span>
                        <span className="block text-[11px] font-semibold text-ink-soft">{c.reviews}</span>
                      </span>
                    </div>
                  </div>
                  <div className="grid gap-4 p-6 text-[13.5px] md:grid-cols-2">
                    <div><p className="font-bold text-honey-300">Headline / offer</p><p className="mt-1 text-white/80">{c.headline}</p></div>
                    <div><p className="font-bold text-honey-300">Primary CTA</p><p className="mt-1 text-white/80">{c.cta}</p></div>
                    <div><p className="font-bold text-honey-300">Pricing transparency</p><p className="mt-1 text-white/80">{c.pricing}</p></div>
                    <div><p className="font-bold text-honey-300">Guarantee</p><p className="mt-1 text-white/80">{c.guarantee}</p></div>
                    <div className="md:col-span-2">
                      <p className="font-bold text-honey-300">Standout strengths</p>
                      <div className="mt-2 flex flex-wrap gap-2">
                        {c.strengths.map((s) => (
                          <span key={s} className="rounded-full bg-emerald-400/15 px-3 py-1.5 text-[12.5px] font-semibold text-emerald-200">{s}</span>
                        ))}
                      </div>
                      {c.weakness && <p className="mt-2.5 text-[13px] text-white/60"><strong className="text-white/85">Gap we exploit:</strong> {c.weakness}</p>}
                      <p className="mt-2 text-[11.5px] text-white/45">Source: {c.source}</p>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            <div className="grid gap-4 lg:grid-cols-2">
              <div className="rounded-[24px] border border-red-300/25 bg-red-400/[0.07] p-6 sm:p-8">
                <h2 className="font-display text-[22px] font-semibold text-red-200">Pain points — mined from 1–3★ reviews</h2>
                <p className="mt-1 text-[13px] text-white/60">Trustpilot / Yell / Smart Reviews across London + Bournemouth cleaning corpus (agency + budget end).</p>
                <div className="mt-4 space-y-3">
                  {PAIN_POINTS.map((p) => (
                    <div key={p.pain} className="rounded-2xl bg-black/25 p-4">
                      <p className="text-[14.5px] font-bold">{p.pain}</p>
                      <p className="mt-1 text-[13px] leading-relaxed text-white/65 italic">“{p.evidence}”</p>
                      <p className="mt-1.5 text-[11px] text-white/40">{p.sources.join(" • ")}</p>
                    </div>
                  ))}
                </div>
              </div>
              <div className="rounded-[24px] border border-emerald-300/25 bg-emerald-400/[0.07] p-6 sm:p-8">
                <h2 className="font-display text-[22px] font-semibold text-emerald-200">What 5★ customers value — in their words</h2>
                <p className="mt-1 text-[13px] text-white/60">Reused verbatim (short quotes) in landing copy — punctual, thorough, trustworthy.</p>
                <div className="mt-4 space-y-3">
                  {FIVE_STAR_LANGUAGE.map((f) => (
                    <div key={f.phrase} className="rounded-2xl bg-black/25 p-4">
                      <p className="font-display text-[17px] font-medium">{f.phrase}</p>
                      <p className="mt-1 text-[12px] text-white/55">{f.source}</p>
                    </div>
                  ))}
                </div>
                <div className="mt-4 rounded-2xl bg-honey-400/15 p-4 text-[13px] leading-relaxed text-honey-200">
                  <strong>Copy rule applied:</strong> landing page mirrors “punctual / thorough / exactly what you ask / no judgement” —
                  never “best / top-notch / unparalleled” (zero proof for superlatives).
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ═══ TAB: POSITIONING ═══ */}
        {tab === "positioning" && (
          <div className="space-y-8">
            <div>
              <p className="text-[12px] font-bold tracking-[0.2em] text-honey-300 uppercase">Stage 3 — Gaps & positioning</p>
              <h1 className="font-display mt-2 text-[32px] leading-tight font-semibold sm:text-[46px]">Where we win</h1>
            </div>
            <div className="rounded-[24px] border border-white/12 bg-white/[0.05] p-6 sm:p-8">
              <h2 className="font-display text-[22px] font-semibold">Blunt weaknesses vs competitors (ranked)</h2>
              <ol className="mt-4 space-y-3">
                {[
                  "Proof deficit — 1 Nextdoor Fave vs 40–402 reviews. Lose every side-by-side trust scan until Google reviews ship.",
                  "No price anchor — competitors publish £22/hr and £25/room. We publish nothing, so shoppers assume risk.",
                  "No guarantee on record — OneCall's 48-hr deposit-back promise owns ‘risk-free’. We have no counter until the owner approves one.",
                  "No specialist gear story — Revive owns carpet/extraction; we can't contest deep-technical jobs without equipment proof.",
                  "One verified review only — thin remarketing/UGC fuel for Meta ads vs agencies with testimonial walls.",
                ].map((w, i) => (
                  <li key={i} className="flex gap-3 rounded-2xl bg-black/25 p-4 text-[14px] leading-relaxed">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-red-400/20 text-[13px] font-bold text-red-300">{i + 1}</span>
                    <span className="text-white/85">{w}</span>
                  </li>
                ))}
              </ol>
            </div>
            <div className="grid gap-4 md:grid-cols-3">
              {[
                ["Clean + organise in ONE visit", "Nobody in the top 5 owns decluttering/organising. All are wipe-and-go. Client's verified move/downsize + organise angle is genuinely unclaimed."],
                ["Owner-direct WhatsApp quoting", "Agencies route through offices and rotas. ‘Message Georgiana, fixed price in 24h’ is personal, fast, and matches verified behaviour."],
                ["No-judgement reset for overwhelmed homes", "Competitor copy is transactional (‘book a slot’). Nobody speaks to shame/overwhelm — the real emotion in declutter jobs."],
              ].map(([t, d]) => (
                <div key={t} className="rounded-[24px] bg-honey-400/12 p-6">
                  <Target className="h-6 w-6 text-honey-300" />
                  <p className="mt-3 text-[16px] font-bold">Unclaimed: {t}</p>
                  <p className="mt-2 text-[13.5px] leading-relaxed text-white/70">{d}</p>
                </div>
              ))}
            </div>
            <div className="grid gap-4 lg:grid-cols-2">
              <div className="rounded-[24px] bg-white p-7 text-ink sm:p-9">
                <p className="text-[12px] font-bold tracking-[0.18em] text-clay-600 uppercase">Recommended positioning (one)</p>
                <p className="font-display mt-3 text-[26px] leading-snug font-semibold text-pine-950">
                  “Bournemouth's cleaning + organising team — we don't just clean around the clutter, we reset the whole room.”
                </p>
                <p className="mt-4 text-[14px] leading-relaxed text-ink-soft">
                  <strong>Why:</strong> verified (organising/decluttering/moves on Nextdoor + Facebook), unclaimed by all 5 competitors,
                  and attacks the #3 complaint (“cleaned around items”) head-on. Hero headline “A clean home that stays tidy” is the
                  plain-English version at 6th-grade reading level.
                </p>
              </div>
              <div className="rounded-[24px] bg-clay-500 p-7 text-white sm:p-9">
                <p className="text-[12px] font-bold tracking-[0.18em] text-white/80 uppercase">Recommended core offer (one)</p>
                <p className="font-display mt-3 text-[26px] leading-snug font-semibold">
                  Fixed quote from photos in 24 hours + 48-hour Fix-It-Free promise.
                </p>
                <p className="mt-4 text-[14px] leading-relaxed text-white/85">
                  <strong>Why:</strong> surprise pricing is the market's angriest complaint (“double the price or we leave”). A photo-based
                  fixed price removes it without publishing rates. The 48-hr fix matches OneCall's guarantee so comparison shoppers see
                  parity — then our organise-angle wins. <u>Needs owner sign-off on terms before launch.</u>
                </p>
              </div>
            </div>
            <div className="rounded-[24px] border-2 border-dashed border-honey-300/40 p-6 sm:p-8">
              <h2 className="font-display text-[22px] font-semibold">Conversion actions (one primary, one secondary)</h2>
              <div className="mt-4 grid gap-3 md:grid-cols-2">
                <div className="rounded-2xl bg-honey-400 p-5 text-pine-950">
                  <p className="text-[12px] font-bold tracking-widest uppercase">Primary — quote requests</p>
                  <p className="mt-1 text-[15px] font-bold">4-field form → WhatsApp handoff</p>
                  <p className="mt-1 text-[13.5px]">Name + phone + service + postcode/details. Lowest friction for Meta, flyer/QR, GBP and organic traffic; photos close the deal in chat.</p>
                </div>
                <div className="rounded-2xl bg-white/10 p-5">
                  <p className="text-[12px] font-bold tracking-widest text-white/70 uppercase">Secondary — calls</p>
                  <p className="mt-1 text-[15px] font-bold">Click-to-call 07459 280006</p>
                  <p className="mt-1 text-[13.5px] text-white/70">Sticky header + sticky mobile bar + hero. Older / urgent / move-date callers convert by voice.</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ═══ TAB: CHECKLIST ═══ */}
        {tab === "checklist" && (
          <div className="space-y-8">
            <div>
              <p className="text-[12px] font-bold tracking-[0.2em] text-honey-300 uppercase">Stage 5.3 — Pre-launch checklist</p>
              <h1 className="font-display mt-2 text-[32px] leading-tight font-semibold sm:text-[46px]">
                {doneCount} of {UNKNOWNS_CHECKLIST.length} placeholders resolved
              </h1>
              <p className="mt-3 max-w-3xl text-[15px] text-white/70">
                Tick items as the owner supplies them. Nothing marked UNKNOWN may go live as fact — the landing page currently shows
                honest placeholders instead.
              </p>
              <div className="mt-4 h-3 overflow-hidden rounded-full bg-white/10">
                <div className="h-full rounded-full bg-honey-400 transition-all" style={{ width: `${(doneCount / UNKNOWNS_CHECKLIST.length) * 100}%` }} />
              </div>
            </div>
            <div className="space-y-3">
              {UNKNOWNS_CHECKLIST.map((u, i) => {
                const done = !!checked[i];
                return (
                  <button
                    key={i}
                    onClick={() => toggle(i)}
                    className={`flex w-full items-start gap-4 rounded-2xl border p-5 text-left transition ${
                      done ? "border-emerald-300/40 bg-emerald-400/10" : "border-white/12 bg-white/[0.05] hover:bg-white/[0.08]"
                    }`}
                  >
                    <span className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border-2 ${done ? "border-emerald-300 bg-emerald-300 text-pine-950" : "border-white/30"}`}>
                      {done && <Check className="h-4 w-4" strokeWidth={3} />}
                    </span>
                    <span className="flex-1">
                      <span className="flex flex-wrap items-center gap-2">
                        <span className={`text-[15px] font-bold ${done ? "text-emerald-200 line-through" : ""}`}>{u.item}</span>
                        <span className={`rounded-full px-2.5 py-0.5 text-[10.5px] font-bold tracking-wide uppercase ${u.priority === "Critical" ? "bg-red-400/20 text-red-200" : u.priority === "High" ? "bg-honey-400/20 text-honey-200" : "bg-white/10 text-white/70"}`}>
                          {u.priority}
                        </span>
                      </span>
                      <span className="mt-1 block text-[13.5px] text-white/65">{u.why}</span>
                    </span>
                  </button>
                );
              })}
            </div>
            <div className="rounded-[24px] bg-white p-7 text-ink sm:p-9">
              <h2 className="font-display text-[24px] font-semibold text-pine-950">Checkpoint approval</h2>
              <p className="mt-2 text-[14.5px] text-ink-soft">
                Owner: confirm positioning (“clean + organise reset”), the fixed-quote + 48-hr fix offer, and the Bournemouth
                (not London) service area — or supply corrections. The page stays in draft until you approve.
              </p>
              <button
                onClick={() => setApproved(!approved)}
                className={`mt-4 flex items-center gap-2 rounded-2xl px-6 py-3.5 text-[15px] font-bold transition ${approved ? "bg-emerald-600 text-white" : "bg-pine-900 text-white hover:bg-pine-800"}`}
              >
                {approved ? <><Check className="h-5 w-5" /> Approved — ready to launch prep</> : <>Approve Stages 1–3 <ArrowRight className="h-5 w-5" /></>}
              </button>
              {approved && <p className="mt-3 text-[13px] font-semibold text-emerald-700">Recorded in this session only — confirm by message to your developer as well.</p>}
            </div>
          </div>
        )}

        {/* ═══ TAB: TESTS ═══ */}
        {tab === "tests" && (
          <div className="space-y-8">
            <div>
              <p className="text-[12px] font-bold tracking-[0.2em] text-honey-300 uppercase">Stage 5.4–5.5 — A/B tests + tracking</p>
              <h1 className="font-display mt-2 text-[32px] leading-tight font-semibold sm:text-[46px]">Prove it, then scale it</h1>
            </div>
            <div className="space-y-4">
              {AB_TESTS.map((t) => (
                <div key={t.rank} className="rounded-[24px] border border-white/12 bg-white/[0.05] p-6 sm:p-7">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="rounded-full bg-honey-400 px-3.5 py-1.5 text-[12px] font-bold text-pine-950">TEST {t.rank} — {t.expected.split("—")[0]}</span>
                    <h2 className="font-display text-[20px] font-semibold">{t.name}</h2>
                  </div>
                  <div className="mt-3 grid gap-3 text-[14px] md:grid-cols-3">
                    <div className="rounded-2xl bg-black/25 p-4"><p className="font-bold text-honey-300">Hypothesis</p><p className="mt-1 text-white/75">{t.hypothesis}</p></div>
                    <div className="rounded-2xl bg-black/25 p-4"><p className="font-bold text-honey-300">Primary metric</p><p className="mt-1 text-white/75">{t.metric}</p></div>
                    <div className="rounded-2xl bg-black/25 p-4"><p className="font-bold text-honey-300">Expected impact</p><p className="mt-1 text-white/75">{t.expected}</p></div>
                  </div>
                </div>
              ))}
            </div>
            <div className="rounded-[24px] border border-white/12 bg-white/[0.05] p-6 sm:p-8">
              <div className="flex items-center gap-3">
                <TrendingUp className="h-6 w-6 text-honey-300" />
                <h2 className="font-display text-[22px] font-semibold">Tracking plan — events on this page</h2>
              </div>
              <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {[
                  ["call_click", "Tap on any call button (topbar/header/hero/sticky/footer)", "Primary — revenue call"],
                  ["whatsapp_click", "Tap on any WhatsApp deep-link", "Primary — quote intent"],
                  ["form_submit", "Quote form submitted (opens WhatsApp with prefill)", "Primary — qualified lead"],
                  ["quote_view", "Scroll/click to #quote section", "Funnel — interest"],
                  ["faq_open", "FAQ accordion opened (which question)", "Funnel — objection handling"],
                  ["proof_click / social_click", "Nextdoor + Instagram/Facebook outbound taps", "Trust — verification behaviour"],
                  ["hero_slide", "Manual hero slider navigation (which slide)", "Engagement — photo interest"],
                  ["email_click", "Tap on email link (quote/footer)", "Primary — quote intent (alt channel)"],
                ].map(([ev, desc, cls]) => (
                  <div key={ev} className="rounded-2xl bg-black/25 p-4">
                    <div className="flex items-center justify-between">
                      <code className="rounded bg-honey-400/20 px-2 py-1 text-[12px] font-bold text-honey-200">{ev}</code>
                      <span className="rounded-full bg-emerald-400/20 px-2.5 py-1 text-[11px] font-bold text-emerald-200">
                        {events[ev] ?? 0} this session
                      </span>
                    </div>
                    <p className="mt-2 text-[13px] text-white/70">{desc}</p>
                    <p className="mt-1 text-[12px] font-semibold text-white/50">{cls}</p>
                  </div>
                ))}
              </div>
              <div className="mt-5 rounded-2xl bg-honey-400/12 p-5 text-[13.5px] leading-relaxed text-honey-100">
                <strong>Benchmark (ESTIMATE — label required):</strong> UK local-service landing pages typically convert 3–8% of
                visitors to call/quote actions; cleaning sits mid-range at ~3–5% for cold traffic, 8–12%+ for Google Business Profile /
                branded intent. <em>Marked as estimate:</em> no single public source covers “Bournemouth cleaners” specifically — validate
                against your first 300 visits, then optimise the hero CTA and form. Wire these events to GA4 + Meta Pixel + call
                tracking (e.g. CallRail) before paid spend.
              </div>
              <div className="mt-4 rounded-2xl bg-white/[0.06] p-5 text-[13px] leading-relaxed text-white/70">
                <strong className="text-white">Implementation note:</strong> this build logs events in-session (counters above) via a
                single <code className="rounded bg-black/40 px-1.5 py-0.5 text-honey-200">onTrack(event, label)</code> hook. Connect it to
                GA4 <code className="rounded bg-black/40 px-1.5 py-0.5 text-honey-200">gtag('event', …)</code> + Meta Pixel + GBP UTM
                parameters at launch. Build outputs a single <code className="rounded bg-black/40 px-1.5 py-0.5 text-honey-200">dist/index.html</code> (vite-plugin-singlefile) — fast on mobile, matching the Stage-4 single-file spirit.
              </div>
            </div>
          </div>
        )}

        {/* ═══ TAB: SUMMARY ═══ */}
        {tab === "summary" && (
          <div className="space-y-8">
            <div>
              <p className="text-[12px] font-bold tracking-[0.2em] text-honey-300 uppercase">Stage 5.2 — One-page strategy brief</p>
              <h1 className="font-display mt-2 text-[32px] leading-tight font-semibold sm:text-[46px]">Why this page should win</h1>
            </div>
            <div className="rounded-[24px] bg-white p-7 text-ink sm:p-10">
              <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
                <div>
                  <p className="text-[12px] font-bold tracking-[0.18em] text-clay-600 uppercase">Positioning → offer → action</p>
                  <p className="font-display mt-2 text-[24px] leading-snug font-semibold text-pine-950">
                    From “another cleaner on Nextdoor” to “Bournemouth's clean + tidy reset team with fixed photo-quotes.”
                  </p>
                  <ul className="mt-5 space-y-3 text-[14.5px] leading-relaxed text-ink-soft">
                    <li className="flex gap-2.5"><ShieldCheck className="h-5 w-5 shrink-0 text-emerald-600" /><span><strong className="text-pine-950">Attacks verified pains:</strong> late/no-show → confirmed slots; surprise pricing → fixed photo-quote; surface cleans → organise-included resets + 48-hr fix.</span></li>
                    <li className="flex gap-2.5"><ShieldCheck className="h-5 w-5 shrink-0 text-emerald-600" /><span><strong className="text-pine-950">Claims empty ground:</strong> all 5 competitors sell wiping; none sells tidying. “Stays tidy” is ownable and matches the business name.</span></li>
                    <li className="flex gap-2.5"><ShieldCheck className="h-5 w-5 shrink-0 text-emerald-600" /><span><strong className="text-pine-950">Converts without fake proof:</strong> one real attributed review + honest placeholders outperform invented 5-stars (which also breach ASA/CAP rules).</span></li>
                    <li className="flex gap-2.5"><ShieldCheck className="h-5 w-5 shrink-0 text-emerald-600" /><span><strong className="text-pine-950">Built for the traffic you have:</strong> WhatsApp-first quoting suits Instagram/Facebook/Nextdoor + flyer/QR visitors on mobile; call path covers urgent movers.</span></li>
                  </ul>
                </div>
                <div className="space-y-3">
                  <div className="rounded-2xl bg-pine-950 p-5 text-white">
                    <p className="text-[12px] font-bold tracking-widest text-honey-300 uppercase">Primary goal</p>
                    <p className="font-display mt-1 text-[21px] font-semibold">Quote requests</p>
                    <p className="text-[13px] text-white/65">4 fields → WhatsApp. Secondary: calls.</p>
                  </div>
                  <div className="rounded-2xl bg-cream p-5">
                    <p className="text-[12px] font-bold tracking-widest text-pine-900 uppercase">Core offer</p>
                    <p className="mt-1 text-[15px] font-bold text-pine-950">Fixed quote from photos in 24h + 48-hr Fix-It-Free</p>
                    <p className="text-[12.5px] text-ink-soft">Needs owner sign-off on terms.</p>
                  </div>
                  <div className="rounded-2xl border-2 border-dashed border-clay-500/40 bg-clay-500/5 p-5">
                    <p className="flex items-center gap-2 text-[13px] font-bold text-clay-700"><AlertTriangle className="h-4 w-4" /> Launch blockers</p>
                    <p className="mt-1 text-[13px] text-ink-soft">Confirm Bournemouth vs London • supply address • approve guarantee terms • approve proposed colours.</p>
                  </div>
                </div>
              </div>
              <div className="mt-8 border-t border-pine-900/10 pt-6">
                <p className="text-[12px] font-bold tracking-[0.18em] text-pine-900 uppercase">Compliance statement</p>
                <p className="mt-2 text-[13.5px] leading-relaxed text-ink-soft">
                  No competitor copy, images or design were copied. No reviews, ratings, prices, licence numbers, years, awards or
                  competitor details were invented. Hero photos and the logo are the business's own files retrieved from Nextdoor; remaining lifestyle photos are credited stock marked “illustrative”. Brand files sample to gold #D89D35 (logo) + royal blue #0071BD (service flyers) [VERIFIED]; per owner request the site wears a coastal palette — white #FCFDFD, mist #F2F6F7, slate #1E293B, calm teal #2E7D7B — with brand gold kept for the logo, stars and dark-text badges. Contrast re-checked: white on teal ≈ 4.8:1 (AA), slate on white ≈ 14:1 (AAA), teal-dark eyebrow text on white ≈ 6.2:1 (AA), slate on gold badges ≈ 6.1:1 (AA).
                </p>
              </div>
            </div>
            <button
              onClick={onBack}
              className="flex w-full items-center justify-center gap-2 rounded-2xl bg-honey-400 px-6 py-4 text-[16px] font-bold text-pine-950 transition hover:bg-honey-300"
            >
              Back to the customer page <ArrowRight className="h-5 w-5" />
            </button>
          </div>
        )}

        {/* footer nav */}
        <div className="mt-10 flex items-center justify-between border-t border-white/10 pt-6 text-[13px] text-white/50">
          <p>Sources: Nextdoor • Facebook • Instagram handle • topratedhousecleaners • bournemouthfinder • Checkatrade • Trustpilot • Yell. Fetched Nov 2026.</p>
          <button onClick={onBack} className="flex items-center gap-1.5 font-semibold text-white/75 hover:text-white">
            Landing page <ArrowUpRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
