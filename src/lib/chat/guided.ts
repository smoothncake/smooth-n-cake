/**
 * Offline order flow: when no AI provider answers, the chat still takes an order by asking one
 * question at a time and then shows the WhatsApp order card. Keys match chat.order.fields.
 */
import { cakes } from "@/data/cakes";

export type GuidedStep = {
  key: string;
  question: string;
  chips?: string[];
  /** Answers that mean "nothing to add": not written to the order. */
  skip?: string[];
};

export const guidedSteps: GuidedStep[] = [
  {
    key: "occasion",
    question: "Lovely, let's plan it together. What's the occasion?",
    chips: ["Birthday", "Anniversary", "Wedding", "Kids' party", "Theme party"],
  },
  {
    key: "for",
    question: "Who is the cake for?",
    chips: ["My friend", "My partner", "My child", "My parents", "Myself"],
  },
  {
    key: "date",
    question: "What date do you need it?",
  },
  {
    key: "flavour",
    question: "Which flavour would you like?",
    chips: [...cakes.slice(0, 4).map((c) => c.name), "Not sure yet"],
    skip: ["Not sure yet"],
  },
  {
    key: "size",
    question: "Roughly how many guests, or what size?",
    chips: ["Up to 10", "10–20", "20–40", "40+"],
  },
  {
    key: "design",
    question:
      "Any design, colours or theme in mind? You can also send reference photos on WhatsApp.",
    chips: ["Keep it simple"],
  },
  {
    key: "message",
    question: "What should we write on the cake?",
    chips: ["No message"],
    skip: ["No message"],
  },
  {
    key: "name",
    question: "And may I have your name for the order?",
  },
];
