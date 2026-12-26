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

  {
    id: "s1-tlatelolco",
    unit: 1,
    source: {
      title: "Bernal Díaz del Castillo, Spanish soldier, describing the market at Tlatelolco in Tenochtitlan, 1519 (adapted)",
      attribution: "The True History of the Conquest of New Spain, written c. 1568",
      text:
        "When we arrived at the great market place, called Tlatelolco, we were astounded at the number of people and the quantity of merchandise it contained, and at the good order and control that was maintained. Each kind of merchandise was kept by itself and had its fixed place. There were dealers in gold, silver, and precious stones, feathers, cloth, and cacao, and there were slaves brought to be sold. Some of our soldiers who had been in Constantinople and in Rome said that they had never seen a market so well arranged and so large."
    },
    questions: [
      {
        question: "The market described in the passage most directly reflects which feature of the Mexica (Aztec) state?",
        options: [
          "A tribute system that drew goods from conquered peoples into the capital",
          "A reliance on Spanish silver as currency",
          "The mit'a system of rotating labor",
          "A monotheistic religion that discouraged trade"
        ],
        correct: 0,
        skill: "context",
        explanation: "Tenochtitlan collected tribute such as cloth, cacao, and feathers from subject city-states, and those goods flowed through great markets like Tlatelolco."
      },
      {
        question: "Which aspect of Díaz's background is most important for a historian to consider when using this account?",
        options: [
          "He was a Mexica priest defending his own religion",
          "He wrote decades later as a conquistador, partly to defend the conquest and his own role in it",
          "He was a merchant who had never traveled outside Spain",
          "He was an Ottoman envoy comparing the Mexica to Europeans"
        ],
        correct: 1,
        skill: "sourcing",
        explanation: "Díaz wrote nearly 50 years after the events. His memory may be imperfect, and praising Tenochtitlan's greatness also made the Spanish conquest seem more impressive."
      },
      {
        question: "The soldiers' comparison to Constantinople and Rome is best used as evidence that:",
        options: [
          "Mexica cities were smaller than European cities",
          "Europeans had long-standing trade contacts with Mesoamerica",
          "Tenochtitlan was a large, highly organized urban center by world standards",
          "The Mexica had adopted Christianity before 1519"
        ],
        correct: 2,
        skill: "claims",
        explanation: "Men who had seen major Mediterranean cities judged Tlatelolco larger and better organized, showing the scale of Mexica urban life."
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

  {
    id: "s2-marco-polo",
    unit: 2,
    source: {
      title: "Marco Polo, Venetian merchant, describing the Yuan dynasty under Kublai Khan, c. 1298 (adapted)",
      attribution: "The Travels of Marco Polo",
      text:
        "In this city of Khanbaliq is the mint of the Great Khan, who makes his money from the bark of the mulberry tree, cut into pieces of paper and stamped with his seal. He causes all payments on his own account to be made with this paper, and he makes it pass current throughout all his kingdoms. No one dares refuse it on pain of death. And all his subjects receive it without hesitation, because wherever their business may take them, they can spend it again for any merchandise they wish."
    },
    questions: [
      {
        question: "The practice Polo describes is best understood as a continuation of earlier innovations from which dynasty?",
        options: [
          "The Song dynasty",
          "The Ming dynasty",
          "The Mughal dynasty",
          "The Abbasid dynasty"
        ],
        correct: 0,
        skill: "ccot",
        explanation: "The Song had already developed paper money and 'flying cash.' Mongol Yuan rulers kept many Chinese administrative and economic practices."
      },
      {
        question: "Polo's ability to travel from Venice to the Yuan court was most directly made possible by:",
        options: [
          "Portuguese sea routes around Africa",
          "The relative safety of overland trade under the Pax Mongolica",
          "The Ming treasure fleets of Zheng He",
          "The spread of the bubonic plague"
        ],
        correct: 1,
        skill: "causation",
        explanation: "Mongol control of Eurasia protected Silk Road traders and envoys, which made journeys like Polo's possible."
      },
      {
        question: "Polo's account was most significant in Europe because it:",
        options: [
          "Led directly to the Mongol conquest of Western Europe",
          "Persuaded the Yuan emperors to convert to Christianity",
          "Increased European interest in Asian wealth, helping to motivate later voyages of exploration",
          "Ended European demand for Chinese silk"
        ],
        correct: 2,
        skill: "causation",
        explanation: "Widely read descriptions of Asian riches fed European demand for direct access to Asia. Columbus owned and annotated a copy of Polo's book."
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

  {
    id: "s7-lenin-imperialism",
    unit: 7,
    source: {
      title: "Vladimir Lenin, Russian revolutionary, Imperialism, the Highest Stage of Capitalism, 1916 (adapted)",
      attribution: "Chapter 7",
      text:
        "Imperialism is capitalism at that stage of development at which the dominance of monopolies and finance capital is established, in which the export of capital has become very important, in which the division of the world among the international trusts has begun, and in which the division of all territories of the globe among the biggest capitalist powers has been completed."
    },
    questions: [
      {
        question: "Lenin's argument in the passage would most likely have been used to explain the outbreak of which conflict?",
        options: [
          "The Opium Wars",
          "The Seven Years' War",
          "World War I",
          "The Korean War"
        ],
        correct: 2,
        skill: "context",
        explanation: "Writing in 1916, Lenin argued that capitalist powers, having divided the world among themselves, were now fighting each other to redivide it."
      },
      {
        question: "Lenin's interpretation of imperialism differs most from the one in Kipling's \"The White Man's Burden\" in that Lenin:",
        options: [
          "Presents empire as a duty to civilize other peoples",
          "Explains empire as driven by the economic interests of capitalists",
          "Argues that empires were too weak to control their colonies",
          "Claims that imperialism had ended by 1900"
        ],
        correct: 1,
        skill: "comparison",
        explanation: "Kipling justified empire as a moral mission. Lenin saw it as the product of monopolies and banks seeking profits and investment abroad."
      },
      {
        question: "Ideas like those in the passage most directly influenced which later development?",
        options: [
          "Anti-colonial movements that combined nationalism with Marxist ideas, such as those in Vietnam",
          "The Meiji Restoration in Japan",
          "The rise of mercantilism in Europe",
          "The Congress of Vienna"
        ],
        correct: 0,
        skill: "causation",
        explanation: "Leaders such as Ho Chi Minh were drawn to Leninism because it linked the struggle against colonialism to the struggle against capitalism."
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

  {
    id: "s8-ho-chi-minh",
    unit: 8,
    source: {
      title: "Ho Chi Minh, Declaration of Independence of the Democratic Republic of Vietnam, September 2, 1945 (adapted)",
      attribution: "Speech in Hanoi",
      text:
        "\"All men are created equal. They are endowed by their Creator with certain unalienable rights; among these are Life, Liberty, and the pursuit of Happiness.\" This immortal statement was made in the Declaration of Independence of the United States of America in 1776. Nevertheless, for more than eighty years, the French imperialists, abusing the standard of Liberty, Equality, and Fraternity, have violated our Fatherland and oppressed our fellow citizens."
    },
    questions: [
      {
        question: "Ho Chi Minh's decision to quote the U.S. Declaration of Independence was most likely intended to:",
        options: [
          "Announce that Vietnam would become a U.S. colony",
          "Reject all Western political ideas",
          "Seek American support by using Enlightenment ideals the West itself had proclaimed",
          "Show support for the restoration of French rule"
        ],
        correct: 2,
        skill: "sourcing",
        explanation: "By quoting American and French revolutionary ideals, he appealed to the United States and exposed the hypocrisy of French colonial rule."
      },
      {
        question: "Which development most directly followed the declaration described in the passage?",
        options: [
          "Peaceful French withdrawal and immediate unification of Vietnam",
          "A war against France that ended with French defeat at Dien Bien Phu in 1954",
          "Vietnam's entry into NATO",
          "The partition of India and Pakistan"
        ],
        correct: 1,
        skill: "causation",
        explanation: "France tried to reclaim Indochina, and the Viet Minh fought until the French defeat at Dien Bien Phu, which led to the division of Vietnam."
      },
      {
        question: "Ho Chi Minh's path to independence differed most from Nehru's in India in that it:",
        options: [
          "Relied on armed struggle and was tied to communism and the Cold War",
          "Was achieved entirely through negotiation with the colonial power",
          "Produced a state that joined the Non-Aligned Movement immediately",
          "Did not involve nationalism"
        ],
        correct: 0,
        skill: "comparison",
        explanation: "India gained independence through mostly nonviolent mass movements and negotiation. Vietnam's struggle was a long armed conflict that became part of the Cold War."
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
  },
  {
    id: "s9-green-revolution",
    unit: 9,
    source: {
      title: "Practice passage on the Green Revolution",
      attribution: "Secondary source written for practice, in the style of a modern historian",
      text:
        "Beginning in the 1960s, high-yield varieties of wheat and rice, combined with chemical fertilizers, pesticides, and irrigation, sharply increased harvests in Mexico, India, and much of Asia. India, which had feared famine in the mid-1960s, became self-sufficient in grain within little more than a decade. But the gains were uneven. Farmers who could afford seeds, fertilizer, and pumps prospered, while poorer farmers often fell into debt or sold their land, and heavy chemical use and falling water tables left lasting damage in many regions."
    },
    questions: [
      {
        question: "The developments described in the passage are best understood as an example of:",
        options: [
          "Technological innovation that increased food production",
          "The collapse of global trade after 1945",
          "The spread of the Columbian Exchange",
          "Government rejection of science"
        ],
        correct: 0,
        skill: "claims",
        explanation: "The Green Revolution used new seeds, fertilizers, and irrigation to raise crop yields, helping to feed fast-growing populations."
      },
      {
        question: "Which statement best describes the author's argument about the Green Revolution?",
        options: [
          "It had no effect on food supplies",
          "It raised food production but worsened inequality and caused environmental damage",
          "It benefited poor farmers more than wealthy ones",
          "It was limited to Europe and North America"
        ],
        correct: 1,
        skill: "claims",
        explanation: "The passage credits big increases in harvests, then points to rural debt, land loss, and environmental harm as costs."
      },
      {
        question: "The environmental effects described at the end of the passage are most similar to which other development after 1900?",
        options: [
          "The eradication of smallpox",
          "The decline of the Atlantic slave trade",
          "The creation of the League of Nations",
          "Deforestation and pollution that came with rapid industrial and agricultural growth"
        ],
        correct: 3,
        skill: "comparison",
        explanation: "Like other rapid economic expansion in the 20th century, the Green Revolution put new strain on land, water, and ecosystems."
      }
    ]
  }
];

// Shuffle answer choices so the correct letter isn't predictable
export function shuffleOptions(q) {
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
