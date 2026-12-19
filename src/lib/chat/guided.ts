/**
 * Guided order flow: collects flavour, occasion, quantity, date, customisation,
 * cake message, delivery/takeaway (+ address if Home Delivery) and customer name,
 * then builds the WhatsApp order card. Keys match chat.order.fields.
 */
import { cakes } from "@/data/cakes";

export type GuidedStep = {
  key: string;
  question: string;
  chips?: string[];
  /** Answers that mean "nothing to add": not written to the order. */
  skip?: string[];
  /** Optional predicate; if false, this step is skipped automatically. */
  when?: (answers: Record<string, string | undefined>) => boolean;
};

export const guidedSteps: GuidedStep[] = [
  {
    key: "flavour",
    question: "Which cake flavour would you like?",
    chips: [
      ...cakes
        .filter((c) => c.featured)
        .slice(0, 4)
        .map((c) => c.name),
      "Custom / Not sure yet",
    ],
    skip: ["Custom / Not sure yet"],
  },
  {
    key: "occasion",
    question: "What's the occasion?",
    chips: ["Birthday", "Anniversary", "Wedding", "Kids' party", "Theme party"],
  },
  {
    key: "size",
    question: "How much quantity / weight do you need?",
    chips: [
      "500g (Half kg)",
      "1 kg",
      "1.5 kg",
      "2 kg",
      "Custom / Multi-tier",
    ],
  },
  {
    key: "date",
    question: "When do you need the cake? (Date & time)",
    chips: ["Tomorrow", "This weekend", "Next week"],
  },
  {
    key: "design",
    question:
      "Any customisation needed? (Colours, theme, eggless, heart shape or photo cake)",
    chips: [
      "Standard design",
      "Eggless",
      "Heart shape",
      "Photo cake",
      "Custom theme",
    ],
  },
  {
    key: "message",
    question: "What message should we write on the cake?",
    chips: ["Happy Birthday", "Happy Anniversary", "No message"],
    skip: ["No message"],
  },
  {
    key: "deliveryType",
    question: "Would you like Home Delivery or Takeaway?",
    chips: ["Home Delivery", "Takeaway"],
  },
  {
    key: "address",
    question: "Please share your delivery address / location:",
    when: (answers) => /delivery/i.test(answers.deliveryType ?? ""),
  },
  {
    key: "name",
    question: "And may I have your name for the order?",
  },
];
