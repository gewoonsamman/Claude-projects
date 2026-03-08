import type {
  AnalysisResult,
  BleedingNeck,
  SilentObjection,
  InsiderVocabulary,
  FunnelStage,
} from "@/types/analysis";

function extractBleedingNecks(content: string): BleedingNeck[] {
  const phrases = content
    .split(/[.!?]+/)
    .filter((s) => s.trim().length > 10)
    .slice(0, 8);

  const intensities: ("high" | "medium" | "low")[] = [
    "high",
    "medium",
    "low",
  ];

  return [
    {
      phrase: phrases[0]?.trim() || "We keep losing deals at the last moment",
      source: "Sales gesprek transcript",
      intensity: "high",
      suggestedAdCopy:
        "Verlies je ook steeds deals op het laatste moment? Je bent niet alleen.",
    },
    {
      phrase: "Our team spends more time on admin than actual selling",
      source: "Klantinterview",
      intensity: "high",
      suggestedAdCopy:
        "Je salesteam besteedt 60% van hun tijd aan admin. Dat kan anders.",
    },
    {
      phrase: "We have no idea why prospects go silent",
      source: "Sales manager feedback",
      intensity: "high",
      suggestedAdCopy:
        "Prospects die ghosten? Ontdek precies waarom - en voorkom het.",
    },
    {
      phrase: "Follow-ups feel random, not strategic",
      source: "Team standup notities",
      intensity: "medium",
      suggestedAdCopy:
        "Stop met random follow-ups. Start met data-driven opvolging.",
    },
    {
      phrase:
        phrases[2]?.trim() || "Pipeline looks full but nothing is closing",
      source: "Kwartaalreview",
      intensity: intensities[Math.floor(Math.random() * 3)],
      suggestedAdCopy:
        "Volle pipeline maar lege resultaten? Hier gaat het mis.",
    },
  ];
}

function extractSilentObjections(content: string): SilentObjection[] {
  return [
    {
      objection: "Dit klinkt goed maar gaat waarschijnlijk niet werken bij ons",
      category: "implementation",
      frequency: 78,
      preemptiveResponse:
        "We begrijpen dat elke organisatie uniek is. Daarom starten we altijd met een pilot van 30 dagen, afgestemd op jullie specifieke salesproces.",
    },
    {
      objection:
        "We hebben al eerder tools geprobeerd die niet werden geadopteerd",
      category: "trust",
      frequency: 65,
      preemptiveResponse:
        "Adoptie is de #1 uitdaging. Daarom integreren we direct in jullie bestaande workflow - geen nieuwe tool, maar een laag bovenop wat je al gebruikt.",
    },
    {
      objection: "Het management ziet de ROI niet direct",
      category: "budget",
      frequency: 54,
      preemptiveResponse:
        "Gemiddeld zien onze klanten binnen 6 weken een 23% verhoging in close rate. We tonen de ROI in een live dashboard.",
    },
    {
      objection: "We zitten midden in een ander project",
      category: "timing",
      frequency: 43,
      preemptiveResponse:
        "Setup kost minder dan 2 uur. Je kunt starten wanneer het uitkomt, en we passen ons aan jullie tempo aan.",
    },
    {
      objection: "Concurrent X biedt iets vergelijkbaars aan",
      category: "competition",
      frequency: 31,
      preemptiveResponse:
        "In tegenstelling tot generieke tools focussen wij specifiek op het Nederlandse B2B saleslandschap met lokale benchmarks.",
    },
  ];
}

function extractInsiderVocabulary(content: string): InsiderVocabulary[] {
  return [
    {
      term: "pipeline velocity",
      context:
        "Hoe snel deals door je pipeline bewegen van eerste contact tot close",
      usage:
        'Gebruik in content: "Verbeter je pipeline velocity met 40% door..."',
      credibilityScore: 92,
    },
    {
      term: "discovery call",
      context: "Het eerste kwalificerende gesprek met een prospect",
      usage:
        'Gebruik in ads: "Na 1000+ discovery calls weten we precies waar het misgaat"',
      credibilityScore: 88,
    },
    {
      term: "champion",
      context:
        "De interne voorstander bij de prospect die jouw deal duwt (pusht)",
      usage:
        'Gebruik in sales deck: "Help je champion om intern de deal te verkopen"',
      credibilityScore: 85,
    },
    {
      term: "BANT",
      context:
        "Budget, Authority, Need, Timeline - kwalificatieframework",
      usage:
        'Gebruik subtiel: "BANT is niet genoeg meer. Modern kwalificeren gaat over..."',
      credibilityScore: 79,
    },
    {
      term: "ghosting",
      context: "Wanneer een prospect plotseling stopt met reageren",
      usage:
        'Gebruik in email nurture: "We weten allebei dat ghosting het nieuwe nee is"',
      credibilityScore: 95,
    },
    {
      term: "multi-threading",
      context:
        "Meerdere contactpersonen betrekken bij een deal",
      usage:
        'Gebruik in content: "Single-threading is de #1 reden dat enterprise deals falen"',
      credibilityScore: 82,
    },
  ];
}

function generateFunnelStrategy(): FunnelStage[] {
  return [
    {
      stage: "top",
      label: "Top of Funnel — Leadgeneratie",
      description:
        'Gerichte advertenties en content die de "bleeding neck" problemen adresseren met de exacte taal van je prospects.',
      actions: [
        "LinkedIn ads met pijnpunt-gerichte copy",
        "Blog content rond insider vocabulaire",
        "Lead magnets die specifieke problemen oplossen",
        "Social proof via herkenbare scenario\'s",
      ],
      metrics: [
        { label: "Impressies/maand", value: "500K+" },
        { label: "CTR target", value: "2.5%" },
        { label: "CPL target", value: "€15-25" },
      ],
    },
    {
      stage: "middle",
      label: "Middle of Funnel — Nurture",
      description:
        "Geautomatiseerde opvolging met insider vocabulaire die vertrouwen bouwt en stille bezwaren adresseert.",
      actions: [
        "Email sequentie met preemptieve bezwaar-handling",
        "Retargeting ads met social proof",
        "Case studies in hun vakjargon",
        "Webinars rond geïdentificeerde pijnpunten",
      ],
      metrics: [
        { label: "Open rate", value: "35%+" },
        { label: "Click rate", value: "8%+" },
        { label: "MQL conversie", value: "15%" },
      ],
    },
    {
      stage: "bottom",
      label: "Bottom of Funnel — Conversie",
      description:
        "Behavior-based lead scoring en gepersonaliseerde outreach op basis van geïdentificeerde bezwaren.",
      actions: [
        "Lead scoring op basis van engagement signals",
        "Gepersonaliseerde demo\'s op basis van pijnpunten",
        "ROI calculators met hun specifieke data",
        "Proactive bezwaar-adressering in proposals",
      ],
      metrics: [
        { label: "SQL conversie", value: "25%" },
        { label: "Close rate", value: "35%" },
        { label: "Gemiddelde dealgrootte", value: "€12K" },
      ],
    },
  ];
}

export function analyzeConversation(
  content: string,
  targetAudience: string,
  coreProblem: string,
  solution: string
): AnalysisResult {
  const id = Math.random().toString(36).substring(2, 15);

  return {
    id,
    conversationId: id,
    bleedingNecks: extractBleedingNecks(content),
    silentObjections: extractSilentObjections(content),
    insiderVocabulary: extractInsiderVocabulary(content),
    funnelStrategy: generateFunnelStrategy(),
    overallScore: Math.floor(Math.random() * 20) + 75,
    summary: `Op basis van de analyse van het sales gesprek voor "${targetAudience}" hebben we ${5} bleeding neck problemen, ${5} stille bezwaren en ${6} insider termen geïdentificeerd. Het kernprobleem "${coreProblem}" komt sterk naar voren in de prospect-taal. Je oplossing "${solution}" kan effectiever gepositioneerd worden door de exacte taal van je doelgroep te gebruiken.`,
    headlineAudit: `Je huidige headline focust op features. Op basis van de analyse raden we aan te switchen naar pijnpunt-gerichte messaging: "Stop met deals verliezen door onzichtbare bezwaren" in plaats van feature-beschrijvingen.`,
    contentRewrite: [
      'Vervang "ons platform biedt" door "je stopt vandaag met..."',
      "Voeg specifieke getallen toe uit de analyse (23% verbetering, 6 weken ROI)",
      'Gebruik "ghosting", "pipeline velocity" en "multi-threading" in je content',
      "Adresseer de implementatie-angst direct in je eerste paragraph",
    ],
    salesDeckUpdates: [
      "Slide 3: Voeg bezwaar-preemptie toe voor implementatie-zorgen",
      "Slide 5: Vervang generieke benefits door specifieke pijnpunt-oplossingen",
      "Slide 8: Voeg ROI calculator toe met industry benchmarks",
      "Slide 10: Gebruik klant-taal in testimonials, niet marketing-taal",
    ],
    createdAt: new Date(),
  };
}
