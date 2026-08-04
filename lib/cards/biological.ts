import { Card } from "../types";

// Biological bases of behavior.
export const biological: Card[] = [
  {
    id: "bio-001",
    category: "biological",
    topic: "Neurotransmitters",
    difficulty: 2,
    question: "Name key neurotransmitters and their broad roles in psychopathology.",
    answer:
      "Serotonin (mood, anxiety, sleep, appetite; implicated in depression/OCD — target of SSRIs). Dopamine (reward, motivation, movement; excess linked to positive symptoms of schizophrenia, deficits to Parkinson's; involved in addiction). Norepinephrine (arousal, stress/fight-or-flight; depression, anxiety). GABA (primary inhibitory transmitter; anxiety, target of benzodiazepines). Glutamate (primary excitatory transmitter; learning; implicated in schizophrenia). Acetylcholine (memory; Alzheimer's).",
    keyPoints: ["serotonin (mood/SSRIs)", "dopamine (reward/psychosis)", "norepinephrine (arousal)", "GABA inhibitory", "glutamate excitatory", "ACh memory"],
  },
  {
    id: "bio-002",
    category: "biological",
    topic: "Psychopharmacology",
    difficulty: 2,
    question: "What are the major classes of antidepressants and how do they broadly work?",
    answer:
      "SSRIs (e.g., fluoxetine, sertraline) block serotonin reuptake — first-line, favorable side-effect profile. SNRIs (venlafaxine, duloxetine) block serotonin and norepinephrine reuptake. TCAs (amitriptyline) — older, effective but more side effects/overdose risk. MAOIs (phenelzine) — inhibit monoamine oxidase, effective but require dietary restrictions (tyramine) to avoid hypertensive crisis. Antidepressants typically take 2–6 weeks for full effect.",
    keyPoints: ["SSRIs first-line", "SNRIs", "TCAs (older, side effects)", "MAOIs (dietary restrictions)", "2–6 week onset"],
  },
  {
    id: "bio-003",
    category: "biological",
    topic: "Neuroanatomy",
    difficulty: 2,
    question: "What are the roles of the amygdala, hippocampus, and prefrontal cortex in emotion and clinical disorders?",
    answer:
      "Amygdala: rapid processing of threat/fear and emotional salience; hyperactive in anxiety/PTSD. Hippocampus: formation of new declarative/episodic memories and contextualizing; volume reductions associated with PTSD and chronic stress/depression. Prefrontal cortex (esp. ventromedial/dorsolateral): executive function, emotion regulation, and top-down inhibition of the amygdala; hypoactivity linked to impaired regulation in mood, anxiety, and impulse-control disorders.",
    keyPoints: ["amygdala = fear/threat (anxiety/PTSD)", "hippocampus = memory (PTSD/stress)", "PFC = regulation/executive control", "PFC–amygdala circuit"],
  },
  {
    id: "bio-004",
    category: "biological",
    topic: "Stress physiology",
    difficulty: 3,
    question: "What is the HPA axis and its relevance to stress and depression?",
    answer:
      "The hypothalamic-pituitary-adrenal (HPA) axis is the body's central stress-response system: the hypothalamus releases CRH → pituitary releases ACTH → adrenal cortex releases cortisol. Cortisol mobilizes energy and normally feeds back to shut off the axis. Chronic stress and depression are associated with HPA dysregulation (elevated cortisol, impaired negative feedback), which can damage the hippocampus and is studied via the dexamethasone suppression test.",
    keyPoints: ["hypothalamus→pituitary→adrenal", "CRH→ACTH→cortisol", "negative feedback", "dysregulated in chronic stress/depression"],
  },
  {
    id: "bio-005",
    category: "biological",
    topic: "Psychopharmacology",
    difficulty: 3,
    question: "How do typical and atypical antipsychotics differ?",
    answer:
      "Typical (first-generation) antipsychotics (e.g., haloperidol, chlorpromazine) primarily block D2 dopamine receptors; effective for positive symptoms but carry high risk of extrapyramidal symptoms (EPS) and tardive dyskinesia. Atypical (second-generation) antipsychotics (e.g., risperidone, olanzapine, clozapine) act on both dopamine and serotonin (5-HT2A) receptors; lower EPS risk and some benefit for negative symptoms, but greater metabolic side effects (weight gain, diabetes). Clozapine is uniquely effective for treatment-resistant cases but requires blood monitoring (agranulocytosis).",
    keyPoints: ["typical = D2 block, high EPS", "atypical = D2 + 5-HT2A, metabolic effects", "clozapine for resistant cases", "tardive dyskinesia"],
  },
  {
    id: "bio-006",
    category: "biological",
    topic: "Nervous system",
    difficulty: 1,
    question: "What is the role of the autonomic nervous system in emotion and anxiety?",
    answer:
      "The autonomic nervous system regulates involuntary bodily functions and has two branches. The sympathetic branch drives the 'fight-or-flight' response (↑ heart rate, ↑ respiration, pupil dilation, ↓ digestion) via adrenaline — overactive in anxiety and panic. The parasympathetic branch drives 'rest-and-digest' recovery, restoring homeostasis. Many anxiety symptoms (palpitations, sweating, trembling) reflect sympathetic arousal, which relaxation and breathing techniques aim to counter.",
    keyPoints: ["sympathetic = fight-or-flight", "parasympathetic = rest-and-digest", "anxiety = sympathetic arousal", "relaxation counters it"],
  },
];
