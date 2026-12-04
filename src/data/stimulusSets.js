// AP World History: Modern - Stimulus-based multiple-choice sets.
// Like the real exam, each set pairs one source with 2-3 questions that require
// reading it. Primary sources are excerpted and adapted; "practice passages" are
// written for this app in the style of a secondary source.
// Each question is tagged with the AP historical thinking skill it targets.

export const SKILLS = {
  sourcing: "Sourcing & Situation",
  claims: "Claims & Evidence",
  context: "Contextualization",
  causation: "Causation",
  comparison: "Comparison",
  ccot: "Continuity & Change"
};

export const stimulusSets = [
  // Unit 1
  {
    id: "s1-song",
    unit: 1,
    source: {
      title: "Practice passage on Song China",
      attribution: "Secondary source written for practice, in the style of a modern historian",
      text:
        "Under the Song, China's economy was transformed. Fast-ripening rice from Southeast Asia allowed farmers in the south to harvest two crops a year, and the surplus fed booming cities. Merchants moved goods along the Grand Canal and used paper notes rather than heavy strings of coins. Yet the Song state never surrendered its suspicion of commerce: officials trained in the Confucian classics continued to rank merchants below farmers and artisans."
    },
    questions: [
      {
        question: "The 'fast-ripening rice' referred to in the passage most directly contributed to which development?",
        options: [
          "The decline of the civil service examination",
          "Rapid population growth and urbanization",
          "The Mongol conquest of the Song",
          "The spread of Buddhism to Japan"
        ],
        correct: 1,
        skill: "causation",
        explanation: "Champa rice produced larger food surpluses, which supported population growth and the expansion of Song cities."
      },
      {
        question: "The final sentence of the passage best illustrates which continuity in Chinese history?",
        options: [
          "Confucian social hierarchy that placed merchants low in status",
          "Reliance on nomadic cavalry for defense",
          "State promotion of Christianity",
          "Rejection of all foreign trade"
        ],
        correct: 0,
        skill: "ccot",
        explanation: "Confucian thought ranked merchants below farmers and artisans; even as commerce boomed, the scholar-official elite kept this hierarchy."
      },
      {
        question: "The use of paper notes described in the passage is most similar to which other development of the period 1200–1450?",
        options: [
          "The encomienda system in Spanish America",
          "Joint-stock companies in Europe",
          "Bills of exchange and banking used by merchants along Afro-Eurasian trade routes",
          "The Inca mit'a labor system"
        ],
        correct: 2,
        skill: "comparison",
        explanation: "Like 'flying cash,' bills of exchange and early banking in the Islamic world and Europe made long-distance commerce easier. Joint-stock companies came later (after 1600)."
      }
    ]
  },

  // Unit 2
  {
    id: "s2-ibn-battuta",
    unit: 2,
    source: {
      title: "Ibn Battuta, Moroccan traveler, describing the Mali Empire, c. 1352 (adapted)",
      attribution: "From the Rihla (Travels)",
      text:
        "There is complete security in their country. Neither the traveler nor the inhabitant in it has anything to fear from robbers or men of violence. They do not confiscate the property of any foreign merchant who dies in their country, even if it be uncounted wealth. They are careful to observe the hours of prayer, and they are zealous in learning the Qur'an by heart."
    },
    questions: [
      {
        question: "Ibn Battuta's account is most useful to historians as evidence of which development?",
        options: [
          "The spread of Islam into West Africa through trade networks",
          "The decline of trans-Saharan trade by the 1300s",
          "European colonization of West Africa",
          "The influence of Christianity in Mali"
        ],
        correct: 0,
        skill: "claims",
        explanation: "His emphasis on prayer and Qur'an memorization shows Islam's influence in Mali, which spread along trans-Saharan trade routes."
      },
      {
        question: "Which of the following best explains Ibn Battuta's point of view in this passage?",
        options: [
          "He was a Malian official writing propaganda for the king",
          "He was a Muslim scholar who valued Islamic practice and safe travel",
          "He was a European merchant hoping to conquer Mali",
          "He was a Mongol envoy reporting on rivals"
        ],
        correct: 1,
        skill: "sourcing",
        explanation: "As a Muslim jurist and traveler, Ibn Battuta naturally noticed and praised religious devotion and the safety of the roads."
      },
      {
        question: "The security described in the passage most directly benefited which economic activity?",
        options: [
          "Silver mining for export to China",
          "Plantation agriculture",
          "Gold and salt trade across the Sahara",
          "Indian Ocean spice trade"
        ],
        correct: 2,
        skill: "causation",
        explanation: "Safe roads encouraged merchants in the trans-Saharan gold and salt trade, which was the foundation of Mali's wealth."
      }
    ]
  },

  // Unit 3
  {
    id: "s3-busbecq",
    unit: 3,
    source: {
      title: "Ogier Ghiselin de Busbecq, Habsburg ambassador to the Ottoman court, letter, 1555 (adapted)",
      attribution: "Turkish Letters",
      text:
        "In making his appointments the Sultan pays no regard to wealth or rank. It is by merit that men rise in the service. Those who are dishonest, lazy, or careless never rise. This is why the Turks succeed in all they attempt. Among us Europeans, things are very different: there is no room for merit, and everything depends on birth."
    },
    questions: [
      {
        question: "The Ottoman practice that best supports Busbecq's claim about merit was the:",
        options: [
          "Millet system",
          "Devshirme system",
          "Zamindar system",
          "Encomienda system"
        ],
        correct: 1,
        skill: "context",
        explanation: "Through the devshirme, boys of humble Christian origin could rise to high posts as Janissaries or administrators based on ability and loyalty."
      },
      {
        question: "Busbecq's purpose in writing this passage was most likely to:",
        options: [
          "Persuade the Sultan to convert to Christianity",
          "Record Ottoman military plans for an invasion",
          "Criticize European aristocratic privilege by contrast",
          "Explain Islamic law to a Muslim audience"
        ],
        correct: 2,
        skill: "sourcing",
        explanation: "His last sentences make an explicit contrast to criticize Europe's reliance on birth rather than talent."
      }
    ]
  },
  {
    id: "s3-luther",
    unit: 3,
    source: {
      title: "Martin Luther, Ninety-Five Theses, 1517 (adapted)",
      attribution: "Thesis 86",
      text:
        "Why does the pope, whose wealth today is greater than that of the richest man, not build the basilica of St. Peter with his own money rather than with the money of poor believers?"
    },
    questions: [
      {
        question: "Luther's question is most directly a criticism of which practice?",
        options: [
          "The sale of indulgences",
          "The Ottoman capture of Constantinople",
          "The divine right of kings",
          "The Spanish Inquisition"
        ],
        correct: 0,
        skill: "context",
        explanation: "Indulgences were sold partly to fund St. Peter's Basilica; Luther objected that the Church profited from ordinary believers."
      },
      {
        question: "Which development most helped ideas like Luther's spread rapidly across Europe?",
        options: [
          "The Columbian Exchange",
          "The printing press",
          "The Silk Roads",
          "The steam engine"
        ],
        correct: 1,
        skill: "causation",
        explanation: "Gutenberg's movable-type printing press allowed Luther's writings to be copied and distributed widely and cheaply."
      },
      {
        question: "The movement Luther began most directly contributed to which of the following?",
        options: [
          "The unification of Christianity under the pope",
          "The conversion of the Safavids to Sunni Islam",
          "Religious wars and the political fragmentation of Christian Europe",
          "The end of monarchy in Europe"
        ],
        correct: 2,
        skill: "causation",
        explanation: "The Reformation divided Western Christianity and led to conflicts such as the Thirty Years' War."
      }
    ]
  },

  // Unit 4
  {
    id: "s4-las-casas",
    unit: 4,
    source: {
      title: "Bartolomé de las Casas, Spanish Dominican friar, A Short Account of the Destruction of the Indies, 1542 (adapted)",
      attribution: "Written for Prince Philip of Spain",
      text:
        "The Spaniards have treated these gentle peoples as wolves, tigers, and lions treat sheep. For forty years they have done nothing but tear them to pieces, kill them, and torment them. The reason they have destroyed such an infinite number of souls is that their only goal has been gold, and to grow rich in a very short time."
    },
    questions: [
      {
        question: "Las Casas's account is best understood in the context of which Spanish colonial system?",
        options: [
          "The encomienda system of forced Indigenous labor",
          "The devshirme system",
          "Indentured servitude from India",
          "Feudal serfdom in Spain"
        ],
        correct: 0,
        skill: "context",
        explanation: "The encomienda granted colonists the right to Indigenous labor, which led to the abuses Las Casas describes."
      },
      {
        question: "The intended audience of the account, Prince Philip of Spain, suggests that Las Casas's purpose was to:",
        options: [
          "Encourage more Spaniards to migrate to the Americas",
          "Persuade the Spanish crown to reform treatment of Indigenous peoples",
          "Celebrate the conquistadors' victories",
          "Justify the Atlantic slave trade"
        ],
        correct: 1,
        skill: "sourcing",
        explanation: "Writing to the heir to the throne, Las Casas sought royal action. His advocacy contributed to the New Laws of 1542."
      },
      {
        question: "Historians would note that Las Casas's account leaves out which major cause of Indigenous population decline?",
        options: [
          "Migration to Europe",
          "Famine caused by the Little Ice Age alone",
          "Epidemic diseases such as smallpox",
          "Wars between the Ottomans and Safavids"
        ],
        correct: 2,
        skill: "claims",
        explanation: "Disease was the largest cause of demographic collapse, though violence and forced labor worsened it."
      }
    ]
  },
  {
    id: "s4-equiano",
    unit: 4,
    source: {
      title: "Olaudah Equiano, formerly enslaved African, autobiography, 1789 (adapted)",
      attribution: "The Interesting Narrative of the Life of Olaudah Equiano",
      text:
        "The closeness of the place, and the heat of the climate, added to the number in the ship, which was so crowded that each had scarcely room to turn himself, almost suffocated us. The air soon became unfit to breathe, and brought on a sickness among the slaves, of which many died."
    },
    questions: [
      {
        question: "Equiano's description refers to which part of the Atlantic system?",
        options: ["The Manila galleon trade", "The Middle Passage", "The trans-Saharan caravan trade", "The Grand Canal"],
        correct: 1,
        skill: "context",
        explanation: "The Middle Passage was the forced transatlantic voyage of enslaved Africans to the Americas."
      },
      {
        question: "Equiano's narrative, published in Britain in 1789, was most likely used to support which movement?",
        options: ["Mercantilism", "Abolitionism", "Social Darwinism", "The Protestant Reformation"],
        correct: 1,
        skill: "sourcing",
        explanation: "Equiano was an active abolitionist; first-hand accounts like his were powerful evidence in the British campaign against the slave trade."
      }
    ]
  },

  // Unit 5
  {
    id: "s5-rights-of-man",
    unit: 5,
    source: {
      title: "Declaration of the Rights of Man and of the Citizen, National Assembly of France, 1789",
      attribution: "Articles 1 and 3",
      text:
        "Article 1. Men are born and remain free and equal in rights. Social distinctions may be founded only upon the general good.\n\nArticle 3. The principle of all sovereignty resides essentially in the nation. No body nor individual may exercise any authority which does not proceed directly from the nation."
    },
    questions: [
      {
        question: "The ideas expressed in the Declaration were most directly influenced by:",
        options: ["Neo-Confucianism", "Enlightenment political philosophy", "Social Darwinism", "Marxist socialism"],
        correct: 1,
        skill: "context",
        explanation: "Natural rights and popular sovereignty came from Enlightenment thinkers such as Locke and Rousseau."
      },
      {
        question: "Article 3 most directly challenged which principle?",
        options: [
          "Laissez-faire economics",
          "The divine right of kings",
          "Nationalism",
          "The separation of powers"
        ],
        correct: 1,
        skill: "claims",
        explanation: "Placing sovereignty in the nation rejected the idea that monarchs ruled by God's authority."
      },
      {
        question: "Which later event most directly showed the influence of the Declaration's ideas beyond Europe?",
        options: [
          "The Haitian Revolution",
          "The Opium Wars",
          "The Meiji Restoration",
          "The Berlin Conference"
        ],
        correct: 0,
        skill: "causation",
        explanation: "Enslaved and free people of color in Saint-Domingue invoked the rights of man to demand freedom and equality."
      }
    ]
  },
  {
    id: "s5-sadler",
    unit: 5,
    source: {
      title: "Testimony of textile mill workers to the Sadler Committee of the British Parliament, 1832 (adapted and condensed)",
      attribution: "Parliamentary investigation into child labor in textile mills",
      text:
        "Q: At what age did you first go to work in a mill? A: When I was eight years old. Q: What were your hours of labor? A: From five in the morning till nine at night when they were busy. Q: What happened if you were late? A: We were beaten with a strap. Q: Did this labor affect your health? A: Yes, I became very much deformed in my limbs."
    },
    questions: [
      {
        question: "The conditions described in the testimony most directly led to which development in Britain?",
        options: [
          "The Enclosure Movement",
          "Factory Acts limiting child labor and working hours",
          "The abolition of factories",
          "The repeal of all labor laws"
        ],
        correct: 1,
        skill: "causation",
        explanation: "Investigations like the Sadler Committee led to the Factory Act of 1833, which restricted child labor in textile mills."
      },
      {
        question: "A historian would most likely question this source's representativeness because:",
        options: [
          "It was recorded by Ottoman officials",
          "Testimony was gathered by a reformer seeking to prove the need for regulation",
          "It was written centuries after the events",
          "Factories did not exist in 1832"
        ],
        correct: 1,
        skill: "sourcing",
        explanation: "Michael Sadler was a reformer; witnesses were selected to support legislation, which affects how typical the accounts were."
      }
    ]
  },

  // Unit 6
  {
    id: "s6-lin-zexu",
    unit: 6,
    source: {
      title: "Lin Zexu, Qing imperial commissioner, letter to Queen Victoria, 1839 (adapted)",
      attribution: "Written during the campaign to suppress the opium trade at Canton",
      text:
        "We find that your country is sixty or seventy thousand li from China. Yet there are barbarian ships that strive to come here for trade to make a great profit. By what right do they then in return use the poisonous drug to injure the Chinese people? Let us ask, where is your conscience? I have heard that the smoking of opium is very strictly forbidden by your country."
    },
    questions: [
      {
        question: "The British response to Chinese efforts like Lin Zexu's most directly resulted in:",
        options: [
          "The Boxer Rebellion",
          "The First Opium War and the Treaty of Nanjing",
          "The Meiji Restoration",
          "The Sepoy Rebellion"
        ],
        correct: 1,
        skill: "causation",
        explanation: "Lin's destruction of opium stocks prompted British military action; China's defeat led to the Treaty of Nanjing (1842)."
      },
      {
        question: "Lin Zexu's argument relies most heavily on:",
        options: [
          "An appeal to British moral consistency",
          "A threat of a Chinese invasion of Britain",
          "An offer to buy British textiles",
          "Social Darwinist claims of superiority"
        ],
        correct: 0,
        skill: "claims",
        explanation: "He points out that Britain bans opium at home, asking why it sells the drug to China."
      },
      {
        question: "The opium trade developed in the early 1800s primarily because Britain wanted to:",
        options: [
          "Reverse its trade deficit caused by buying Chinese tea and silk with silver",
          "Spread Christianity in China",
          "Gain access to Chinese coal",
          "Support the Qing against rebels"
        ],
        correct: 0,
        skill: "context",
        explanation: "Britain bought large amounts of Chinese tea with silver; selling Indian-grown opium to China reversed the flow of silver."
      }
    ]
  },
  {
    id: "s6-kipling",
    unit: 6,
    source: {
      title: "Rudyard Kipling, British poet, \"The White Man's Burden,\" 1899",
      attribution: "Published as the United States took control of the Philippines",
      text:
        "Take up the White Man's burden—\nSend forth the best ye breed—\nGo bind your sons to exile\nTo serve your captives' need;\nTo wait in heavy harness,\nOn fluttered folk and wild—\nYour new-caught, sullen peoples,\nHalf-devil and half-child."
    },
    questions: [
      {
        question: "The poem best reflects which justification for imperialism?",
        options: [
          "The need for markets for manufactured goods",
          "A 'civilizing mission' based on ideas of racial superiority",
          "Mercantilist accumulation of bullion",
          "Religious tolerance"
        ],
        correct: 1,
        skill: "claims",
        explanation: "Kipling presents empire as a duty to 'civilize' supposedly inferior peoples, a racial justification linked to Social Darwinism."
      },
      {
        question: "The historical situation of the poem's publication suggests that it was intended to:",
        options: [
          "Urge the United States to take up overseas empire",
          "Criticize British rule in India",
          "Celebrate Filipino independence",
          "Call for an end to the Scramble for Africa"
        ],
        correct: 0,
        skill: "sourcing",
        explanation: "Published as the U.S. annexed the Philippines after the Spanish-American War, the poem encouraged Americans to join the imperial project."
      }
    ]
  },

  // Unit 7
  {
    id: "s7-versailles",
    unit: 7,
    source: {
      title: "Treaty of Versailles, 1919",
      attribution: "Article 231",
      text:
        "The Allied and Associated Governments affirm and Germany accepts the responsibility of Germany and her allies for causing all the loss and damage to which the Allied and Associated Governments and their nationals have been subjected as a consequence of the war imposed upon them by the aggression of Germany and her allies."
    },
    questions: [
      {
        question: "Article 231 was used to justify which other provision of the treaty?",
        options: [
          "The creation of the United Nations",
          "Reparation payments by Germany",
          "German control of the Rhineland",
          "The partition of India"
        ],
        correct: 1,
        skill: "claims",
        explanation: "The 'war guilt' clause provided the legal basis for requiring Germany to pay reparations."
      },
      {
        question: "The clause most directly contributed to which development in the 1920s and 1930s?",
        options: [
          "German resentment that nationalist parties such as the Nazis exploited",
          "Germany's immediate entry into the League of Nations as a leading power",
          "The collapse of the Soviet Union",
          "Decolonization in Africa"
        ],
        correct: 0,
        skill: "causation",
        explanation: "Many Germans saw the clause as humiliating; Hitler promised to overturn the 'diktat' of Versailles."
      }
    ]
  },

  // Unit 8
  {
    id: "s8-nehru",
    unit: 8,
    source: {
      title: "Jawaharlal Nehru, speech to India's Constituent Assembly, August 14, 1947 (adapted)",
      attribution: "\"Tryst with Destiny\"",
      text:
        "Long years ago we made a tryst with destiny, and now the time comes when we shall redeem our pledge. At the stroke of the midnight hour, when the world sleeps, India will awake to life and freedom. A moment comes, which comes but rarely in history, when we step out from the old to the new, when an age ends, and when the soul of a nation, long suppressed, finds utterance."
    },
    questions: [
      {
        question: "The independence Nehru celebrates was achieved largely through:",
        options: [
          "A long war against British settlers",
          "Mass nonviolent resistance led by the Indian National Congress",
          "Soviet military intervention",
          "A UN mandate"
        ],
        correct: 1,
        skill: "context",
        explanation: "Gandhi and the Congress used civil disobedience campaigns such as the Salt March, combined with negotiation."
      },
      {
        question: "Which event, occurring at the same time as Nehru's speech, complicates his celebratory tone?",
        options: [
          "The Cultural Revolution",
          "The Partition of India and the violence that accompanied it",
          "The Korean War",
          "The Bandung Conference"
        ],
        correct: 1,
        skill: "context",
        explanation: "Independence came with partition into India and Pakistan, causing mass migration and communal violence."
      },
      {
        question: "Nehru later became a leader of which Cold War movement?",
        options: ["The Warsaw Pact", "NATO", "The Non-Aligned Movement", "The Marshall Plan"],
        correct: 2,
        skill: "ccot",
        explanation: "Nehru helped lead nations that refused to align with either the United States or the Soviet Union."
      }
    ]
  },

  // Unit 9
  {
    id: "s9-udhr",
    unit: 9,
    source: {
      title: "Universal Declaration of Human Rights, United Nations General Assembly, 1948",
      attribution: "Articles 1 and 2",
      text:
        "Article 1. All human beings are born free and equal in dignity and rights. They are endowed with reason and conscience and should act towards one another in a spirit of brotherhood.\n\nArticle 2. Everyone is entitled to all the rights and freedoms set forth in this Declaration, without distinction of any kind, such as race, colour, sex, language, religion, political or other opinion, national or social origin, property, birth or other status."
    },
    questions: [
      {
        question: "The Declaration was most directly a response to:",
        options: [
          "The atrocities of World War II, including the Holocaust",
          "The collapse of the Soviet Union",
          "The Green Revolution",
          "The creation of the European Union"
        ],
        correct: 0,
        skill: "context",
        explanation: "Drafted after WWII, the UDHR aimed to prevent repeats of the mass atrocities of the war."
      },
      {
        question: "Article 2's language was most frequently invoked by which later movements?",
        options: [
          "Movements for civil rights, anti-apartheid, and women's rights",
          "Supporters of mercantilism",
          "Advocates of Social Darwinism",
          "Absolutist monarchs"
        ],
        correct: 0,
        skill: "causation",
        explanation: "Activists against segregation, apartheid, and gender discrimination appealed to universal rights without distinction."
      },
      {
        question: "Compared with the 1789 Declaration of the Rights of Man, the UDHR is most different in that it:",
        options: [
          "Rejects the idea of natural rights",
          "Explicitly applies rights regardless of race and sex, and to all humanity",
          "Places sovereignty in a monarch",
          "Applies only to citizens of France"
        ],
        correct: 1,
        skill: "comparison",
        explanation: "Both claim universal rights, but the UDHR explicitly includes all people regardless of race, sex, and other status. In practice, 1789 excluded women and others."
      }
    ]
  }
];

// Shuffle answer choices so the correct letter isn't predictable
function shuffleOptions(q) {
  const order = q.options.map((_, i) => i).sort(() => Math.random() - 0.5);
  return {
    ...q,
    options: order.map(i => q.options[i]),
    correct: order.indexOf(q.correct)
  };
}

// Flatten sets for one unit into quiz questions, keeping each set's questions
// together and attaching the shared source.
export function pickSourceQuestions(unitId) {
  const sets = stimulusSets
    .filter(s => s.unit === unitId)
    .sort(() => Math.random() - 0.5);

  return sets.flatMap(set =>
    set.questions.map((q, i) => ({
      ...shuffleOptions(q),
      id: `${set.id}-${i}`,
      unit: set.unit,
      stimulus: set.source,
      stimulusId: set.id,
      setSize: set.questions.length,
      setIndex: i
    }))
  );
}

export function getSetsForUnit(unitId) {
  return stimulusSets.filter(s => s.unit === unitId);
}

export default stimulusSets;
