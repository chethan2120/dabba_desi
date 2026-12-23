import { Check, Star } from "lucide-react";
import { whatsAppUrl } from "@/lib/site";
import { buttonVariants } from "@/components/ui/button";
import { Reveal } from "@/components/motion/Reveal";
import { cn } from "@/lib/utils";

type Plan = {
  name: string;
  tags: string[];
  price: string;
  period: string;
  features: string[];
  cta: string;
  enquiry: string;
  popular: boolean;
};

// Monthly plans, as confirmed by Dabba Desi on WhatsApp. Prices exclude GST.
const plans: Plan[] = [
  {
    name: "Lunch or Dinner Plan",
    tags: ["Flexible Plan"],
    price: "₹3,250",
    period: "per month (Mon–Fri)",
    features: ["Your choice of lunch or dinner", "Daily regular thali", "Friday special thali", "Delivery fee as per actuals"],
    cta: "Order Now",
    enquiry: "I'd like to subscribe to the Lunch or Dinner Plan (₹3,250 + GST per month, Mon–Fri).",
    popular: false,
  },
  {
    name: "Full Day Plan",
    tags: ["Best Value"],
    price: "₹6,000",
    period: "per month (Mon–Fri)",
    features: ["Full day: lunch and dinner", "Daily regular thali", "Friday special thalis", "Delivery fee as per actuals"],
    cta: "Order Now",
    enquiry: "I'd like to subscribe to the Full Day Plan, lunch and dinner (₹6,000 + GST per month, Mon–Fri).",
    popular: true,
  },
];

export function Plans() {
  return (
    <section id="plans" className="section-anchor bg-white py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <Reveal>
          <h2 className="max-w-3xl text-4xl leading-[1.05] font-extrabold text-charcoal md:text-6xl">
            Simple, Affordable Plans
          </h2>
          <p className="mt-4 max-w-2xl text-lg font-medium leading-relaxed text-charcoal/75">
            No contracts, no hidden fees. Subscribe monthly and save big. Cancel anytime.
          </p>
        </Reveal>

        <div className="mx-auto mt-10 grid max-w-4xl items-stretch gap-5 md:grid-cols-2">
          {plans.map((plan, index) => (
            <Reveal key={plan.name} delay={index * 0.06} className="flex">
              <PlanCard plan={plan} />
            </Reveal>
          ))}
        </div>
        <p className="mx-auto mt-6 max-w-4xl text-center text-sm font-medium text-charcoal/70">
          Plan prices are exclusive of GST. Delivery fee as per actuals.
        </p>
      </div>
    </section>
  );
}

function PlanCard({ plan }: { plan: Plan }) {
  return (
    <article
      className={cn(
        "flex h-full w-full flex-col rounded-[1.8rem] p-6 md:p-7",
        plan.popular
          ? "bg-charcoal text-cream shadow-[0_18px_40px_rgba(33,28,25,0.18)] lg:-translate-y-3"
          : "border border-charcoal/10 bg-cream text-charcoal",
      )}
    >
      <div className="flex flex-wrap items-center gap-2">
        {plan.popular ? (
          <span className="rounded-full bg-tomato px-3 py-1 text-xs font-semibold tracking-wide text-white uppercase">
            Most Popular
          </span>
        ) : null}
        {plan.tags.map((tag) => (
          <span
            key={tag}
            className={cn(
              "inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-semibold",
              plan.popular ? "bg-white/10 text-haldi" : "bg-white text-charcoal",
            )}
          >
            {tag === "Best Value" ? <Star className="h-3.5 w-3.5 fill-current" aria-hidden /> : null}
            {tag}
          </span>
        ))}
      </div>

      <h3 className="mt-4 text-4xl leading-[1.1]">{plan.name}</h3>

      <div className="mt-5">
        <p className={cn("text-5xl leading-[1.05] font-extrabold tracking-[-0.02em]", plan.popular ? "text-haldi" : "text-tomato")}>
          {plan.price}
          <span className={cn("ml-2 align-middle text-lg font-bold tracking-normal", plan.popular ? "text-cream/80" : "text-charcoal/70")}>
            + GST
          </span>
        </p>
        <p className={cn("mt-2 font-semibold", plan.popular ? "text-cream/80" : "text-charcoal/70")}>{plan.period}</p>
      </div>

      <ul className="mt-5 flex flex-1 flex-col gap-3">
        {plan.features.map((feature) => (
          <li key={feature} className="flex items-start gap-2.5">
            <span
              className={cn(
                "mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full",
                plan.popular ? "bg-haldi text-charcoal" : "bg-tomato text-white",
              )}
            >
              <Check className="h-3.5 w-3.5" aria-hidden />
            </span>
            <span className={plan.popular ? "text-cream/90" : "text-charcoal/80"}>{feature}</span>
          </li>
        ))}
      </ul>

      <a
        href={whatsAppUrl(plan.enquiry)}
        target="_blank"
        rel="noopener noreferrer"
        className={cn(
          buttonVariants({ variant: plan.popular ? "secondary" : "primary", size: "lg" }),
          "mt-6 w-full",
        )}
      >
        {plan.cta}
      </a>
    </article>
  );
}
