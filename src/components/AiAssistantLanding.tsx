"use client";

import Link from "next/link";
import {
  Clock,
  Lock,
  MessageSquare,
  Receipt,
  Search,
  ShieldCheck,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { DemoBadge } from "@/components/ui/demo-badge";
import { ProcessStepper, type Step } from "@/features/escrow";
import { AGENT_PRICES } from "@/data/demo";
import { HotelHeader } from "@/features/listings";

const HOW_IT_WORKS = [
  {
    icon: MessageSquare,
    title: "Ask",
    text: "You tell your assistant what you need: dates, place, budget.",
  },
  {
    icon: Search,
    title: "It searches and holds",
    text: "It pays small fees in USDC to check availability and hold a room.",
  },
  {
    icon: ShieldCheck,
    title: "You approve the deposit",
    text: "You approve the deposit on SafeTrust, and the money waits in escrow.",
  },
] as const;

const SAFETY_POINTS = [
  "The assistant has its own spending limit.",
  "Deposits always need your approval.",
  "Escrow releases the money only after check-in.",
];

const FAQ = [
  {
    question: "Do I need a crypto wallet?",
    answer:
      "Not to browse. Your assistant covers the search, check, hold and booking fees in USDC. You only need a wallet when you approve the deposit into escrow.",
  },
  {
    question: "What is x402?",
    answer:
      "x402 is the protocol that lets an AI assistant pay small network fees as it browses and books on your behalf. It covers the per-step costs shown in the price table.",
  },
  {
    question: "What if the assistant makes a mistake?",
    answer:
      "The deposit is never released without your approval. If something looks wrong, you can decline the deposit and the hold expires; your money stays in escrow.",
  },
];

/**
 * Example timeline for the Costa Rica scenario. Reuses ProcessStepper from
 * the escrow feature so the visual language stays consistent across the site.
 */
const EXAMPLE_STEPS: Step[] = [
  {
    id: 1,
    title: "Find a villa near Arenal for 3 nights",
    description: "You ask your assistant what you need.",
    icon: MessageSquare,
  },
  {
    id: 2,
    title: "Check availability (2 properties)",
    description: "Assistant pays 0.005 USDC per check.",
    icon: Search,
  },
  {
    id: 3,
    title: "Hold the room",
    description: "Assistant pays 0.01 USDC to hold for 15 minutes.",
    icon: Clock,
  },
  {
    id: 4,
    title: "Pay booking fee",
    description: "Assistant pays the 0.10 USDC booking fee.",
    icon: Receipt,
  },
  {
    id: 5,
    title: "You approve the deposit",
    description: "You approve the deposit on SafeTrust.",
    icon: ShieldCheck,
  },
  {
    id: 6,
    title: "Deposit held in escrow",
    description: "Your deposit waits in escrow until check-in.",
    icon: Lock,
  },
];

/**
 * Total agent fees for the example scenario: 2 availability checks + 1 hold +
 * 1 booking fee. Derived from AGENT_PRICES so the total stays in sync with the
 * single source of truth.
 */
function exampleTotalFees(): number {
  const byStep = new Map(AGENT_PRICES.map((row) => [row.step, row.amount]));
  const check = byStep.get("Check a property") ?? 0;
  const hold = byStep.get("Hold a room (15 minutes)") ?? 0;
  const bookingFee = byStep.get("Booking fee") ?? 0;
  const total = check * 2 + hold + bookingFee;
  return Math.round(total * 1000) / 1000;
}

function HeroSection() {
  return (
    <section className="px-4 py-16 text-center sm:py-20">
      <div className="mx-auto max-w-3xl space-y-6">
        <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">
          Book with your AI assistant
        </h1>
        <p className="text-lg text-muted-foreground">
          Ask your assistant to find and reserve a stay. You approve the
          deposit, and it stays in escrow until check-in.
        </p>
        <div className="flex flex-col justify-center gap-4 sm:flex-row">
          <Button asChild size="lg">
            <Link href="/rent">Browse stays</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}

function HowItWorksSection() {
  return (
    <section className="px-4 py-12">
      <div className="mx-auto max-w-5xl">
        <h2 className="mb-8 text-center text-3xl font-bold">How it works</h2>
        <ol className="grid gap-6 sm:grid-cols-3">
          {HOW_IT_WORKS.map(({ icon: Icon, title, text }) => (
            <li
              key={title}
              className="rounded-2xl border border-border bg-card p-6 shadow-sm"
            >
              <span className="grid h-10 w-10 place-items-center rounded-lg bg-primary/10 text-primary">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <h3 className="mt-4 text-lg font-semibold">{title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function PriceTableSection() {
  return (
    <section className="px-4 py-12">
      <div className="mx-auto max-w-3xl">
        <div className="mb-6 flex items-center justify-center gap-3">
          <h2 className="text-3xl font-bold">What each step costs</h2>
          <DemoBadge />
        </div>
        <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
          <table className="w-full text-left text-sm">
            <thead className="bg-muted/50 text-muted-foreground">
              <tr>
                <th scope="col" className="px-4 py-3 font-medium">
                  Step
                </th>
                <th scope="col" className="px-4 py-3 font-medium">
                  Price
                </th>
                <th scope="col" className="px-4 py-3 font-medium">
                  Who pays
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {AGENT_PRICES.map((row) => (
                <tr key={row.step}>
                  <td className="px-4 py-3 font-medium text-foreground">
                    {row.step}
                  </td>
                  <td className="px-4 py-3 text-foreground">{row.display}</td>
                  <td className="px-4 py-3 text-muted-foreground">
                    {row.whoPays}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

function ExampleSection() {
  const total = exampleTotalFees();
  return (
    <section className="px-4 py-12">
      <div className="mx-auto max-w-3xl">
        <h2 className="mb-8 text-center text-3xl font-bold">
          Example: a Costa Rica booking
        </h2>
        <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
          <ProcessStepper currentStep={EXAMPLE_STEPS.length + 1} steps={EXAMPLE_STEPS} />
          <p className="mt-8 border-t border-border pt-4 text-sm font-medium text-foreground">
            Total fees: {total.toFixed(2)} USDC
          </p>
        </div>
      </div>
    </section>
  );
}

function SafetySection() {
  return (
    <section className="px-4 py-12">
      <div className="mx-auto max-w-3xl">
        <h2 className="mb-8 text-center text-3xl font-bold">Your money stays safe</h2>
        <ul className="space-y-3">
          {SAFETY_POINTS.map((point) => (
            <li
              key={point}
              className="flex items-start gap-3 rounded-xl border border-border bg-card p-4"
            >
              <ShieldCheck
                className="mt-0.5 h-5 w-5 shrink-0 text-primary"
                aria-hidden="true"
              />
              <span>{point}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function FaqSection() {
  return (
    <section className="px-4 py-12">
      <div className="mx-auto max-w-3xl">
        <h2 className="mb-8 text-center text-3xl font-bold">
          Frequently asked questions
        </h2>
        <div className="space-y-3">
          {FAQ.map(({ question, answer }) => (
            <details
              key={question}
              className="group rounded-xl border border-border bg-card p-4"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between font-medium">
                {question}
                <span className="ml-4 text-muted-foreground transition-transform group-open:rotate-45">
                  +
                </span>
              </summary>
              <p className="mt-3 text-sm text-muted-foreground">{answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export function AiAssistantLanding() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <HotelHeader />
      <main>
        <HeroSection />
        <HowItWorksSection />
        <PriceTableSection />
        <ExampleSection />
        <SafetySection />
        <FaqSection />
      </main>
    </div>
  );
}

export default AiAssistantLanding;
