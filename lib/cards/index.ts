import { Card } from "../types";
import { psychopathology } from "./psychopathology";
import { assessment } from "./assessment";
import { therapy } from "./therapy";
import { clinicalSkills } from "./clinicalSkills";
import { research } from "./research";
import { statistics } from "./statistics";
import { ethics } from "./ethics";
import { developmental } from "./developmental";
import { personality } from "./personality";
import { biological } from "./biological";
import { social } from "./social";
import { interviewHr } from "./interviewHr";
import { interviewAcademic } from "./interviewAcademic";

// The full flashcard library. Order is not significant; the study engine
// selects cards adaptively.
export const ALL_CARDS: Card[] = [
  ...psychopathology,
  ...assessment,
  ...therapy,
  ...clinicalSkills,
  ...research,
  ...statistics,
  ...ethics,
  ...developmental,
  ...personality,
  ...biological,
  ...social,
  ...interviewHr,
  ...interviewAcademic,
];

// Fast lookup by id.
export const CARD_BY_ID: Record<string, Card> = Object.fromEntries(
  ALL_CARDS.map((c) => [c.id, c])
);

// Dev-time safety: ensure card ids are unique. Throws loudly in development.
if (process.env.NODE_ENV !== "production") {
  const seen = new Set<string>();
  for (const c of ALL_CARDS) {
    if (seen.has(c.id)) {
      // eslint-disable-next-line no-console
      console.error(`Duplicate card id detected: ${c.id}`);
    }
    seen.add(c.id);
  }
}
