import { Card } from "../types";

// Psychopathology & DSM-5-TR. Accurate to DSM-5-TR (2022) where diagnostic
// criteria are referenced. Kept concise but exam-accurate.
export const psychopathology: Card[] = [
  {
    id: "psy-001",
    category: "psychopathology",
    topic: "Mood disorders",
    difficulty: 1,
    question: "What are the core diagnostic requirements for Major Depressive Disorder (MDD)?",
    answer:
      "At least 5 of 9 symptoms present during the same 2-week period, representing a change from prior functioning, with at least one being (1) depressed mood or (2) loss of interest/pleasure (anhedonia). The other symptoms: significant weight/appetite change, insomnia/hypersomnia, psychomotor agitation/retardation, fatigue, worthlessness/guilt, reduced concentration, recurrent thoughts of death/suicidality. Symptoms cause clinically significant distress/impairment and are not attributable to a substance or medical condition. Remember the mnemonic SIG E CAPS.",
    keyPoints: ["5 of 9 symptoms", "2 weeks", "mood or anhedonia required", "SIG E CAPS", "impairment"],
  },
  {
    id: "psy-002",
    category: "psychopathology",
    topic: "Mood disorders",
    difficulty: 2,
    question: "How does Persistent Depressive Disorder (dysthymia) differ from MDD?",
    answer:
      "Persistent Depressive Disorder is a chronic depressed mood for most of the day, more days than not, for at least 2 years (1 year in children/adolescents), plus at least 2 of: appetite change, sleep change, low energy, low self-esteem, poor concentration, hopelessness. The key contrast is chronicity over severity: fewer symptoms are required than MDD but they must persist. A person can have 'double depression' when an MDD episode is superimposed on chronic dysthymia.",
    keyPoints: ["2 years chronic", "fewer symptoms than MDD", "chronicity", "double depression"],
  },
  {
    id: "psy-003",
    category: "psychopathology",
    topic: "Bipolar disorders",
    difficulty: 2,
    question: "Distinguish a manic episode from a hypomanic episode.",
    answer:
      "A manic episode requires ≥1 week (or any duration if hospitalization is needed) of abnormally elevated/irritable mood and increased energy, plus ≥3 symptoms (DIG FAST), causing marked impairment, psychosis, or hospitalization. A hypomanic episode requires ≥4 days of the same symptom picture but WITHOUT marked impairment, psychosis, or hospitalization, though the change is observable by others. Bipolar I requires a manic episode; Bipolar II requires a hypomanic episode plus a major depressive episode (and never a full manic episode).",
    keyPoints: ["mania ≥1 week + impairment/psychosis", "hypomania ≥4 days no marked impairment", "DIG FAST", "BP I vs BP II"],
  },
  {
    id: "psy-004",
    category: "psychopathology",
    topic: "Anxiety disorders",
    difficulty: 1,
    question: "What defines Generalized Anxiety Disorder (GAD)?",
    answer:
      "Excessive anxiety and worry occurring more days than not for at least 6 months, about multiple events/activities, that is difficult to control, plus ≥3 of 6 symptoms (only 1 needed in children): restlessness, easily fatigued, difficulty concentrating, irritability, muscle tension, sleep disturbance. It causes significant distress/impairment and is not better explained by another disorder or substance.",
    keyPoints: ["6 months", "uncontrollable worry", "3 of 6 symptoms", "muscle tension, sleep, fatigue"],
  },
  {
    id: "psy-005",
    category: "psychopathology",
    topic: "Anxiety disorders",
    difficulty: 2,
    question: "What is a panic attack, and does having panic attacks mean a person has Panic Disorder?",
    answer:
      "A panic attack is an abrupt surge of intense fear/discomfort peaking within minutes, with ≥4 of 13 physical/cognitive symptoms (e.g., palpitations, sweating, trembling, shortness of breath, chest pain, derealization, fear of losing control/dying). Panic attacks are a specifier that can occur across many disorders. Panic DISORDER requires recurrent unexpected panic attacks PLUS ≥1 month of persistent worry about further attacks or a maladaptive change in behavior to avoid them.",
    keyPoints: ["peaks in minutes", "4 of 13 symptoms", "attacks ≠ disorder", "1 month anticipatory worry"],
  },
  {
    id: "psy-006",
    category: "psychopathology",
    topic: "OCD & related",
    difficulty: 2,
    question: "In DSM-5, where is OCD classified, and what are obsessions vs compulsions?",
    answer:
      "OCD was moved out of the anxiety disorders into its own chapter, 'Obsessive-Compulsive and Related Disorders' (which also includes body dysmorphic disorder, hoarding, trichotillomania, and excoriation). Obsessions are recurrent, intrusive, unwanted thoughts/urges/images that cause anxiety; compulsions are repetitive behaviors or mental acts performed to reduce distress or prevent a feared event, not realistically connected or clearly excessive. They must be time-consuming (>1 hr/day) or cause impairment.",
    keyPoints: ["own DSM-5 chapter", "obsessions = intrusive thoughts", "compulsions = repetitive acts", ">1 hr/day"],
  },
  {
    id: "psy-007",
    category: "psychopathology",
    topic: "Trauma",
    difficulty: 2,
    question: "What are the four symptom clusters of PTSD in DSM-5?",
    answer:
      "After exposure to actual/threatened death, serious injury, or sexual violence: (1) Intrusion — memories, nightmares, flashbacks; (2) Avoidance — of trauma-related stimuli; (3) Negative alterations in cognitions and mood — e.g., persistent negative beliefs, detachment, anhedonia; (4) Alterations in arousal and reactivity — hypervigilance, exaggerated startle, irritability, reckless behavior. Duration >1 month. DSM-5 moved PTSD out of anxiety disorders into 'Trauma- and Stressor-Related Disorders.'",
    keyPoints: ["intrusion", "avoidance", "negative cognition/mood", "arousal/reactivity", ">1 month"],
  },
  {
    id: "psy-008",
    category: "psychopathology",
    topic: "Trauma",
    difficulty: 2,
    question: "How does Acute Stress Disorder differ from PTSD?",
    answer:
      "Both follow trauma exposure and share symptom content, but they differ on timing. Acute Stress Disorder lasts from 3 days to 1 month after the trauma. If symptoms persist beyond 1 month, the diagnosis becomes PTSD. ASD requires ≥9 symptoms across five categories (intrusion, negative mood, dissociation, avoidance, arousal), treating them as a single pooled list rather than PTSD's cluster thresholds.",
    keyPoints: ["3 days to 1 month", ">1 month = PTSD", "9 pooled symptoms", "dissociation emphasized"],
  },
  {
    id: "psy-009",
    category: "psychopathology",
    topic: "Psychotic disorders",
    difficulty: 2,
    question: "What are the criteria for Schizophrenia, including the key duration requirement?",
    answer:
      "≥2 of 5 characteristic (Criterion A) symptoms for a significant portion of 1 month (or less if treated), with at least one being delusions, hallucinations, or disorganized speech. The other two are grossly disorganized/catatonic behavior and negative symptoms. Continuous signs of disturbance must persist for ≥6 months (including prodromal/residual). There must be functional decline, and schizoaffective/mood and substance/medical causes must be ruled out.",
    keyPoints: ["2 of 5, one must be delusion/hallucination/disorganized speech", "1 month active", "6 months total", "functional decline"],
  },
  {
    id: "psy-010",
    category: "psychopathology",
    topic: "Psychotic disorders",
    difficulty: 3,
    question: "Differentiate schizophreniform disorder, brief psychotic disorder, and schizophrenia by duration.",
    answer:
      "Brief psychotic disorder: ≥1 day to <1 month, with full return to premorbid functioning. Schizophreniform disorder: ≥1 month to <6 months (functional decline not required). Schizophrenia: ≥6 months total. They form a duration continuum with the same core (Criterion A) psychotic symptoms; the diagnosis is often provisional until the timeline resolves.",
    keyPoints: ["brief: 1 day–1 month", "schizophreniform: 1–6 months", "schizophrenia: ≥6 months"],
  },
  {
    id: "psy-011",
    category: "psychopathology",
    topic: "Psychotic disorders",
    difficulty: 3,
    question: "What distinguishes negative from positive symptoms of schizophrenia, and why does it matter clinically?",
    answer:
      "Positive symptoms are additions to normal experience: hallucinations, delusions, disorganized speech/behavior. Negative symptoms are reductions/absences: affective flattening, alogia (poverty of speech), avolition, anhedonia, asociality. Clinically it matters because positive symptoms respond better to antipsychotics (which block dopamine), whereas negative and cognitive symptoms are more treatment-resistant and are the strongest predictors of long-term functional outcome.",
    keyPoints: ["positive = added (hallucinations/delusions)", "negative = 5 A's", "negative predict outcome", "antipsychotics target positive"],
  },
  {
    id: "psy-012",
    category: "psychopathology",
    topic: "Personality disorders",
    difficulty: 2,
    question: "What are the three clusters of personality disorders and their theme?",
    answer:
      "Cluster A ('odd/eccentric'): Paranoid, Schizoid, Schizotypal. Cluster B ('dramatic/emotional/erratic'): Antisocial, Borderline, Histrionic, Narcissistic. Cluster C ('anxious/fearful'): Avoidant, Dependent, Obsessive-Compulsive personality disorder. A personality disorder is an enduring, pervasive, inflexible pattern deviating from cultural expectations, onset by adolescence/early adulthood, causing distress or impairment.",
    keyPoints: ["A = odd (Paranoid/Schizoid/Schizotypal)", "B = dramatic (ASPD/BPD/HPD/NPD)", "C = anxious (Avoidant/Dependent/OCPD)"],
  },
  {
    id: "psy-013",
    category: "psychopathology",
    topic: "Personality disorders",
    difficulty: 3,
    question: "What are the hallmark features of Borderline Personality Disorder?",
    answer:
      "A pervasive pattern of instability in relationships, self-image, and affect, plus marked impulsivity, with ≥5 of 9 criteria: frantic efforts to avoid abandonment; unstable intense relationships (idealization/devaluation); identity disturbance; impulsivity in ≥2 self-damaging areas; recurrent suicidal/self-harm behavior; affective instability; chronic emptiness; inappropriate intense anger; transient stress-related paranoia or dissociation. First-line treatment is DBT.",
    keyPoints: ["instability + impulsivity", "5 of 9", "fear of abandonment", "self-harm", "DBT"],
  },
  {
    id: "psy-014",
    category: "psychopathology",
    topic: "Neurodevelopmental",
    difficulty: 2,
    question: "What are the two symptom domains of Autism Spectrum Disorder in DSM-5?",
    answer:
      "(1) Persistent deficits in social communication and social interaction across contexts (social-emotional reciprocity, nonverbal communication, developing/maintaining relationships) — all three required; and (2) Restricted, repetitive patterns of behavior, interests, or activities — ≥2 of: stereotyped movements/speech, insistence on sameness, highly restricted fixated interests, hyper-/hypo-reactivity to sensory input. Symptoms present in early development; severity is specified by level of support needed. DSM-5 merged the former separate PDD diagnoses into one spectrum.",
    keyPoints: ["social communication deficits", "restricted/repetitive behaviors", "early onset", "3 support levels", "merged spectrum"],
  },
  {
    id: "psy-015",
    category: "psychopathology",
    topic: "Neurodevelopmental",
    difficulty: 1,
    question: "What are the presentations of ADHD in DSM-5?",
    answer:
      "ADHD has two symptom domains — Inattention and Hyperactivity/Impulsivity — each with 9 symptoms. For those ≥17, ≥5 symptoms in a domain are required (≥6 for children). Presentations: Predominantly Inattentive, Predominantly Hyperactive/Impulsive, or Combined. Several symptoms must be present before age 12, in ≥2 settings, causing impairment.",
    keyPoints: ["inattentive vs hyperactive/impulsive", "6 (child) / 5 (adult) symptoms", "onset before 12", "2+ settings"],
  },
  {
    id: "psy-016",
    category: "psychopathology",
    topic: "Eating disorders",
    difficulty: 2,
    question: "How do Anorexia Nervosa, Bulimia Nervosa, and Binge-Eating Disorder differ?",
    answer:
      "Anorexia Nervosa: restriction of intake leading to significantly low body weight, intense fear of weight gain, and body-image disturbance (restricting vs binge/purge subtypes). Bulimia Nervosa: recurrent binge eating with inappropriate compensatory behaviors (purging, fasting, exercise) ≥1×/week for 3 months, in someone typically at normal/above weight; self-evaluation unduly influenced by shape/weight. Binge-Eating Disorder: recurrent binges with marked distress but WITHOUT compensatory behavior. DSM-5 removed the amenorrhea criterion from anorexia.",
    keyPoints: ["anorexia = low weight + restriction", "bulimia = binge + compensation", "BED = binge, no compensation", "amenorrhea removed"],
  },
  {
    id: "psy-017",
    category: "psychopathology",
    topic: "Dissociative disorders",
    difficulty: 3,
    question: "Name the three main dissociative disorders and their defining feature.",
    answer:
      "Dissociative Identity Disorder: ≥2 distinct personality states with recurrent gaps in recall (amnesia). Dissociative Amnesia: inability to recall important autobiographical information, usually of a traumatic/stressful nature, beyond ordinary forgetting (with a 'dissociative fugue' specifier for purposeful travel/wandering). Depersonalization/Derealization Disorder: persistent/recurrent experiences of unreality or detachment from one's self (depersonalization) or surroundings (derealization), with reality testing intact.",
    keyPoints: ["DID = ≥2 identities + amnesia", "dissociative amnesia (fugue specifier)", "depersonalization/derealization intact reality testing"],
  },
  {
    id: "psy-018",
    category: "psychopathology",
    topic: "Somatic symptom disorders",
    difficulty: 3,
    question: "How does DSM-5 reframe somatic symptom disorder compared with DSM-IV somatoform disorders?",
    answer:
      "DSM-5 shifted emphasis away from 'medically unexplained symptoms' toward the person's excessive thoughts, feelings, and behaviors about their symptoms. Somatic Symptom Disorder requires ≥1 distressing somatic symptom plus disproportionate/persistent thoughts, high anxiety about health, or excessive time/energy devoted to symptoms, for >6 months — whether or not a medical cause exists. Illness Anxiety Disorder involves preoccupation with having/acquiring illness with minimal somatic symptoms.",
    keyPoints: ["focus on cognitions/behavior not 'unexplained'", "SSD: symptom + excessive response", "illness anxiety = few symptoms, high worry"],
  },
  {
    id: "psy-019",
    category: "psychopathology",
    topic: "Substance use",
    difficulty: 2,
    question: "How does DSM-5 conceptualize substance use disorders differently from DSM-IV?",
    answer:
      "DSM-5 combined the DSM-IV categories of 'abuse' and 'dependence' into a single Substance Use Disorder measured on a severity continuum: mild (2–3 criteria), moderate (4–5), severe (≥6 of 11). The 11 criteria fall into four groups: impaired control, social impairment, risky use, and pharmacological criteria (tolerance and withdrawal). DSM-5 also dropped 'legal problems' and added 'craving.'",
    keyPoints: ["merged abuse + dependence", "continuum: mild/moderate/severe", "11 criteria, 4 groups", "added craving, dropped legal"],
  },
  {
    id: "psy-020",
    category: "psychopathology",
    topic: "Differential diagnosis",
    difficulty: 3,
    question: "What is the difference between schizoaffective disorder and a mood disorder with psychotic features?",
    answer:
      "In schizoaffective disorder there is a period of ≥2 weeks of delusions or hallucinations in the ABSENCE of a major mood episode (this is the key requirement), while mood symptoms are present for the majority of the total illness. In a mood disorder with psychotic features, psychosis occurs ONLY during mood episodes. So the discriminator is whether psychosis can stand alone without mood symptoms.",
    keyPoints: ["schizoaffective: ≥2 wks psychosis without mood episode", "mood-with-psychosis: psychosis only during mood episode", "key discriminator"],
  },
  {
    id: "psy-021",
    category: "psychopathology",
    topic: "Mood disorders",
    difficulty: 3,
    question: "What is the difference between a delusion and an overvalued idea?",
    answer:
      "A delusion is a fixed false belief held with absolute conviction, not amenable to contrary evidence, and outside the person's cultural norms. An overvalued idea is a strongly held, reasonable-seeming belief that dominates the person's life and is pursued beyond the point of reason but is NOT held with delusional (unshakeable) intensity and the person can acknowledge it may be unfounded. Overvalued ideas are common in eating disorders and body dysmorphic disorder.",
    keyPoints: ["delusion = fixed, unshakeable, culturally aberrant", "overvalued idea = strong but not absolute", "insight difference"],
    choices: [
      "A delusion can be corrected with evidence; an overvalued idea cannot",
      "A delusion is held with absolute conviction and is culturally aberrant; an overvalued idea is strongly held but not unshakeable",
      "They are synonyms",
      "An overvalued idea is always psychotic",
    ],
    correctIndex: 1,
  },
  {
    id: "psy-022",
    category: "psychopathology",
    topic: "Anxiety disorders",
    difficulty: 1,
    question: "What is the core distinction between a specific phobia, social anxiety disorder, and agoraphobia?",
    answer:
      "Specific phobia: marked fear of a specific object/situation (e.g., heights, animals, injections). Social anxiety disorder: fear of social/performance situations where one may be scrutinized or judged negatively. Agoraphobia: fear of ≥2 of five situations (public transport, open spaces, enclosed spaces, crowds/lines, being outside the home alone) because escape may be difficult or help unavailable if panic-like symptoms occur. All involve avoidance and typically ≥6 months' duration.",
    keyPoints: ["specific phobia = object/situation", "social = fear of judgment", "agoraphobia = escape/help unavailable", "≥6 months"],
  },
  {
    id: "psy-023",
    category: "psychopathology",
    topic: "Neurocognitive",
    difficulty: 2,
    question: "How does DSM-5 distinguish delirium from major neurocognitive disorder (dementia)?",
    answer:
      "Delirium is an acute disturbance in attention and awareness that develops over hours to days, fluctuates during the day, and is usually reversible with an identifiable medical cause (infection, medication, metabolic). Major neurocognitive disorder is a gradual, progressive decline in ≥1 cognitive domain that interferes with independence, with clear consciousness. Delirium can be superimposed on dementia. The tempo (acute/fluctuating vs gradual/progressive) and level of consciousness are the key discriminators.",
    keyPoints: ["delirium = acute, fluctuating, reversible, attention", "NCD = gradual, progressive", "consciousness clear in dementia", "tempo distinguishes"],
  },
  {
    id: "psy-024",
    category: "psychopathology",
    topic: "Childhood disorders",
    difficulty: 3,
    question: "What is Disruptive Mood Dysregulation Disorder (DMDD) and why was it introduced?",
    answer:
      "DMDD was added in DSM-5 to reduce over-diagnosis of pediatric bipolar disorder. It describes chronic, severe, persistent irritability with (1) frequent temper outbursts (≥3×/week) grossly out of proportion, and (2) persistently irritable/angry mood between outbursts, for ≥12 months, with onset before age 10 and diagnosis given between ages 6–18. The key point is that chronic irritability — not episodic mania — is the presentation.",
    keyPoints: ["reduce pediatric bipolar overdiagnosis", "chronic irritability", "temper outbursts ≥3/week", "onset <10, dx 6–18"],
  },
];
