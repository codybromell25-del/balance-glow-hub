import { useState } from "react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";
import { Button } from "@/components/ui/button";
import { isWinterSale, salePackPrice, salePackLink, winterPlanOffer, WINTER_SALE_DATES, WINTER_SALE_MIN_MONTHS } from "@/lib/winterSale";
import SaleBadge from "@/components/SaleBadge";
import { reformerMembershipPlans, matMembershipPlans, popUpMemberPrice, popUpPrice, type MembershipPlan } from "@/lib/membershipPlans";

type ClassType = "reformer" | "mat";
type Pack = { classes: number; price: number; link: string };

export const data: Record<ClassType, { dropIn: number; plans: MembershipPlan[]; packs: Pack[]; intro: { label: string; link: string }; where: string; unlimitedNote: string }> = {
  reformer: {
    dropIn: 24,
    plans: reformerMembershipPlans,
    packs: [
      { classes: 1, price: 24, link: "https://momence.com/balance/membership/Single-Reformer-Class/573997" },
      { classes: 3, price: 65, link: "https://momence.com/Balance/membership/3-Reformer-Classes/573988" },
      { classes: 6, price: 130, link: "https://momence.com/Balance/membership/6-Reformer-Classes/573990" },
      { classes: 10, price: 215, link: "https://momence.com/Balance/membership/10-Reformer-Classes/573992" },
      { classes: 20, price: 400, link: "https://momence.com/Balance/membership/20-Reformer-Classes/573995" },
    ],
    intro: { label: "3 Reformer classes for €50", link: "https://momence.com/balance/membership/Intro-Offer---3-Reformer-Classes/574031" },
    where: "Reformer classes are available at all six studios.",
    unlimitedNote: "Daily Reformer classes",
  },
  mat: {
    dropIn: 15,
    plans: matMembershipPlans,
    packs: [
      { classes: 1, price: 15, link: "https://momence.com/m/573998" },
      { classes: 3, price: 42, link: "https://momence.com/m/771509" },
      { classes: 6, price: 84, link: "https://momence.com/m/771510" },
    ],
    intro: { label: "3 Mat, Barre or Yoga classes for €40", link: "https://momence.com/balance/membership/Intro-Offer---3-Mat-%2F-Barre-%2F-Yoga-classes-for-%E2%82%AC40/771466" },
    where: "Mat, Barre & Yoga run at Limerick and Kildare Town.",
    unlimitedNote: "",
  },
};

export const planItem = (p: MembershipPlan) => {
  const offer = winterPlanOffer(p);
  const label = p.classes === "Unlimited" ? "Unlimited monthly" : `${p.classes} classes / month`;
  return offer ? { label: `${label} · 1st month`, price: offer.firstMonth, was: p.price, link: offer.link } : { label, price: p.price, link: p.link };
};
export const packItem = (p: Pack) => ({ label: p.classes === 1 ? "1 class" : `${p.classes}-class pack`, price: salePackPrice(p.link) ?? p.price, was: salePackPrice(p.link) === undefined ? undefined : p.price, link: salePackLink(p.link) });
const eur = (n: number) => `€${Number.isInteger(n) ? n : n.toFixed(2)}`;
const gridCols: Record<number, string> = { 2: "lg:grid-cols-2 max-w-2xl mx-auto", 3: "lg:grid-cols-3 max-w-2xl mx-auto", 4: "lg:grid-cols-4", 5: "lg:grid-cols-5" };
const isNum = (p: MembershipPlan): p is MembershipPlan & { classes: number } => typeof p.classes === "number";
const planName = (p: MembershipPlan) => (isNum(p) ? `${p.classes} classes` : "Unlimited");

const perks = [
  { icon: "↺", title: "Life happens", text: "Unused credits roll over into next month.", tone: "bg-sage/25", tilt: "-rotate-2" },
  { icon: "⌂", title: "balance at home", text: "Our online library of short Mat Pilates classes, free with your membership.", tone: "bg-accent", tilt: "rotate-[1.5deg] sm:mt-6" },
  { icon: "15%", title: "First in, a little less", text: `Early pop-up booking and ${eur(popUpMemberPrice)} instead of ${eur(popUpPrice)}.`, tone: "bg-primary/50", tilt: "-rotate-[1.2deg] sm:mt-2" },
  { icon: "✿", title: "Little surprises", text: "Loyalty rewards and thank-you treats as you keep coming.", tone: "bg-sage/25", tilt: "rotate-2 sm:mt-8" },
];

const Dot = ({ q }: { q?: boolean }) => <span className="text-sage">{q ? "?" : "."}</span>;
const Eyebrow = ({ children }: { children: React.ReactNode }) => (
  <p className="text-[11px] md:text-xs tracking-[0.2em] uppercase text-sage-deep font-semibold mb-3">{children}</p>
);

const Pricing = () => {
  const [type, setType] = useState<ClassType>("reformer");
  const [freq, setFreq] = useState(1);
  const d = data[type];
  const popularIdx = 1;
  const sale = isWinterSale();
  const planSale = sale && d.plans.some((p) => winterPlanOffer(p));
  const saleNote = (
    <p className="mb-8 rounded-2xl border border-sage/60 bg-sage/15 px-5 py-4 text-sm text-foreground/80">
      <SaleBadge className="mr-3 align-middle" />
      <strong>{WINTER_SALE_DATES}.</strong> 50% off your first month on 4, 8{type === "reformer" ? " and 12" : ""}-class memberships, with a {WINTER_SALE_MIN_MONTHS}-month minimum. Already a member? You get 50% off your next month. One offer per person; Unlimited is not included.
    </p>
  );

  const suggestion = (() => {
    const wanted = [4, 8, 12, Infinity][freq];
    const plans = d.plans;
    return plans.find((p) => (isNum(p) ? p.classes >= wanted : wanted === Infinity)) ?? plans[plans.length - 1];
  })();

  return (
    <div className="min-h-screen bg-background">
      <SEO
        title="Pricing & Memberships | balance studios - Reformer Pilates"
        description="Reformer Pilates class packs from €24 and memberships from €85. New here? 3 classes for €50, usable at all 6 balance studios."
        canonical="/pricing"
      />
      <Navigation />
      <main>
        {/* Hero */}
        <section className="bg-gradient-to-b from-accent to-background pt-32 md:pt-40 pb-14 md:pb-20 text-center px-5">
          <Eyebrow>Pricing · six studios · one membership</Eyebrow>
          <h1 className="font-heading italic text-5xl md:text-8xl leading-[1.02] max-w-4xl mx-auto">
            More from your membership<Dot />
          </h1>
          <p className="mt-6 text-base md:text-xl max-w-xl mx-auto text-foreground/75">
            Find your monthly rhythm, enjoy a little more from balance, or choose a flexible class pack.
          </p>
          <div className="mt-8 inline-flex p-1.5 rounded-full bg-card border border-border shadow-sm">
            {(["reformer", "mat"] as ClassType[]).map((t) => (
              <button
                key={t}
                onClick={() => setType(t)}
                className={`px-5 md:px-8 py-2.5 rounded-full font-heading text-sm md:text-lg transition-all ${type === t ? "bg-sage text-sage-foreground shadow" : "text-foreground/60 hover:text-foreground"}`}
              >
                {t === "reformer" ? "Reformer" : "Mat, Barre & Yoga"}
              </button>
            ))}
          </div>
        </section>

        {/* Intro offers */}
        <section className="container mx-auto max-w-6xl px-5 py-12 md:py-16">
          <Eyebrow>New here?</Eyebrow>
          <h2 className="font-heading italic text-4xl md:text-6xl">Your first taste of balance<Dot /></h2>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
              <article className="flex min-w-0 flex-col rounded-lg border border-border bg-sage/15 p-6 md:p-8">
                <h3 className="font-heading italic text-2xl">{type === "reformer" ? "Reformer" : "Mat, Barre & Yoga"}</h3>
                <p className="mt-3 text-lg font-semibold">{d.intro.label}</p>
                <p className="mt-3 mb-6 text-sm text-foreground/75">{d.where}</p>
                <Button asChild className="mt-auto h-auto w-full whitespace-normal bg-sage text-sage-foreground px-4 py-3 hover:bg-sage/80">
                  <a href={d.intro.link} target="_blank" rel="noopener noreferrer">
                    Claim intro · {type === "reformer" ? "Reformer" : "Mat, Barre & Yoga"} →
                  </a>
                </Button>
              </article>
              <article className="flex min-w-0 flex-col rounded-lg border border-sage/50 bg-background p-6 md:p-8">
                <h3 className="font-heading italic text-2xl">{type === "reformer" ? "Reformer taster class" : "Mat, Barre & Yoga taster class"}</h3>
                <p className="mt-3 text-lg font-semibold">1 taster class for {type === "reformer" ? "€20" : "€12"}</p>
                <p className="mt-3 text-sm text-foreground/75">For brand-new clients. A friendly introduction to the fundamentals — no previous experience needed.</p>
                <p className="mt-3 mb-6 text-sm text-foreground/75">Pass expires after 30 days.</p>
                <Button asChild className="mt-auto h-auto w-full whitespace-normal bg-sage text-sage-foreground px-4 py-3 hover:bg-sage/80">
                  <a href={type === "reformer" ? "https://momence.com/m/602322" : "https://momence.com/m/1013015"} target="_blank" rel="noopener noreferrer">
                    Get taster pass · {type === "reformer" ? "Reformer" : "Mat, Barre & Yoga"} →
                  </a>
                </Button>
              </article>
          </div>
        </section>

        {/* Membership cards */}
        <section className="container mx-auto px-5 py-12 md:py-20 max-w-6xl">
          <div className="grid md:grid-cols-[1fr_auto] gap-6 items-end mb-10">
            <div>
              <Eyebrow>Monthly memberships · {type === "reformer" ? "all six studios" : "Limerick & Kildare Town"}</Eyebrow>
              <h2 className="font-heading italic text-4xl md:text-6xl">Find your monthly rhythm<Dot /></h2>
            </div>
            <p className="text-sm md:text-base text-foreground/70 max-w-sm">
              The more you move, the less each class costs. Every plan auto-renews monthly — cancel with 7 days' notice.
            </p>
          </div>

          {planSale && saleNote}
          <div className={`grid gap-4 grid-cols-1 sm:grid-cols-2 ${gridCols[d.plans.length] ?? "lg:grid-cols-5"}`}>
            {d.plans.map((p, i) => {
              const popular = i === popularIdx;
              const save = isNum(p) ? p.classes * d.dropIn - p.price : 0;
              const offer = winterPlanOffer(p);
              return (
                <div key={planName(p)} className={`relative flex flex-col rounded-3xl border bg-card p-6 ${popular ? "border-sage-deep shadow-xl" : "border-border"}`}>
                  {popular && (
                    <span className="absolute -top-3 left-6 rounded-full bg-sage-deep text-background text-xs px-3 py-1">Most chosen</span>
                  )}
                  <h3 className="font-heading italic text-xl">{planName(p)}</h3>
                  {offer ? (
                    <>
                      <p className="mt-2 font-heading text-4xl xl:text-[2.6rem] flex flex-wrap items-baseline gap-x-2">
                        <s className="text-xl text-foreground/40">{eur(p.price)}</s>
                        {eur(offer.firstMonth)}
                      </p>
                      <p className="mt-1 text-sm text-foreground/70">first month, then {eur(p.price)}/month</p>
                    </>
                  ) : (
                    <p className="mt-2 font-heading text-4xl xl:text-[2.6rem] whitespace-nowrap">
                      {eur(p.price)} <span className="font-body text-sm text-foreground/60">/month</span>
                    </p>
                  )}
                  {isNum(p) ? (
                    <div className="mt-3 text-sm">
                      <p className="font-semibold">{eur(Math.round((p.price / p.classes) * 100) / 100)} per class</p>
                      {save > 0 && <p className="text-foreground/60 text-xs">Save {eur(save)} vs drop-in</p>}
                    </div>
                  ) : (
                    <div className="mt-3 text-sm">
                      <p className="font-semibold">Make movement your rhythm</p>
                      <p className="text-foreground/60 text-xs">Best for 3+ classes a week</p>
                    </div>
                  )}
                  <div className="my-5 border-t border-border" />
                  <p className="text-sm flex gap-2 flex-1">
                    <span className="text-sage-deep">✓</span>
                    {isNum(p) ? "Unused credits roll over" : d.unlimitedNote}
                  </p>
                  {offer && !offer.link ? (
                    <p className="mt-6 rounded-xl border border-dashed border-border py-2.5 text-center text-sm text-foreground/60">Sale checkout link needed</p>
                  ) : p.link ? (
                    <a
                      href={offer?.link ?? p.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`mt-6 rounded-xl py-3 text-center font-heading transition hover:brightness-105 ${popular ? "bg-sage-deep text-background" : "bg-sage text-sage-foreground"}`}
                    >
                      Join now →
                    </a>
                  ) : (
                    <p className="mt-6 rounded-xl border border-dashed border-border py-2.5 text-center text-sm text-foreground/60">Joining link coming soon</p>
                  )}
                </div>
              );
            })}
          </div>
          <p className="mt-6 text-xs text-foreground/60 max-w-3xl">
            Auto-renews monthly. Cancel with 7 days' notice before your next billing date. Rollover applies to limited monthly memberships, not Unlimited. The pop-up discount does not apply to holiday bring-a-guest classes. {d.where}
          </p>
        </section>

        {/* Perks */}
        <section className="container mx-auto px-5 py-12 md:py-20 max-w-6xl">
          <h2 className="font-heading italic text-4xl md:text-6xl text-center mb-10">Little things members love<Dot /></h2>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {perks.map((k) => (
              <div key={k.title} className={`${k.tone} rounded-[2rem] p-7 shadow-sm transition-transform duration-300 hover:rotate-0 ${k.tilt}`}>
                <p className="font-heading italic text-2xl text-sage-deep">{k.icon}</p>
                <h3 className="mt-4 font-semibold text-lg">{k.title}</h3>
                <p className="mt-2 text-sm text-foreground/75">{k.text}</p>
              </div>
            ))}
          </div>
        </section>

        {/* At a glance */}
        <section className="container mx-auto px-5 py-12 md:py-20 max-w-6xl">
          <h2 className="font-heading italic text-4xl md:text-6xl text-center mb-10">Everything, at a glance<Dot /></h2>
          <div className="grid gap-5 md:grid-cols-2">
            <div className="rounded-3xl border border-border bg-card p-6 md:p-9">
              <h3 className="font-heading italic text-2xl pb-4 border-b border-border">Monthly memberships</h3>
              {d.plans.map((p) => { const offer = winterPlanOffer(p); return (
                <div key={planName(p)} className="flex items-center gap-3 py-4 border-b border-border last:border-0 text-sm">
                  <p className="flex-1">
                    <span className="font-semibold">{planName(p)}</span>
                    <span className="text-foreground/60"> · {isNum(p) ? `${eur(Math.round((p.price / p.classes) * 100) / 100)}/class` : d.unlimitedNote.toLowerCase()}</span>
                  </p>
                  {offer ? (
                    <span className="flex items-baseline gap-2">
                      <span className="font-heading text-base text-foreground/40 line-through">{eur(p.price)}</span>
                      <span className="font-heading text-2xl">{eur(offer.firstMonth)}</span>
                    </span>
                  ) : (
                    <span className="font-heading text-2xl">{eur(p.price)}</span>
                  )}
                  {(offer ? offer.link : p.link) ? (
                    <a href={offer?.link ?? p.link} target="_blank" rel="noopener noreferrer" className="w-14 text-right font-semibold text-sage-deep">Join →</a>
                  ) : (
                    <span className="w-14 text-right font-semibold text-sage-deep">Soon</span>
                  )}
                </div>
              ); })}
              {planSale && <p className="pt-4 text-xs text-foreground/70">Winter Sale price is for your first month, then the usual monthly price. {WINTER_SALE_MIN_MONTHS}-month minimum.</p>}
            </div>
            <div className="rounded-3xl border border-border bg-card p-6 md:p-9">
              <h3 className="font-heading italic text-2xl pb-4 border-b border-border">Class packs</h3>
              {sale && (
                <div className="mt-4">
                  <SaleBadge />
                  <p className="mt-2 text-xs text-foreground/70">{WINTER_SALE_DATES} only.</p>
                </div>
              )}
              {d.packs.map((k) => (
                <div key={k.classes} className="flex items-center gap-3 py-4 border-b border-border last:border-0 text-sm">
                  <p className="flex-1">
                    <span className="font-semibold">{k.classes} {k.classes === 1 ? "class" : "classes"}</span>
                  </p>
                  {salePackPrice(k.link) !== undefined ? (
                    <span className="flex items-baseline gap-2">
                      <span className="font-heading text-base text-foreground/40 line-through">{eur(k.price)}</span>
                      <span className="font-heading text-2xl">{eur(salePackPrice(k.link)!)}</span>
                    </span>
                  ) : (
                    <span className="font-heading text-2xl">{eur(k.price)}</span>
                  )}
                  <a href={salePackLink(k.link)} target="_blank" rel="noopener noreferrer" className="w-14 text-right font-semibold text-sage-deep">Buy →</a>
                </div>
              ))}
            </div>
          </div>
          <p className="mt-6 text-xs text-foreground/60 text-center">
            Memberships auto-renew monthly; cancel with 7 days' notice. New here?{" "}
            <a href={d.intro.link} target="_blank" rel="noopener noreferrer" className="underline">{d.intro.label}</a> ·{" "}
            <a href="/membership-faqs" className="underline">Membership FAQs</a> ·{" "}
            <a href="/faq" className="underline">FAQ</a>
          </p>
          <div className="mt-8 text-center">
            <a
              href="/membership-faqs"
              className="inline-block rounded-full border border-border bg-card px-6 py-3 font-heading text-sm md:text-base transition hover:border-sage"
            >
              Membership FAQs — rollover, renewals, on demand →
            </a>
          </div>
        </section>

        {/* Planner */}
        <section className="bg-accent/60 py-16 md:py-24">
          <div className="container mx-auto px-5 max-w-6xl grid gap-10 lg:grid-cols-2 items-center">
            <div>
              <Eyebrow>Self-serve · 10 seconds</Eyebrow>
              <h2 className="font-heading italic text-4xl md:text-6xl leading-tight">Still not sure which suits you<Dot q /></h2>
              <p className="mt-4 text-lg text-foreground/75">Pick how often you'll come to see the membership we'd recommend.</p>
              <p className="mt-4 text-foreground/70">Rather chat? <a href="mailto:info@balancestudios.ie" className="underline text-foreground">info@balancestudios.ie</a></p>
            </div>
            <div className="rounded-3xl bg-card p-6 md:p-9 shadow-xl">
              <h3 className="font-heading italic text-xl mb-4">How often will you come?</h3>
              <div className="grid grid-cols-4 gap-2">
                {["1×", "2×", "3×", "4+"].map((l, i) => (
                  <button
                    key={l}
                    onClick={() => setFreq(i)}
                    className={`rounded-xl border py-3 transition ${freq === i ? "bg-sage-deep text-background border-sage-deep" : "border-border bg-background hover:border-sage"}`}
                  >
                    <span className="block font-heading text-xl">{l}</span>
                    <span className="text-[11px]">a week</span>
                  </button>
                ))}
              </div>
              <div className="my-6 border-t border-border" />
              <Eyebrow>We'd suggest</Eyebrow>
              <div className="flex items-baseline justify-between">
                <p className="font-heading italic text-3xl">{planName(suggestion)}</p>
                <p className="font-heading text-4xl">{eur(suggestion.price)} <span className="font-body text-sm text-foreground/60">/month</span></p>
              </div>
              {isNum(suggestion) && (
                <div className="mt-4 grid grid-cols-2 gap-3">
                  <div className="rounded-xl bg-accent p-3">
                    <p className="text-xs text-foreground/60">Per class</p>
                    <p className="font-semibold">{eur(Math.round((suggestion.price / suggestion.classes) * 100) / 100)}</p>
                  </div>
                  <div className="rounded-xl bg-sage/25 p-3">
                    <p className="text-xs text-foreground/60">vs drop-in each month</p>
                    <p className="font-semibold">Save {eur(suggestion.classes * d.dropIn - suggestion.price)}</p>
                  </div>
                </div>
              )}
              {winterPlanOffer(suggestion) && (
                <p className="mt-4 text-sm"><SaleBadge className="mr-2 align-middle" /> First month {eur(winterPlanOffer(suggestion)!.firstMonth)}</p>
              )}
              {winterPlanOffer(suggestion) && !winterPlanOffer(suggestion)!.link ? (
                <p className="mt-5 rounded-xl border border-dashed border-border py-3 text-center text-sm text-foreground/60">Sale checkout link needed</p>
              ) : suggestion.link ? (
                <a href={winterPlanOffer(suggestion)?.link ?? suggestion.link} target="_blank" rel="noopener noreferrer" className="mt-5 block rounded-xl bg-sage-deep text-background py-3.5 text-center font-heading">
                  Join {planName(suggestion)} →
                </a>
              ) : (
                <p className="mt-5 rounded-xl border border-dashed border-border py-3 text-center text-sm text-foreground/60">Joining link coming soon</p>
              )}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Pricing;
