import type providers from "./providers.json";

/** Fictional examples only. The preview, tour, and citations share one set of quotes. */
export const PEOPLE = {
  Maya: 774909,
  Jordan: 2379004,
  Alex: 1239291,
  Sam: 220453,
};

export type Speaker = keyof typeof PEOPLE;
export type Platform = keyof typeof providers;
export type Excerpt = { speaker: Speaker; time: string; text: string };
export type Meeting = {
  title: string;
  date: string;
  platform: Platform;
  duration: string;
  summary: string;
  draft: string;
  decision: string;
  tasks: { text: string; source: Excerpt }[];
  transcript: Excerpt[];
  note: string;
};

const illustration: Excerpt = {
  speaker: "Alex",
  time: "04:12",
  text: "I’ll finish the welcome illustrations by Thursday and drop them into the prototype.",
};
const checklist: Excerpt = {
  speaker: "Jordan",
  time: "11:40",
  text: "I’ll run the launch checklist on Friday morning, before we switch it on.",
};
const pricing: Excerpt = {
  speaker: "Maya",
  time: "18:26",
  text: "Let’s ship onboarding on Friday and move the pricing test to next sprint. That way we’ll know which change helped.",
};
const partners: Excerpt = {
  speaker: "Sam",
  time: "28:05",
  text: "I’ll send our partners a walkthrough of the new flow this afternoon.",
};
const design: Excerpt = {
  speaker: "Alex",
  time: "07:30",
  text: "If we change the price and the welcome screen together, how will we know which one improved sign-ups?",
};
const prototype: Excerpt = {
  speaker: "Maya",
  time: "14:25",
  text: "I’ll share the prototype with support today. We’ll keep the welcome screen to one question.",
};
const plan: Excerpt = {
  speaker: "Jordan",
  time: "06:10",
  text: "The first plan is to launch the pricing test and onboarding together on Friday.",
};
const metrics: Excerpt = {
  speaker: "Sam",
  time: "21:05",
  text: "Let’s track sign-ups and first projects. I’ll put both numbers in the launch report.",
};

export const MEETINGS: Meeting[] = [
  {
    title: "Weekly product sync",
    date: "Today, 10:30 AM",
    platform: "Google Meet",
    duration: "32:18",
    summary: "The new onboarding flow will launch on Friday. The team pushed the pricing test to next sprint so they can measure each change separately.",
    draft: "Friday’s launch is for onboarding only. Jordan will run the checklist that morning. The pricing experiment moves to next sprint to isolate its impact.",
    decision: "Launch onboarding first. Test pricing next sprint.",
    tasks: [
      { text: "Finish the welcome illustrations", source: illustration },
      { text: "Run the launch checklist", source: checklist },
      { text: "Send the partner walkthrough", source: partners },
    ],
    transcript: [illustration, checklist, pricing, partners],
    note: "Check sign-ups on Monday. Compare them with last week’s numbers before we start the pricing test.",
  },
  {
    title: "Design review",
    date: "Yesterday, 2:00 PM",
    platform: "Zoom",
    duration: "24:36",
    summary: "The welcome screen is down to one question. Alex raised a concern about measuring two changes at once.",
    draft: "Maya will share the one-question prototype with support. Alex asked how the team would measure sign-ups if pricing changed at the same time.",
    decision: "Keep one question on the welcome screen.",
    tasks: [{ text: "Share the prototype with support", source: prototype }],
    transcript: [design, prototype],
    note: "Ask support if the new welcome question is clear to first-time users.",
  },
  {
    title: "Launch planning",
    date: "Last Friday, 9:00 AM",
    platform: "Microsoft Teams",
    duration: "45:10",
    summary: "The initial plan pairs a pricing test with a new onboarding flow. Sign-ups and first projects will be the measures of success.",
    draft: "Jordan proposed a combined launch on Friday. Sam will report the two agreed metrics: sign-ups and first projects.",
    decision: "Measure sign-ups and first projects.",
    tasks: [{ text: "Add both metrics to the launch report", source: metrics }],
    transcript: [plan, metrics],
    note: "Review the proposed schedule in the next product sync.",
  },
];

export const BRIEFINGS = [
  { title: "Partner check-in", date: "Today, 3:30 PM", from: MEETINGS[0], source: partners },
  { title: "Design critique", date: "Tomorrow, 9:00 AM", from: MEETINGS[1], source: prototype },
  { title: "Launch review", date: "Friday, 2:00 PM", from: MEETINGS[2], source: metrics },
];

export const HISTORY = [
  { label: "Proposed", meeting: MEETINGS[2], source: plan },
  { label: "Question raised", meeting: MEETINGS[1], source: design },
  { label: "Decided", meeting: MEETINGS[0], source: pricing },
];

type SampleQuestion = {
  question: string;
  answer: string;
  sources: { meeting: Meeting; source: Excerpt; scopedAnswer?: string }[];
  file: string;
};

export const QUESTIONS: SampleQuestion[] = [
  {
    question: "Why did we move the pricing test?",
    answer: "The team wants to see whether the new onboarding flow improves sign-ups on its own. Onboarding goes live Friday. The pricing test moves to next sprint.",
    sources: [
      {
        ...HISTORY[1],
        scopedAnswer: "Alex questioned how to measure sign-ups if both changes went live together. No new date was set in this review.",
      },
      {
        ...HISTORY[2],
        scopedAnswer: "Maya moved the pricing test to next sprint so each change can be measured separately. Onboarding still launches Friday.",
      },
      {
        ...HISTORY[0],
        scopedAnswer: "Jordan proposed launching both changes on Friday. This meeting doesn’t say why the pricing test moved.",
      },
    ],
    file: "decision",
  },
  {
    question: "Who owns Friday’s launch?",
    answer: "Alex will finish the welcome illustrations, Jordan will run the launch checklist, and Sam will send the walkthrough to partners.",
    sources: MEETINGS[0].tasks.map(({ source }) => ({ meeting: MEETINGS[0], source })),
    file: "owners",
  },
  {
    question: "What should I ask Sam?",
    answer: "Ask Sam if the partners received the walkthrough and whether the launch report includes sign-ups and first projects.",
    sources: [
      {
        meeting: MEETINGS[0],
        source: partners,
        scopedAnswer: "Ask Sam whether the partners received the walkthrough of the new flow.",
      },
      {
        meeting: MEETINGS[2],
        source: metrics,
        scopedAnswer: "Ask Sam if the launch report includes both sign-ups and first projects.",
      },
    ],
    file: "follow-up",
  },
];
