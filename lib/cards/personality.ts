import { Card } from "../types";

// Personality theories.
export const personality: Card[] = [
  {
    id: "per-001",
    category: "personality",
    topic: "Trait theory",
    difficulty: 1,
    question: "What are the Big Five personality traits?",
    answer:
      "The Five-Factor Model (OCEAN): Openness to experience (imaginative, curious vs conventional), Conscientiousness (organized, disciplined vs careless), Extraversion (sociable, energetic vs reserved), Agreeableness (compassionate, cooperative vs antagonistic), and Neuroticism (emotionally reactive, anxious vs stable). Derived from the lexical hypothesis and factor analysis, the Big Five are robust across cultures and predict many life outcomes; measured by instruments like the NEO-PI-R.",
    keyPoints: ["OCEAN", "lexical hypothesis + factor analysis", "cross-cultural", "NEO-PI-R"],
  },
  {
    id: "per-002",
    category: "personality",
    topic: "Psychodynamic",
    difficulty: 2,
    question: "What are Freud's structural model (id, ego, superego) and defense mechanisms?",
    answer:
      "Freud's structural model: the id (unconscious, pleasure principle, instinctual drives), the ego (reality principle, mediates between id, superego, and reality), and the superego (internalized morals/ideals). When the ego faces anxiety from conflict, it deploys defense mechanisms — e.g., repression, denial, projection, displacement, rationalization, reaction formation, sublimation, regression — to protect against unacceptable impulses/thoughts, largely unconsciously.",
    keyPoints: ["id (pleasure) / ego (reality) / superego (morals)", "ego mediates conflict", "defense mechanisms", "repression/projection/sublimation"],
  },
  {
    id: "per-003",
    category: "personality",
    topic: "Humanistic",
    difficulty: 2,
    question: "What is Maslow's hierarchy of needs and self-actualization?",
    answer:
      "Maslow proposed that human needs are arranged in a hierarchy, typically depicted as: physiological, safety, love/belonging, esteem, and self-actualization (realizing one's full potential), sometimes with self-transcendence at the top. Lower needs are generally prioritized, though the strict sequence is debated. Self-actualization — becoming everything one is capable of — reflects the humanistic emphasis on growth, meaning, and the fully functioning person.",
    keyPoints: ["hierarchy: physiological→safety→belonging→esteem→self-actualization", "growth/potential", "humanistic", "sequence debated"],
  },
  {
    id: "per-004",
    category: "personality",
    topic: "Social-cognitive",
    difficulty: 3,
    question: "What are Bandura's reciprocal determinism and self-efficacy?",
    answer:
      "Albert Bandura's social-cognitive theory proposes reciprocal determinism: behavior, personal/cognitive factors, and the environment continuously influence one another (triadic reciprocality). Self-efficacy is a person's belief in their capability to execute the behaviors needed to reach specific goals; it influences motivation, effort, persistence, and resilience. Efficacy beliefs derive from mastery experiences, vicarious experience, social persuasion, and physiological/emotional states.",
    keyPoints: ["reciprocal determinism (behavior/person/environment)", "self-efficacy = capability belief", "sources: mastery/vicarious/persuasion/arousal"],
  },
  {
    id: "per-005",
    category: "personality",
    topic: "Person-situation debate",
    difficulty: 3,
    question: "What was the person-situation debate, and how was it resolved?",
    answer:
      "Walter Mischel (1968) challenged trait theory, arguing that behavior is inconsistent across situations and better predicted by context than by broad traits ('situationism'). The resolution is interactionism: both stable traits AND situations matter, and behavior is best predicted by their interaction. Traits predict aggregated behavior over time and situations well, while specific behaviors in a single situation are more context-dependent (cf. Mischel's later CAPS model).",
    keyPoints: ["Mischel's situationism critique", "interactionism resolution", "traits predict aggregated behavior", "person × situation"],
  },
  {
    id: "per-006",
    category: "personality",
    topic: "Jung",
    difficulty: 2,
    question: "What are key Jungian concepts (analytical psychology)?",
    answer:
      "Carl Jung's analytical psychology includes the personal unconscious and the collective unconscious (shared, inherited), populated by archetypes (universal symbols like the shadow, anima/animus, persona, self). He introduced psychological types — attitudes of introversion/extraversion and functions (thinking, feeling, sensation, intuition) — which influenced later type measures. The goal of development is individuation: integrating conscious and unconscious into a unified self.",
    keyPoints: ["collective unconscious + archetypes", "shadow/anima/persona/self", "introversion/extraversion + functions", "individuation"],
  },
];
