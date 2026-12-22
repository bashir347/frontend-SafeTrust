/**
 * Demo data for public marketing pages.
 *
 * Values here are placeholders until the backend exposes the real price
 * config. They must change in one place only, so the page never hardcodes
 * fees, rates, or role payments directly.
 */

export interface AgentPriceRow {
  /** Step label shown in the price table. */
  step: string;
  /** Numeric amount in USDC. `null` means the price is not a fixed fee. */
  amount: number | null;
  /** Who pays for this step. */
  whoPays: string;
  /** Exact display string for the price column (preserves decimals like 0.005). */
  display: string;
}

/**
 * Agent-assisted booking fees shown on the public /ai-assistant page.
 *
 * The final prices come from the backend price config; these are demo values.
 */
export const AGENT_PRICES: AgentPriceRow[] = [
  {
    step: "Search stays",
    amount: 0,
    whoPays: "–",
    display: "Free",
  },
  {
    step: "Check a property",
    amount: 0.005,
    whoPays: "Assistant",
    display: "0.005 USDC",
  },
  {
    step: "Hold a room (15 minutes)",
    amount: 0.01,
    whoPays: "Assistant",
    display: "0.01 USDC",
  },
  {
    step: "Booking fee",
    amount: 0.1,
    whoPays: "Assistant",
    display: "0.10 USDC",
  },
  {
    step: "Deposit",
    amount: null,
    whoPays: "You, into escrow",
    display: "Price of the stay",
  },
];
