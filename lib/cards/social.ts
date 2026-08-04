import { Card } from "../types";

// Social psychology.
export const social: Card[] = [
  {
    id: "soc-001",
    category: "social",
    topic: "Attribution",
    difficulty: 2,
    question: "What is the fundamental attribution error?",
    answer:
      "The fundamental attribution error (correspondence bias) is the tendency to overattribute others' behavior to internal/dispositional causes (their character) while underweighting situational factors. In contrast, we tend to attribute our own behavior more to the situation (the actor-observer asymmetry). It is clinically relevant to how clients interpret their own and others' actions, and to clinicians avoiding overly dispositional formulations.",
    keyPoints: ["overattribute others' behavior to disposition", "underweight situation", "actor-observer asymmetry", "clinical relevance"],
  },
  {
    id: "soc-002",
    category: "social",
    topic: "Cognitive dissonance",
    difficulty: 2,
    question: "What is cognitive dissonance theory?",
    answer:
      "Festinger's theory holds that holding inconsistent cognitions (beliefs, attitudes, behaviors) creates psychological discomfort (dissonance) that motivates people to reduce it — by changing an attitude, adding consonant cognitions, or minimizing the inconsistency. It explains attitude change after counter-attitudinal behavior (e.g., the classic $1/$20 study) and is relevant to motivational interviewing, where eliciting the client's own change talk resolves the dissonance between values and behavior.",
    keyPoints: ["inconsistent cognitions → discomfort", "motivation to reduce", "attitude change", "relevant to MI"],
  },
  {
    id: "soc-003",
    category: "social",
    topic: "Social influence",
    difficulty: 2,
    question: "What did Milgram's obedience and Asch's conformity studies demonstrate?",
    answer:
      "Asch's conformity experiments showed that people often conform to a unanimous majority's obviously wrong judgment (normative and informational social influence). Milgram's obedience studies showed that ordinary people would administer what they believed were dangerous shocks when instructed by an authority figure, demonstrating the power of situational authority over personal conscience. Both underscore that situations powerfully shape behavior — a central theme of social psychology (and both raised major research-ethics concerns).",
    keyPoints: ["Asch = conformity to majority", "normative/informational influence", "Milgram = obedience to authority", "situational power + ethics concerns"],
  },
  {
    id: "soc-004",
    category: "social",
    topic: "Stereotyping & bias",
    difficulty: 3,
    question: "Differentiate stereotypes, prejudice, and discrimination, and define implicit bias.",
    answer:
      "Stereotype = a cognitive belief/generalization about a group. Prejudice = an affective/emotional negative attitude toward a group. Discrimination = the behavioral component, unjust treatment based on group membership. Implicit bias refers to automatic, unconscious associations that can influence judgments/behavior even in people who consciously reject prejudice (often studied with the Implicit Association Test). These are clinically important for recognizing bias in diagnosis and treatment.",
    keyPoints: ["stereotype = cognition", "prejudice = affect", "discrimination = behavior", "implicit bias = unconscious (IAT)"],
  },
  {
    id: "soc-005",
    category: "social",
    topic: "Group processes",
    difficulty: 2,
    question: "What are the bystander effect and diffusion of responsibility?",
    answer:
      "The bystander effect is the finding that individuals are less likely to help a victim when others are present. A key mechanism is diffusion of responsibility — the felt responsibility to act is shared/diluted among all onlookers, so each person feels less personally obligated. Other factors include pluralistic ignorance (using others' inaction to judge the situation as non-emergency) and evaluation apprehension. Latané and Darley's decision model outlines the steps required to intervene.",
    keyPoints: ["less helping when others present", "diffusion of responsibility", "pluralistic ignorance", "Latané & Darley"],
  },
];
