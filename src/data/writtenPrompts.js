// AP World History: Modern - Free-Response style written prompts (SAQ / LEQ).
// Each rubric item is "addressed" if the response contains at least one
// keyword from any of its keyword groups (case-insensitive substring match).
// Groups are alternates/synonyms; the response only needs ONE per item.

export const writtenPrompts = [
  {
    id: 1,
    unit: 1,
    type: "SAQ",
    prompt:
      "(a) Identify ONE way the Song dynasty used Confucianism to strengthen state power. (b) Explain ONE economic development that contributed to Song China's prosperity. (c) Explain ONE way a state in another region legitimized its rule between 1200 and 1450.",
    guidance:
      "Strong responses tie Confucian ideas to concrete institutions (civil service exams, bureaucracy, filial piety), name a specific economic driver (Champa rice, Grand Canal, paper money, porcelain/steel production), and give a precise example from outside China (e.g., Mexica human sacrifice and tribute, Mali's Islamic rulers, divine right in Europe).",
    rubric: [
      {
        description: "Identify a Confucian method of state power (civil service, bureaucracy, hierarchy)",
        keywords: [["confucian"], ["civil service", "exam", "bureaucra", "scholar-official", "filial", "hierarch", "neo-confucian"]]
      },
      {
        description: "Explain a Song economic development",
        keywords: [["champa", "grand canal", "paper money", "flying cash", "porcelain", "steel", "iron", "commercializ", "silk", "proto-industr"]]
      },
      {
        description: "Connect the development to prosperity or growth",
        keywords: [["population", "growth", "prosper", "trade", "surplus", "wealth", "urbaniz", "market"]]
      },
      {
        description: "Identify a non-Chinese state from 1200–1450",
        keywords: [["mali", "mexica", "aztec", "inca", "delhi", "abbasid", "seljuk", "great zimbabwe", "ethiopia", "vijayanagara", "khmer", "srivijaya", "majapahit", "france", "england", "holy roman", "byzantin"]]
      },
      {
        description: "Explain a method of legitimizing rule (religion, tribute, monuments)",
        keywords: [["religio", "islam", "divine", "sacrifice", "tribute", "temple", "monument", "church", "pope", "god", "sharia", "caliph"]]
      }
    ]
  },
  {
    id: 2,
    unit: 2,
    type: "LEQ",
    prompt:
      "Develop an argument that evaluates the extent to which the Mongol Empire changed patterns of trade and exchange in Afro-Eurasia from c. 1200 to c. 1450.",
    guidance:
      "Strong LEQs make a defensible thesis with a line of reasoning, support it with specific evidence (Pax Mongolica, paiza passes, Yuan dynasty, Ibn Battuta or Marco Polo, the Black Death), and show complexity by addressing both change and continuity, e.g., the Indian Ocean network grew largely independently of the Mongols.",
    rubric: [
      {
        description: "Make a thesis that evaluates extent (to a large/limited extent)",
        keywords: [["extent", "largely", "significantly", "greatly", "limited", "partially", "although", "while"]]
      },
      {
        description: "Explain Mongol stability boosting trade (Pax Mongolica, safe routes)",
        keywords: [["pax mongolica", "safe", "security", "protect", "stabil", "paiza", "relay", "yam"]]
      },
      {
        description: "Use specific evidence of exchange (travelers, technology, ideas)",
        keywords: [["marco polo", "ibn battuta", "gunpowder", "paper", "printing", "astronom", "medicine", "rabban sauma", "yuan", "ilkhan", "golden horde"]]
      },
      {
        description: "Address disease or destruction as a consequence",
        keywords: [["black death", "plague", "disease", "baghdad", "destroy", "destruction", "massacre"]]
      },
      {
        description: "Show complexity: continuity or networks beyond Mongol control",
        keywords: [["continu", "indian ocean", "monsoon", "trans-saharan", "already existed", "before the mongols", "silk road"]]
      }
    ]
  },
  {
    id: 3,
    unit: 3,
    type: "SAQ",
    prompt:
      "(a) Identify ONE method land-based empires used to consolidate power between 1450 and 1750. (b) Explain ONE way religion was used to legitimize rule in a land-based empire. (c) Explain ONE difference in how two land-based empires treated religious minorities.",
    guidance:
      "Strong responses name a concrete method (devshirme, Janissaries, zamindar tax collection, bureaucracy, gunpowder armies), connect religion to legitimacy (Safavid Shi'ism, Ottoman sultan as caliph, divine right), and compare specific policies (Akbar's tolerance vs. Aurangzeb, Ottoman millet system vs. Safavid forced conversion).",
    rubric: [
      {
        description: "Identify a consolidation method (bureaucracy, military, tax collection)",
        keywords: [["devshirme", "janissar", "zamindar", "bureaucra", "tax", "gunpowder", "cannon", "army", "military", "civil service"]]
      },
      {
        description: "Explain religion legitimizing rule",
        keywords: [["shi'a", "shia", "sunni", "caliph", "divine right", "mandate of heaven", "islam", "religio"], ["legitim", "authority", "justify", "support", "power"]]
      },
      {
        description: "Name two specific empires",
        keywords: [["ottoman", "safavid", "mughal", "qing", "ming", "russia", "spain", "france"]]
      },
      {
        description: "Discuss treatment of religious minorities",
        keywords: [["toleran", "jizya", "millet", "conver", "persecut", "minorit", "hindu", "christian", "jew", "akbar", "aurangzeb"]]
      },
      {
        description: "Make an explicit comparison (whereas, unlike, in contrast)",
        keywords: [["whereas", "unlike", "in contrast", "however", "while", "on the other hand", "differ", "compared"]]
      }
    ]
  },
  {
    id: 4,
    unit: 4,
    type: "LEQ",
    prompt:
      "Develop an argument that evaluates the extent to which the Columbian Exchange transformed societies in the Americas and Afro-Eurasia between 1450 and 1750.",
    guidance:
      "Strong LEQs cover both directions of exchange with specific examples (smallpox, horses, sugar, potatoes, maize, silver), connect demographic collapse to new labor systems (encomienda, mit'a, chattel slavery), and show complexity by noting Indigenous continuity or uneven effects across regions.",
    rubric: [
      {
        description: "Make a thesis that evaluates extent",
        keywords: [["extent", "largely", "significantly", "greatly", "limited", "partially", "although", "while"]]
      },
      {
        description: "Discuss disease and Indigenous population decline",
        keywords: [["smallpox", "measles", "disease", "epidemic"], ["population", "decline", "died", "death", "collapse", "decimat"]]
      },
      {
        description: "Give a crop or animal moving from the Americas to Afro-Eurasia",
        keywords: [["potato", "maize", "corn", "cassava", "manioc", "tomato", "cacao", "chocolate", "tobacco", "chili"]]
      },
      {
        description: "Give a crop or animal moving from Afro-Eurasia to the Americas",
        keywords: [["horse", "cattle", "pig", "sheep", "wheat", "sugar", "rice", "coffee", "banana"]]
      },
      {
        description: "Connect the exchange to new labor systems",
        keywords: [["slave", "encomienda", "mit'a", "mita", "plantation", "hacienda", "indentur", "forced labor"]]
      }
    ]
  },
  {
    id: 5,
    unit: 5,
    type: "SAQ",
    prompt:
      "(a) Identify ONE Enlightenment idea that influenced revolutions between 1750 and 1900. (b) Explain how that idea shaped ONE specific revolution. (c) Explain ONE way the outcome of an Atlantic revolution was limited for some groups.",
    guidance:
      "Strong responses name a specific idea and thinker (Locke's natural rights, Rousseau's social contract, Montesquieu's separation of powers), link it to a document or event (Declaration of Independence, Declaration of the Rights of Man, Jamaica Letter), and identify who was left out (women, enslaved people, Indigenous peoples, the non-propertied).",
    rubric: [
      {
        description: "Identify an Enlightenment idea or thinker",
        keywords: [["natural right", "social contract", "consent", "separation of powers", "popular sovereignty", "liberty", "equality", "locke", "rousseau", "montesquieu", "voltaire"]]
      },
      {
        description: "Name a specific revolution",
        keywords: [["american revolution", "french revolution", "haitian revolution", "haiti", "latin american", "bolivar", "bolívar", "mexican independence", "hidalgo", "toussaint"]]
      },
      {
        description: "Link the idea to a document or action in the revolution",
        keywords: [["declaration", "constitution", "rights of man", "jamaica letter", "inspired", "justif", "influenc"]]
      },
      {
        description: "Identify a group excluded from revolutionary gains",
        keywords: [["women", "enslaved", "slavery", "slaves", "indigenous", "native", "mestizo", "peasant", "property", "olympe de gouges", "wollstonecraft"]]
      },
      {
        description: "Explain why the outcome was limited",
        keywords: [["limited", "excluded", "denied", "not extend", "only", "continued", "remained", "creole elite"]]
      }
    ]
  },
  {
    id: 6,
    unit: 6,
    type: "LEQ",
    prompt:
      "Develop an argument that evaluates the extent to which industrialization drove European imperialism between 1750 and 1900.",
    guidance:
      "Strong LEQs connect industrial needs (raw materials like rubber, cotton, and palm oil; new markets; steamships, railroads, the Maxim gun, quinine) to imperial expansion, then show complexity with non-economic motives (nationalism, Social Darwinism, the civilizing mission, missionary work) and specific cases (Scramble for Africa, Opium Wars, British Raj).",
    rubric: [
      {
        description: "Make a thesis that evaluates extent",
        keywords: [["extent", "largely", "significantly", "greatly", "limited", "partially", "although", "while"]]
      },
      {
        description: "Explain demand for raw materials or markets",
        keywords: [["raw material", "rubber", "cotton", "palm oil", "resource", "market", "cash crop", "export"]]
      },
      {
        description: "Explain industrial technologies that enabled empire",
        keywords: [["steamship", "steam", "railroad", "railway", "maxim gun", "machine gun", "quinine", "telegraph", "breech-loading"]]
      },
      {
        description: "Give a specific example of imperial expansion",
        keywords: [["scramble for africa", "berlin conference", "opium war", "raj", "india", "congo", "spheres of influence", "south africa", "egypt"]]
      },
      {
        description: "Show complexity with a non-economic motive",
        keywords: [["social darwinism", "civilizing", "white man's burden", "nationalism", "prestige", "missionar", "christian", "racism", "racial"]]
      }
    ]
  },
  {
    id: 7,
    unit: 7,
    type: "SAQ",
    prompt:
      "(a) Identify ONE long-term cause of World War I. (b) Explain ONE way governments mobilized their populations for total war. (c) Explain ONE way the outcome of World War I contributed to the outbreak of World War II.",
    guidance:
      "Strong responses use MAIN causes precisely, give specific mobilization methods (propaganda, conscription, rationing, women in factories, colonial troops), and trace a causal link from the war's settlement (Versailles' war guilt and reparations, hyperinflation, mandates, unmet Italian/Japanese ambitions) to the rise of fascism and aggression.",
    rubric: [
      {
        description: "Identify a long-term cause (militarism, alliances, imperialism, nationalism)",
        keywords: [["militarism", "alliance", "imperialism", "nationalism", "arms race"]]
      },
      {
        description: "Explain a total-war mobilization method",
        keywords: [["propaganda", "conscript", "draft", "ration", "women", "factor", "colonial troops", "total war", "war bonds"]]
      },
      {
        description: "Reference the Treaty of Versailles or postwar settlement",
        keywords: [["versailles", "reparation", "war guilt", "league of nations", "mandate", "paris peace"]]
      },
      {
        description: "Connect the settlement to resentment or economic crisis",
        keywords: [["resent", "humiliat", "inflation", "depression", "economic", "anger", "revenge"]]
      },
      {
        description: "Link to the rise of fascism or aggression leading to WWII",
        keywords: [["hitler", "nazi", "fascis", "mussolini", "aggress", "appeasement", "rearm", "expansion"]]
      }
    ]
  },
  {
    id: 8,
    unit: 8,
    type: "LEQ",
    prompt:
      "Develop an argument that evaluates the extent to which independence movements after 1900 relied on nonviolent rather than violent methods.",
    guidance:
      "Strong LEQs compare specific cases (India's satyagraha and Ghana's positive action vs. Algeria's FLN, Kenya's Mau Mau, Vietnam), explain why methods differed (settler populations, colonial power's response, Cold War involvement), and acknowledge that even 'nonviolent' movements involved violence, such as the Partition of India.",
    rubric: [
      {
        description: "Make a thesis that evaluates extent",
        keywords: [["extent", "largely", "significantly", "greatly", "limited", "partially", "although", "while"]]
      },
      {
        description: "Give a nonviolent independence example",
        keywords: [["gandhi", "satyagraha", "salt march", "civil disobedience", "nkrumah", "ghana", "positive action", "boycott"]]
      },
      {
        description: "Give a violent independence example",
        keywords: [["algeria", "fln", "mau mau", "kenya", "vietnam", "ho chi minh", "angola", "mozambique", "armed", "guerrilla"]]
      },
      {
        description: "Explain why methods differed (settlers, Cold War, colonizer response)",
        keywords: [["settler", "cold war", "soviet", "communis", "refused", "repress", "because", "due to"]]
      },
      {
        description: "Show complexity (violence within nonviolent movements, mixed methods)",
        keywords: [["partition", "pakistan", "mixed", "both", "complex", "however", "nevertheless"]]
      }
    ]
  },
  {
    id: 9,
    unit: 9,
    type: "SAQ",
    prompt:
      "(a) Identify ONE technological advance after 1900 that increased global interconnection. (b) Explain ONE economic effect of globalization on a specific region. (c) Explain ONE example of resistance to globalization.",
    guidance:
      "Strong responses name precise technology (container shipping, the internet, cell phones, air travel, the Green Revolution), connect it to a regional economic outcome (manufacturing growth in China or the Asian Tigers, maquiladoras in Mexico, deindustrialization in the U.S. Rust Belt), and identify organized resistance (WTO protests, the Zapatistas, religious fundamentalism, environmental movements).",
    rubric: [
      {
        description: "Identify a 20th-century technological advance",
        keywords: [["internet", "container", "cell phone", "mobile phone", "air travel", "airplane", "jet", "satellite", "computer", "green revolution", "television"]]
      },
      {
        description: "Explain how it increased interconnection",
        keywords: [["connect", "communicat", "trade", "faster", "cheaper", "global", "spread"]]
      },
      {
        description: "Name a specific region or country",
        keywords: [["china", "india", "mexico", "south korea", "taiwan", "singapore", "asian tiger", "united states", "africa", "latin america", "europe"]]
      },
      {
        description: "Explain an economic effect (outsourcing, growth, inequality)",
        keywords: [["outsourc", "manufactur", "factor", "growth", "inequal", "maquiladora", "deindustrial", "investment", "wage", "export"]]
      },
      {
        description: "Give an example of resistance to globalization",
        keywords: [["protest", "wto", "seattle", "zapatista", "fundamental", "anti-globalization", "boycott", "environmental", "tariff", "nationalis"]]
      }
    ]
  }
];

// Returns { score, total, hits, misses, percentage }
export function gradeResponse(prompt, response) {
  const text = (response || "").toLowerCase();
  const hits = [];
  const misses = [];

  prompt.rubric.forEach((item) => {
    // Each item has one or more keyword groups; ALL groups must match for the
    // item to count as addressed (groups are AND, alternates within a group are OR).
    const allGroupsMatched = item.keywords.every((group) =>
      group.some((kw) => text.includes(kw.toLowerCase()))
    );
    if (allGroupsMatched) {
      hits.push(item.description);
    } else {
      misses.push(item.description);
    }
  });

  const score = hits.length;
  const total = prompt.rubric.length;
  const percentage = total === 0 ? 0 : Math.round((score / total) * 100);

  let feedback;
  if (percentage === 100) {
    feedback = "Outstanding — your response addressed every rubric point an AP reader would look for.";
  } else if (percentage >= 80) {
    feedback = "Strong response. You hit most rubric points — tighten up the missing pieces and you're at full marks.";
  } else if (percentage >= 60) {
    feedback = "Solid foundation. You covered the core ideas but missed some required components.";
  } else if (percentage >= 40) {
    feedback = "Partial credit. Revisit the missed rubric points and try to weave specific historical evidence into your answer.";
  } else {
    feedback = "Keep practicing. Use specific historical evidence (names, dates, places) and address each part of the prompt directly.";
  }

  const wordCount = text.trim() ? text.trim().split(/\s+/).length : 0;
  const minWords = prompt.type === "LEQ" ? 150 : 60;
  const lengthNote =
    wordCount < minWords
      ? prompt.type === "LEQ"
        ? "Tip: A full LEQ is usually several paragraphs — aim for 250+ words with a thesis, two pieces of evidence, and reasoning."
        : "Tip: Each SAQ part deserves 2–3 sentences — aim for 80+ words with specific evidence."
      : null;

  return { score, total, percentage, hits, misses, feedback, lengthNote, wordCount };
}

export function getPromptForUnit(unitId) {
  return writtenPrompts.find((p) => p.unit === unitId) || null;
}

export default writtenPrompts;
