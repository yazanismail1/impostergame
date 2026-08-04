import { Card } from "../types";

// Developmental psychology.
export const developmental: Card[] = [
  {
    id: "dev-001",
    category: "developmental",
    topic: "Cognitive development",
    difficulty: 2,
    question: "What are Piaget's four stages of cognitive development?",
    answer:
      "(1) Sensorimotor (0–2): learning through senses/actions; develops object permanence. (2) Preoperational (2–7): symbolic thought and language, but egocentrism and lack of conservation. (3) Concrete operational (7–11): logical thought about concrete events, conservation, reversibility. (4) Formal operational (11+): abstract and hypothetical-deductive reasoning. Piaget saw development as driven by assimilation and accommodation toward equilibration.",
    keyPoints: ["sensorimotor: object permanence", "preoperational: egocentrism/no conservation", "concrete: conservation/logic", "formal: abstract reasoning"],
  },
  {
    id: "dev-002",
    category: "developmental",
    topic: "Attachment",
    difficulty: 2,
    question: "What attachment styles did Ainsworth's Strange Situation identify?",
    answer:
      "Building on Bowlby's attachment theory, Mary Ainsworth's Strange Situation identified: Secure (distressed at separation, comforted at reunion — from sensitive caregiving); Insecure-Avoidant (little distress, avoids caregiver); Insecure-Ambivalent/Resistant (intense distress, hard to soothe, ambivalent at reunion). Main & Solomon later added Disorganized (contradictory, fearful behavior, often linked to frightening/abusive caregiving). Early attachment shapes internal working models of relationships.",
    keyPoints: ["Bowlby/Ainsworth", "secure", "avoidant", "ambivalent/resistant", "disorganized", "internal working models"],
  },
  {
    id: "dev-003",
    category: "developmental",
    topic: "Psychosocial development",
    difficulty: 2,
    question: "What is the framework of Erikson's psychosocial stages?",
    answer:
      "Erik Erikson proposed 8 stages across the lifespan, each a psychosocial crisis to resolve: Trust vs Mistrust (infancy), Autonomy vs Shame/Doubt (toddler), Initiative vs Guilt (preschool), Industry vs Inferiority (school age), Identity vs Role Confusion (adolescence), Intimacy vs Isolation (young adult), Generativity vs Stagnation (midlife), and Integrity vs Despair (old age). Successful resolution builds a virtue/ego strength.",
    keyPoints: ["8 lifespan stages", "psychosocial crises", "trust→identity→intimacy→integrity", "ego strengths"],
  },
  {
    id: "dev-004",
    category: "developmental",
    topic: "Moral development",
    difficulty: 3,
    question: "What are Kohlberg's levels of moral development, and a key critique?",
    answer:
      "Kohlberg proposed three levels: Preconventional (morality based on punishment/reward and self-interest), Conventional (based on social approval and law/order), and Postconventional (based on social contract and universal ethical principles), each with two stages. Carol Gilligan critiqued it as reflecting a male 'justice' orientation and under-representing a female-associated 'ethic of care'; the theory has also been criticized for cultural bias.",
    keyPoints: ["preconventional/conventional/postconventional", "punishment→law→principles", "Gilligan's ethic of care critique", "cultural bias"],
  },
  {
    id: "dev-005",
    category: "developmental",
    topic: "Sociocultural theory",
    difficulty: 2,
    question: "What are Vygotsky's Zone of Proximal Development and scaffolding?",
    answer:
      "Vygotsky's sociocultural theory emphasizes that cognitive development is driven by social interaction and culture. The Zone of Proximal Development (ZPD) is the gap between what a learner can do independently and what they can achieve with guidance from a more knowledgeable other. Scaffolding is the tailored support provided within the ZPD, gradually withdrawn as competence grows. This contrasts with Piaget's more individual, stage-based view.",
    keyPoints: ["social/cultural basis", "ZPD = independent vs assisted", "scaffolding = withdrawn support", "more knowledgeable other"],
  },
  {
    id: "dev-006",
    category: "developmental",
    topic: "Temperament",
    difficulty: 2,
    question: "What is temperament, and what is 'goodness of fit'?",
    answer:
      "Temperament refers to biologically based, early-appearing individual differences in reactivity and self-regulation (e.g., Thomas & Chess's easy, difficult, and slow-to-warm-up types). 'Goodness of fit' is the match between a child's temperament and the demands/expectations of their environment (especially caregiving); a good fit promotes healthy adjustment, while a poor fit increases risk for difficulties. It highlights interaction between nature and environment.",
    keyPoints: ["biological, early individual differences", "easy/difficult/slow-to-warm-up", "goodness of fit = temperament × environment", "nature × nurture"],
  },
  {
    id: "dev-007",
    category: "developmental",
    topic: "Nature-nurture",
    difficulty: 3,
    question: "What do the concepts of heritability and gene-environment interaction contribute to the nature-nurture debate?",
    answer:
      "Heritability is the proportion of variance in a trait within a population attributable to genetic differences — it is a population statistic, not a fixed value for an individual, and can change with environment. Gene-environment interaction (e.g., diathesis-stress; differential susceptibility) shows genes and environments jointly shape outcomes: the same genotype yields different phenotypes across environments. This reframes nature vs nurture as nature AND nurture, interacting (also via epigenetics).",
    keyPoints: ["heritability = population variance, not individual", "GxE interaction", "diathesis-stress", "epigenetics", "nature AND nurture"],
  },
];
