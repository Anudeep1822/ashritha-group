/* Chit fund content. Schemes, auction results and figures are samples for education. */

/** Foreman's commission used by every calculation on the site, as a percentage of the chit value. */
export const COMMISSION_PCT = 5;

/** The six stops on the hero wheel. Captions are written in HubWheel because they use live numbers. */
export const HUB_STEPS = [
  "Group forms",
  "Everyone pays",
  "Monthly auction",
  "Winner takes the pot",
  "Dividend shared",
  "Repeat to the end",
] as const;

export type Scheme = { name: string; purpose: string; monthly: number; members: number };

/** `members` is also the number of months. */
export const SCHEMES: Scheme[] = [
  { name: "Kutumba", purpose: "For household goals", monthly: 5000, members: 20 },
  { name: "Vidya", purpose: "For school and college fees", monthly: 10000, members: 25 },
  { name: "Vyapar", purpose: "For shop stock and working capital", monthly: 20000, members: 25 },
  { name: "Griha", purpose: "Towards a home down payment", monthly: 25000, members: 40 },
  { name: "Udyog", purpose: "For business expansion", monthly: 50000, members: 50 },
];

export type AuctionResult = { group: string; month: number; discountPct: number; chitValue: number; members: number };

export const AUCTION_RESULTS: AuctionResult[] = [
  { group: "AG-250", month: 9, discountPct: 18, chitValue: 250000, members: 25 },
  { group: "AG-100", month: 14, discountPct: 11, chitValue: 100000, members: 20 },
  { group: "AG-500", month: 4, discountPct: 24, chitValue: 500000, members: 25 },
  { group: "AG-1000", month: 21, discountPct: 12, chitValue: 1000000, members: 40 },
];

/** Dividend each member gets from one auction: the discount, less commission, shared equally. */
export const dividendPerMember = (result: AuctionResult) =>
  (result.chitValue * (result.discountPct - COMMISSION_PCT)) / 100 / result.members;

export const VISIT_CHECKLIST = [
  "Photo identity proof",
  "Address proof",
  "Two passport-size photographs",
  "Bank account details for payouts",
  "Income proof or business papers",
  "Details of a guarantor, needed when you take the pot early",
  "Your questions, written down",
];

export const FAQ: readonly (readonly [question: string, answer: string])[] = [
  ["What is a ticket?", "One share in a chit group. A group of 25 has 25 tickets, and you can hold more than one."],
  [
    "What is the dividend?",
    "When a member accepts a discount to take the pot, that discount, less the foreman's commission, is shared equally among all members. It reduces what each one pays that month.",
  ],
  [
    "Do I stop paying once I take the pot?",
    "No. Every member pays every month until the term ends, whether or not they have taken the pot.",
  ],
  [
    "What is the foreman's commission?",
    "The fee the company earns for running the group. The Chit Funds Act sets a ceiling on it, and the sample schemes on this page use 5% of the chit value.",
  ],
  [
    "Why is security asked for?",
    "A member who takes the pot early still owes the remaining instalments. Security or a guarantor protects the other members.",
  ],
  [
    "Are the schemes on this page real?",
    "No. They are samples that explain how a chit works. Ask a branch for the schemes on offer and read the agreement.",
  ],
];

/** The worked example followed through the six-step explainer. */
export const EXAMPLE = {
  members: 20,
  monthly: 5000,
  chitValue: 100000,
  commission: 5000, // 5% of the chit value
  bid: { min: 60000, max: 95000, step: 1000, start: 75000 },
};

/** Limits of the planner sliders. */
export const PLANNER = {
  monthly: { min: 2000, max: 50000, step: 1000, start: 10000 },
  members: { min: 10, max: 50, step: 5, start: 25 },
  discountPct: { min: 5, max: 30, step: 1, start: 20 },
  takeMonth: { start: 10 },
};
