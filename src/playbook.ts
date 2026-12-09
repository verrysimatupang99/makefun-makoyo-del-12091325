type PlaybookStep = {
  hours: string;
  action: string;
  detail: string;
};

const steps: PlaybookStep[] = [
  {
    hours: "H0-4",
    action: "BUILD",
    detail:
      "With AI, build a med-spa owner's missing $250 mobile offer page in Netlify: treatment menu, reviews, Cal.com consult button.",
  },
  {
    hours: "H4-24",
    action: "SELL",
    detail:
      "Meta Ad Library>US>Active>\"laser hair removal\". Buyer/pain: owner-run med spa paying for clicks to an unbookable special; after-hours leads go cold. Customize 60 demos; Instagram DM + clinic form. Script: \"Your live [offer] ad clicks to [destination] with no way to book the offer. I built this page for [Clinic]: [link]. $250, live tomorrow, pay only after a test booking. Want it live?\" Target 2 yeses from 60 (3.3%); if short, send 20 more.",
  },
  {
    hours: "H24-34",
    action: "CLOSE",
    detail:
      "On the owner's Instagram/form reply, send the $250-page intake: \"Reply with offer terms, hours, booking link or staff email, approved logo/photos.\"",
  },
  {
    hours: "H34-66",
    action: "SHIP+COLLECT",
    detail:
      "AI swaps in clinic details, connects booking and phone-tests it. Send the med-spa owner: \"Test passed: [link]. Approve the offer page, pay $250: [Stripe]; files follow payment.\" 2x$250=$500 by H66; $0 spent.",
  },
];

export function renderPlaybook(): string {
  return steps
    .map((step, index) => `${index + 1} ${step.hours} ${step.action}. ${step.detail}`)
    .join("\n");
}
