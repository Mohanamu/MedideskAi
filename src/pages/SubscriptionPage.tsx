import { useState } from "react";
import { motion } from "framer-motion";
import { Check, Info, Sparkles } from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";

const tiers = [
  {
    name: "Starter",
    id: "tier-starter",
    href: "#",
    price: "$499",
    description: "Perfect for single-provider practices starting with AI.",
    features: [
      "2 AI Agents (Scheduling & Reception)",
      "Up to 1,000 automated calls/month",
      "Standard EHR Integration",
      "Email Support",
    ],
    mostPopular: false,
  },
  {
    name: "Professional",
    id: "tier-professional",
    href: "#",
    price: "$999",
    description: "Ideal for growing clinics needing full automation.",
    features: [
      "All 5 specialized AI Agents",
      "Up to 5,000 automated calls/month",
      "Advanced EHR & CRM Integration",
      "Custom Voice Cloning",
      "24/7 Priority Support",
    ],
    mostPopular: true,
  },
  {
    name: "Enterprise",
    id: "tier-enterprise",
    href: "#",
    price: "Custom",
    description: "Dedicated deployment for large healthcare networks.",
    features: [
      "Unlimited AI Agents & Custom Training",
      "Unlimited automated calls",
      "On-premise deployment options",
      "Dedicated Account Manager",
      "SLA Guarantees",
    ],
    mostPopular: false,
  },
];

export default function SubscriptionPage() {
  const [billingCycle, setBillingCycle] = useState<"monthly" | "annually">("monthly");

  return (
    <div className="space-y-8 pb-12">
      <ScrollReveal>
        <div className="text-center mt-6 mb-12">
          <h1 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">Pricing Plans</h1>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Scale your practice with cost-effective, autonomous AI team members. Upgrade or downgrade at any time.
          </p>

          <div className="mt-8 flex justify-center items-center gap-3">
            <span className={`text-sm ${billingCycle === 'monthly' ? 'text-foreground font-semibold' : 'text-muted-foreground'}`}>Monthly</span>
            <button
              onClick={() => setBillingCycle(prev => prev === 'monthly' ? 'annually' : 'monthly')}
              className="relative rounded-full w-14 h-8 bg-accent border border-border transition-colors hover:bg-accent/80 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background"
            >
              <div
                className={`absolute top-1 w-6 h-6 rounded-full bg-primary transition-transform duration-300 ${
                  billingCycle === 'annually' ? 'left-7' : 'left-1'
                }`}
              />
            </button>
            <span className={`text-sm ${billingCycle === 'annually' ? 'text-foreground font-semibold' : 'text-muted-foreground'}`}>
              Annually <span className="ml-1 text-[10px] bg-primary/20 text-primary px-2 py-0.5 rounded-full font-bold uppercase tracking-wider">Save 20%</span>
            </span>
          </div>
        </div>
      </ScrollReveal>

      <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto px-4">
        {tiers.map((tier, index) => (
          <ScrollReveal key={tier.id} delay={0.1 * index}>
            <div
              className={`relative rounded-2xl h-full flex flex-col p-8 transition-all duration-300 border ${
                tier.mostPopular
                  ? "border-primary shadow-xl shadow-primary/10 bg-card/80 backdrop-blur-sm"
                  : "border-border bg-card hover:border-border/80"
              }`}
            >
              {tier.mostPopular && (
                <div className="absolute -top-4 left-0 right-0 mx-auto w-fit px-4 py-1 rounded-full gradient-primary text-primary-foreground text-xs font-bold uppercase tracking-wider flex items-center gap-1 shadow-lg">
                  <Sparkles className="w-3 h-3" /> Most Popular
                </div>
              )}
              
              <div className="mb-6">
                <h3 className="text-xl font-bold text-foreground">{tier.name}</h3>
                <p className="text-sm text-muted-foreground mt-2 min-h-[40px]">{tier.description}</p>
              </div>

              <div className="mb-6 flex items-baseline gap-2">
                <span className="text-4xl font-extrabold text-foreground">
                  {tier.price !== "Custom" ? (billingCycle === "annually" ? `$${Math.round(parseInt(tier.price.slice(1)) * 0.8)}` : tier.price) : "Custom"}
                </span>
                {tier.price !== "Custom" && <span className="text-sm text-muted-foreground">/mo</span>}
              </div>

              <button
                className={`w-full py-3 rounded-lg font-semibold transition-all mb-8 ${
                  tier.mostPopular
                    ? "gradient-primary text-primary-foreground shadow-md hover:shadow-lg hover:opacity-90 active:scale-[0.98]"
                    : "bg-accent/50 text-foreground hover:bg-accent active:scale-[0.98]"
                }`}
              >
                {tier.price === "Custom" ? "Contact Sales" : "Get Started"}
              </button>

              <div className="flex flex-col gap-4 flex-1">
                <p className="text-sm font-semibold text-foreground flex items-center gap-1.5">
                  <Info className="w-4 h-4 text-muted-foreground" /> What's included
                </p>
                <ul className="space-y-3">
                  {tier.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <Check className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                      <span className="text-sm text-muted-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </ScrollReveal>
        ))}
      </div>
    </div>
  );
}
