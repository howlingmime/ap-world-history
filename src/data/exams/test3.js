// Practice Test 3. Primary sources are excerpted and adapted; "practice passages"
// are written for this app in the style of a secondary source.

const test3 = {
  id: 'test-3',
  title: 'Practice Test 3',
  description: 'DBQ: reform in response to Western imperialism, 1850–1910. Sources include the Treaty of Nanjing and Nelson Mandela.',

  mcq: [
    // Unit 1
    {
      unit: 1,
      source: {
        title: 'Practice passage on the Mexica (Aztec) state',
        attribution: 'Secondary source written for practice, in the style of a modern historian',
        text:
          'From their island capital of Tenochtitlan, founded around 1325, the Mexica built a tributary empire through warfare and alliances. Conquered city-states kept their own rulers but had to send regular tribute of maize, cotton cloth, cacao, feathers, and war captives. Captives were sacrificed in great temple ceremonies, which the Mexica believed fed the sun and kept the universe in motion. The system brought enormous wealth to Tenochtitlan, but it also left many subject peoples resentful.'
      },
      questions: [
        {
          question: 'According to the passage, the Mexica maintained control over conquered peoples primarily by:',
          options: [
            'Demanding tribute from local rulers',
            'Directly governing every city-state through Mexica officials',
            'Converting conquered peoples to Christianity',
            'Building a network of roads with relay stations'
          ],
          correct: 0,
          skill: 'claims',
          explanation: 'The Mexica ruled indirectly: subject city-states kept their rulers but paid regular tribute.'
        },
        {
          question: 'The resentment described in the final sentence most directly contributed to which later development?',
          options: [
            'Indigenous peoples such as the Tlaxcalans allying with the Spanish against the Mexica in 1519–1521',
            'The rise of the Inca Empire, as refugees from Mexica rule fled south and joined the Inca armies in the Andes',
            'The spread of Islam into Mesoamerica',
            'The founding of Tenochtitlan'
          ],
          correct: 0,
          skill: 'causation',
          explanation: 'Thousands of Indigenous allies, especially Tlaxcalans, joined Cortés against the Mexica.'
        },
        {
          question: 'The Mexica use of religion to support state power is most similar to:',
          options: [
            'Rulers elsewhere claiming divine support',
            'The separation of church and state in the United States',
            'Enlightenment criticism of organized religion',
            'The secular government of the Soviet Union'
          ],
          correct: 0,
          skill: 'comparison',
          explanation: 'Many states of the period tied rulers\' authority to religious beliefs and rituals.'
        }
      ]
    },
    {
      unit: 1,
      questions: [
        {
          question: 'Which of the following best explains the spread of Buddhism in East and Southeast Asia before 1450?',
          options: [
            'Missionaries and merchants traveling along trade routes, and rulers who adopted the faith',
            'Forced conversion by the Mongols',
            'The influence of European missionaries',
            'The Crusades'
          ],
          correct: 0,
          skill: 'causation',
          explanation: 'Buddhism traveled with merchants and monks and won support from rulers in places such as Japan, Korea, and the Khmer Empire.'
        },
        {
          question: 'Foot binding among elite women in Song China is best understood as evidence of:',
          options: [
            'Patriarchal social structures reinforced by Neo-Confucian ideas',
            'The rising political power of women',
            'Buddhist teachings about the equality of all living beings, which spread from India along the Silk Roads',
            'Mongol cultural influence'
          ],
          correct: 0,
          skill: 'context',
          explanation: 'Foot binding restricted women\'s mobility and became a marker of status in a strongly patriarchal society.'
        }
      ]
    },

    // Unit 2
    {
      unit: 2,
      source: {
        title: 'Ibn Battuta, Moroccan traveler, describing China, c. 1350 (adapted)',
        attribution: 'From the Rihla (Travels)',
        text:
          'China is the safest and best country for the traveler. A man may travel for nine months alone with great wealth and have nothing to fear. In every Chinese city there is a quarter where the Muslims live by themselves, with their own mosques and their own judge. The Chinese use paper money for buying and selling; they do not use gold or silver coins. Yet I was greatly troubled by the many things that offended me, and I stayed indoors much of the time.'
      },
      questions: [
        {
          question: 'The Muslim quarters Ibn Battuta describes are best understood as evidence of:',
          options: [
            'Merchant diasporic communities',
            'The forced conversion of China to Islam',
            'The Mongol ban on foreign merchants',
            'European colonization of China'
          ],
          correct: 0,
          skill: 'context',
          explanation: 'Muslim merchants settled in Chinese port cities and kept their own institutions, a classic diasporic community.'
        },
        {
          question: 'The safety Ibn Battuta describes was most likely the result of:',
          options: [
            'Strong state control of trade routes under the Yuan dynasty',
            'The absence of any government in China',
            'Portuguese naval patrols that protected merchants traveling between China and the Indian Ocean',
            'The Ming treasure fleets'
          ],
          correct: 0,
          skill: 'causation',
          explanation: 'The Mongol Yuan state protected roads and merchants, part of the broader Pax Mongolica.'
        },
        {
          question: 'Ibn Battuta\'s final sentence is most useful to historians because it shows:',
          options: [
            'His own religious point of view',
            'That China had no Muslims',
            'That China banned foreign travelers',
            'That paper money was unknown in China'
          ],
          correct: 0,
          skill: 'sourcing',
          explanation: 'His discomfort reveals his own religious and cultural perspective, which shaped how he described China.'
        }
      ]
    },
    {
      unit: 2,
      questions: [
        {
          question: 'The growth of Venice and Genoa in the 1200s and 1300s was primarily based on:',
          options: [
            'Mediterranean trade connecting Europe with Silk Road and Indian Ocean goods',
            'Silver mines in the Americas',
            'Plantation agriculture on Mediterranean islands such as Cyprus and Crete, worked by enslaved laborers from Africa',
            'The Atlantic slave trade'
          ],
          correct: 0,
          skill: 'context',
          explanation: 'Italian city-states grew rich carrying Asian goods such as spices and silk from eastern Mediterranean ports into Europe.'
        },
        {
          question: 'Caravanserai along the Silk Roads served mainly to:',
          options: [
            'Shelter traveling merchants',
            'Collect tribute for the Inca state',
            'House Buddhist monks permanently',
            'Build ships for Indian Ocean trade'
          ],
          correct: 0,
          skill: 'context',
          explanation: 'These roadside inns made long-distance overland trade safer and easier, encouraging exchange.'
        }
      ]
    },

    // Unit 3
    {
      unit: 3,
      source: {
        title: 'Practice passage on the Songhai Empire',
        attribution: 'Secondary source written for practice, in the style of a modern historian',
        text:
          'Songhai rose on the ruins of Mali in the late 1400s. Sunni Ali captured Timbuktu and Djenné with a cavalry army and a fleet of war canoes on the Niger River. His successor Askia Muhammad, a devout Muslim, made the pilgrimage to Mecca, appointed Muslim judges, and supported Timbuktu\'s scholars, while dividing the empire into provinces under governors. Most rural subjects, however, continued to follow local religions. In 1591 a Moroccan army armed with muskets defeated Songhai\'s much larger forces.'
      },
      questions: [
        {
          question: 'Askia Muhammad\'s policies are best understood as an effort to:',
          options: [
            'Use Islam and bureaucratic administration to strengthen and legitimize his rule',
            'End trans-Saharan trade',
            'Convert Songhai to Christianity in order to gain Portuguese firearms for war against Morocco',
            'Ally with Portugal against Morocco'
          ],
          correct: 0,
          skill: 'claims',
          explanation: 'He tied his authority to Islam and organized provinces under governors, consolidating the state.'
        },
        {
          question: 'Songhai\'s defeat in 1591 best illustrates which broader development of 1450–1750?',
          options: [
            'The military advantage of gunpowder weapons in state expansion',
            'The decline of Islam in Africa',
            'The spread of the Columbian Exchange to Africa',
            'The rise of European colonies in West Africa'
          ],
          correct: 0,
          skill: 'context',
          explanation: 'Moroccan musketeers defeated a larger army, showing how firearms reshaped warfare and empires.'
        },
        {
          question: 'Songhai\'s relationship with Islam is most similar to that of which earlier state?',
          options: ['Mali', 'The Inca Empire', 'Song China', 'The Holy Roman Empire'],
          correct: 0,
          skill: 'comparison',
          explanation: 'Mali\'s rulers also embraced Islam and supported Timbuktu\'s scholars while many subjects kept local beliefs.'
        }
      ]
    },
    {
      unit: 3,
      source: {
        title: 'Practice passage on Louis XIV and Versailles',
        attribution: 'Secondary source written for practice, in the style of a modern historian',
        text:
          'Louis XIV, who ruled France from 1643 to 1715, moved his court to a vast new palace at Versailles. There, thousands of nobles competed for the honor of handing the king his shirt or holding a candle at his bedtime. Living at court and spending heavily on fashion and gambling, the nobles had little time or money to build up power in their provinces. Meanwhile Louis governed through officials called intendants, often drawn from the middle class, who collected taxes and enforced royal orders.'
      },
      questions: [
        {
          question: 'The practices at Versailles described in the passage were mainly intended to:',
          options: [
            'Weaken the nobles',
            'Prepare France for a democratic revolution',
            'Give the nobles control of tax collection',
            'Support the Protestant Reformation'
          ],
          correct: 0,
          skill: 'causation',
          explanation: 'Keeping nobles busy at court weakened their regional power, strengthening royal absolutism.'
        },
        {
          question: 'Louis XIV\'s use of intendants is most similar to which other ruler\'s policy?',
          options: [
            'Ottoman and Qing reliance on trained officials loyal to the central state',
            'The Mongol Golden Horde\'s indirect rule through Russian princes',
            'Feudal grants of land to knights',
            'The Mexica tribute system, in which conquered city-states kept their rulers but sent goods to Tenochtitlan'
          ],
          correct: 0,
          skill: 'comparison',
          explanation: 'Like Ottoman bureaucrats or Qing scholar-officials, the intendants depended on the ruler, not on noble birth.'
        },
        {
          question: 'Which of the following was a long-term consequence of Louis XIV\'s policies?',
          options: [
            'Heavy royal debt',
            'The permanent end of monarchy in France in 1715',
            'France\'s conversion to Protestantism',
            'The loss of all French colonies'
          ],
          correct: 0,
          skill: 'causation',
          explanation: 'Costly wars and court spending left debts that, combined with later wars, helped trigger the 1789 crisis.'
        }
      ]
    },
    {
      unit: 3,
      questions: [
        {
          question: 'The Taj Mahal, built by Shah Jahan, is best understood as an example of:',
          options: [
            'Rulers using monumental architecture to display power and legitimacy',
            'European influence on Mughal art',
            'The rejection of Islamic culture by the Mughals',
            'Hindu temple design'
          ],
          correct: 0,
          skill: 'context',
          explanation: 'Like Versailles or the Süleymaniye Mosque, the Taj Mahal displayed the wealth and glory of the dynasty.'
        }
      ]
    },

    // Unit 4
    {
      unit: 4,
      source: {
        title: 'Hernán Cortés, Spanish conquistador, letter to Emperor Charles V, 1520 (adapted)',
        attribution: 'Second Letter from Mexico',
        text:
          'This great city of Tenochtitlan is built on a salt lake, and it is as large as Seville or Córdoba. There are many squares where trade is carried on, and one square twice as large as that of Salamanca where more than sixty thousand people come each day to buy and sell. The people of Tlaxcala, enemies of Moctezuma, have offered themselves as vassals of Your Majesty and have joined me with many thousands of warriors.'
      },
      questions: [
        {
          question: 'Cortés\'s purpose in describing Tenochtitlan\'s size and wealth was most likely to:',
          options: [
            'Win royal support',
            'Discourage other Spaniards from going to Mexico',
            'Persuade Moctezuma to surrender',
            'Convince the Pope to end the conquest'
          ],
          correct: 0,
          skill: 'sourcing',
          explanation: 'Cortés had acted without full authorization and needed the emperor\'s backing; a rich prize made his case stronger.'
        },
        {
          question: 'The final sentence of the letter best supports which claim about the Spanish conquest?',
          options: [
            'Spanish success depended heavily on alliances with Indigenous enemies of the Mexica',
            'The Spanish conquered Mexico without any help',
            'The Tlaxcalans were allies of Moctezuma',
            'The conquest was achieved mainly through trade agreements in which the Mexica exchanged gold for Spanish horses and steel'
          ],
          correct: 0,
          skill: 'claims',
          explanation: 'Thousands of Tlaxcalan and other Indigenous warriors fought alongside a few hundred Spaniards.'
        },
        {
          question: 'Besides Indigenous allies, which factor most contributed to the fall of Tenochtitlan in 1521?',
          options: [
            'A smallpox epidemic that killed much of the city\'s population',
            'A Portuguese naval blockade',
            'The Mexica conversion to Christianity',
            'A famine caused by the potato blight'
          ],
          correct: 0,
          skill: 'causation',
          explanation: 'Smallpox struck in 1520, killing many people, including the Mexica ruler Cuitláhuac, before the final siege.'
        }
      ]
    },
    {
      unit: 4,
      source: {
        title: 'Practice passage on Queen Nzinga of Ndongo and Matamba',
        attribution: 'Secondary source written for practice, in the style of a modern historian',
        text:
          'In the early 1600s the Portuguese colony of Luanda raided the kingdom of Ndongo for captives to ship to Brazil. Nzinga, sister of Ndongo\'s king, negotiated with the Portuguese in 1622 and accepted baptism to strengthen her position. After becoming queen, she fought the Portuguese for decades, allied with Dutch traders, conquered the neighboring kingdom of Matamba, and welcomed escaped slaves into her armies. Yet Matamba also sold war captives into the Atlantic trade, and Nzinga finally made peace with Portugal in 1656.'
      },
      questions: [
        {
          question: 'Nzinga\'s actions described in the passage best illustrate:',
          options: [
            'African rulers resisting and adapting',
            'Complete African acceptance of Portuguese rule',
            'The end of the Atlantic slave trade in the 1600s',
            'The spread of Islam in Central Africa'
          ],
          correct: 0,
          skill: 'claims',
          explanation: 'Nzinga negotiated, converted, fought, and made alliances to protect her power against Portugal.'
        },
        {
          question: 'Nzinga\'s alliance with the Dutch was possible because:',
          options: [
            'European powers competed with each other for trade and territory in the Atlantic world',
            'The Dutch had abolished slavery and promised to free all captives held in Portuguese Angola and Brazil',
            'The Dutch controlled the Ottoman Empire',
            'Portugal and the Netherlands were united under one king'
          ],
          correct: 0,
          skill: 'context',
          explanation: 'Dutch and Portuguese rivalry in Africa and Brazil gave African rulers chances to play Europeans against each other.'
        },
        {
          question: 'The passage\'s final sentence complicates the view of Nzinga as a resister because it shows that:',
          options: [
            'Matamba sold captives',
            'She was never baptized',
            'She defeated Portugal completely',
            'She opposed all trade with Europeans'
          ],
          correct: 0,
          skill: 'claims',
          explanation: 'Matamba sold captives too, showing how African states could resist Portugal while participating in the trade.'
        }
      ]
    },
    {
      unit: 4,
      questions: [
        {
          question: 'Which of the following was a major reason European states sponsored voyages of exploration after 1450?',
          options: [
            'To reach Asian spice markets directly',
            'To escape the Industrial Revolution',
            'To spread Buddhism',
            'To find markets for factory-made goods'
          ],
          correct: 0,
          skill: 'causation',
          explanation: 'Portugal and Spain sought sea routes to Asia to bypass intermediaries and profit directly from the spice trade.'
        },
        {
          question: 'The Pueblo Revolt of 1680 is best understood as:',
          options: [
            'Indigenous resistance to Spanish religious and labor demands in New Mexico',
            'A Portuguese attack on Brazil',
            'A slave revolt in Haiti',
            'A Dutch rebellion against Spanish rule over the Netherlands that spread to Spain\'s colonies in North America'
          ],
          correct: 0,
          skill: 'context',
          explanation: 'Pueblo peoples drove out the Spanish for twelve years, rejecting forced labor and suppression of their religion.'
        }
      ]
    },

    // Unit 5
    {
      unit: 5,
      source: {
        title: 'Adam Smith, Scottish economist, The Wealth of Nations, 1776 (adapted)',
        attribution: 'Book IV',
        text:
          'Every individual endeavors to employ his capital so that its produce may be of the greatest value. He generally neither intends to promote the public interest, nor knows how much he is promoting it. He intends only his own gain, and he is in this, as in many other cases, led by an invisible hand to promote an end which was no part of his intention. By pursuing his own interest he frequently promotes that of society more effectually than when he really intends to promote it.'
      },
      questions: [
        {
          question: 'Smith\'s argument most directly challenged which economic system?',
          options: ['Mercantilism', 'Communism', 'Feudalism in Japan', 'Socialism'],
          correct: 0,
          skill: 'context',
          explanation: 'Smith argued against mercantilist government control of trade, favoring free markets.'
        },
        {
          question: 'Smith\'s ideas were most influential in supporting:',
          options: [
            'Laissez-faire capitalism and free trade in the 1800s',
            'The Five-Year Plans in the Soviet Union',
            'The encomienda system, which Spanish reformers defended as the most efficient way to organize colonial labor',
            'The Ming ban on maritime trade'
          ],
          correct: 0,
          skill: 'causation',
          explanation: 'Industrial capitalists and free-trade advocates, especially in Britain, drew on Smith\'s ideas.'
        },
        {
          question: 'Smith\'s ideas are best understood as part of which broader intellectual movement?',
          options: [
            'The Enlightenment',
            'The Protestant Reformation',
            'Neo-Confucianism',
            'Romanticism'
          ],
          correct: 0,
          skill: 'context',
          explanation: 'Like other Enlightenment thinkers, Smith sought natural laws governing human society.'
        }
      ]
    },
    {
      unit: 5,
      source: {
        title: 'Practice passage on Muhammad Ali of Egypt',
        attribution: 'Secondary source written for practice, in the style of a modern historian',
        text:
          'Muhammad Ali, the Ottoman governor of Egypt from 1805 to 1848, set out to build a modern state that could stand up to both the Ottoman sultan and the Europeans. He seized land from old elites, forced peasants to grow cotton for export, built textile mills and arsenals, and sent students to study in France. His conscript army conquered Sudan and threatened Istanbul itself. But his factories struggled to compete with cheap British goods, and after European powers forced him to accept free-trade treaties, much of his industry collapsed.'
      },
      questions: [
        {
          question: 'Muhammad Ali\'s policies are best described as:',
          options: [
            'State-led modernization',
            'Laissez-faire capitalism',
            'An attempt to restore the Mamluk system',
            'Communist collectivization'
          ],
          correct: 0,
          skill: 'claims',
          explanation: 'The state, not private investors, built factories and a modern army.'
        },
        {
          question: 'Muhammad Ali\'s program is most similar to which later effort?',
          options: [
            'The Meiji government\'s industrialization of Japan',
            'The Boxer Rebellion',
            'The Sepoy Rebellion',
            'The Taiping Rebellion'
          ],
          correct: 0,
          skill: 'comparison',
          explanation: 'Both were state-led attempts to adopt Western technology to build strength, though Japan\'s was far more lasting.'
        },
        {
          question: 'According to the passage, a major reason Muhammad Ali\'s industrialization failed was:',
          options: [
            'Cheap British imports',
            'A lack of cotton in Egypt',
            'The Ottoman conquest of Egypt in 1840',
            'Religious opposition to factories'
          ],
          correct: 0,
          skill: 'causation',
          explanation: 'Cheap British imports and free-trade treaties undercut Egypt\'s protected industries.'
        }
      ]
    },
    {
      unit: 5,
      questions: [
        {
          question: 'Nationalism in the 1800s most directly contributed to:',
          options: [
            'The unification of Italy and Germany',
            'The breakup of the United States into separate nations after the Civil War',
            'The founding of the Mughal Empire',
            'The spread of feudalism'
          ],
          correct: 0,
          skill: 'causation',
          explanation: 'Nationalist movements and leaders such as Cavour, Garibaldi, and Bismarck unified Italy (1861) and Germany (1871).'
        },
        {
          question: 'Which of the following was a major goal of the women\'s suffrage movement of the late 1800s?',
          options: [
            'Winning the right to vote for women',
            'Ending all factory work',
            'Restoring absolute monarchy',
            'Expanding mercantilism'
          ],
          correct: 0,
          skill: 'context',
          explanation: 'Suffragists campaigned for voting rights; New Zealand granted women the vote in 1893.'
        }
      ]
    },

    // Unit 6
    {
      unit: 6,
      source: {
        title: 'Treaty of Nanjing between Great Britain and Qing China, 1842 (adapted)',
        attribution: 'Treaty ending the First Opium War',
        text:
          'Article 2: British subjects shall be allowed to reside for the purpose of carrying on their commercial pursuits at the cities of Canton, Amoy, Fuzhou, Ningbo, and Shanghai.\nArticle 3: The island of Hong Kong is ceded to Her Majesty the Queen of Great Britain and her heirs forever.\nArticle 6: The Emperor of China agrees to pay the sum of twelve millions of dollars for the expenses of the war.'
      },
      questions: [
        {
          question: 'The treaty is best understood as an example of:',
          options: [
            'An unequal treaty imposed after military defeat',
            'A trade agreement negotiated between equals',
            'China\'s expansion into Southeast Asia after it defeated the British navy off the coast of Canton',
            'British withdrawal from Asia'
          ],
          correct: 0,
          skill: 'claims',
          explanation: 'China was forced to open ports, give up territory, and pay for the war, with nothing in return.'
        },
        {
          question: 'The war that this treaty ended was caused mainly by:',
          options: [
            'China\'s ban on opium',
            'A Chinese invasion of India',
            'The Taiping Rebellion',
            'Japanese competition for Chinese markets'
          ],
          correct: 0,
          skill: 'causation',
          explanation: 'When Commissioner Lin Zexu destroyed British opium in 1839, Britain went to war to protect the trade.'
        },
        {
          question: 'Which of the following was a long-term effect of treaties like this one?',
          options: [
            'Growing foreign control of China',
            'China\'s rapid rise as a colonial power',
            'The end of Western trade with China',
            'The restoration of the Ming dynasty'
          ],
          correct: 0,
          skill: 'causation',
          explanation: 'Later unequal treaties and spheres of influence deepened foreign control and undermined Qing authority.'
        }
      ]
    },
    {
      unit: 6,
      source: {
        title: 'Practice passage on the Battle of Adwa',
        attribution: 'Secondary source written for practice, in the style of a modern historian',
        text:
          'In 1896, at Adwa in the highlands of Ethiopia, the army of Emperor Menelik II crushed an Italian invasion force, killing or capturing thousands. Menelik had prepared carefully: he had bought tens of thousands of modern rifles from France and Russia, as well as artillery, and he united rival regional lords behind him. The victory forced Italy to recognize Ethiopian independence. Across Africa and the African diaspora, Adwa became a symbol that European conquest was not inevitable.'
      },
      questions: [
        {
          question: 'According to the passage, Ethiopia\'s victory was made possible mainly by:',
          options: [
            'Modern rifles and unity',
            'An alliance with Britain against Italy',
            'Italy\'s decision not to fight',
            'Isolation from all European contact'
          ],
          correct: 0,
          skill: 'causation',
          explanation: 'Menelik bought modern firearms and united his nobles, giving him a large, well-armed army.'
        },
        {
          question: 'Ethiopia\'s outcome in the age of imperialism is most similar to that of:',
          options: [
            'Siam (Thailand), which also kept its independence',
            'India, which came under direct British rule',
            'The Congo, which became a personal possession of King Leopold II',
            'Algeria, which was made part of France and settled by hundreds of thousands of Europeans'
          ],
          correct: 0,
          skill: 'comparison',
          explanation: 'Siam and Ethiopia were among the few states in Africa and Asia that avoided colonization.'
        },
        {
          question: 'The final sentence of the passage best supports which claim?',
          options: [
            'Adwa inspired later anti-colonial and Pan-African movements',
            'Adwa ended European imperialism in Africa',
            'Italy colonized Ethiopia immediately after Adwa',
            'Adwa had little meaning outside Ethiopia'
          ],
          correct: 0,
          skill: 'claims',
          explanation: 'As a symbol of African victory, Adwa inspired Pan-Africanists and anti-colonial activists.'
        }
      ]
    },
    {
      unit: 6,
      questions: [
        {
          question: 'King Leopold II\'s rule over the Congo Free State (1885–1908) became notorious for:',
          options: [
            'Brutal forced labor to collect rubber, which killed millions',
            'Granting independence to the Congo',
            'Building the Suez Canal with forced labor recruited from the Congo basin and East Africa',
            'Abolishing the slave trade in Africa'
          ],
          correct: 0,
          skill: 'context',
          explanation: 'Leopold\'s agents used terror, including mutilation, to force Congolese people to gather rubber.'
        }
      ]
    },

    // Unit 7
    {
      unit: 7,
      source: {
        title: 'U.S. President Woodrow Wilson, the Fourteen Points, speech to Congress, January 1918 (adapted)',
        attribution: 'Points 5 and 14',
        text:
          'V. A free, open-minded, and absolutely impartial adjustment of all colonial claims, based upon a strict observance of the principle that in determining all such questions of sovereignty the interests of the populations concerned must have equal weight with the claims of the government whose title is to be determined.\nXIV. A general association of nations must be formed for the purpose of affording mutual guarantees of political independence and territorial integrity to great and small states alike.'
      },
      questions: [
        {
          question: 'Point 14 most directly led to the creation of:',
          options: ['The League of Nations', 'The United Nations', 'NATO', 'The Warsaw Pact'],
          correct: 0,
          skill: 'causation',
          explanation: 'The League of Nations was created in 1919, though the U.S. Senate refused to join.'
        },
        {
          question: 'Point 5 was most significant to people in colonies because it:',
          options: [
            'Raised hopes that went unmet',
            'Granted immediate independence to all colonies',
            'Gave Germany\'s colonies to the United States',
            'Ended the mandate system'
          ],
          correct: 0,
          skill: 'context',
          explanation: 'Colonized peoples from Egypt to Korea appealed to Wilson\'s ideals, but the victors kept and even expanded their empires.'
        },
        {
          question: 'Disappointment with the peace settlement most directly contributed to which development?',
          options: [
            'The May Fourth Movement in China after Shandong was given to Japan',
            'The Meiji Restoration',
            'The Opium Wars',
            'The Berlin Conference, which divided the former German colonies in Africa among Britain and France'
          ],
          correct: 0,
          skill: 'causation',
          explanation: 'Chinese students protested in 1919 when the Treaty of Versailles transferred German rights in Shandong to Japan.'
        }
      ]
    },
    {
      unit: 7,
      questions: [
        {
          question: 'Japan\'s invasion of China in 1937 was most directly motivated by:',
          options: [
            'A need for resources',
            'A Chinese attack on Tokyo',
            'Pressure from the League of Nations',
            'The spread of communism in Japan'
          ],
          correct: 0,
          skill: 'causation',
          explanation: 'Resource-poor Japan sought land, coal, iron, and markets, building on its 1931 seizure of Manchuria.'
        },
        {
          question: 'The use of atomic bombs on Hiroshima and Nagasaki in 1945 is best understood as an example of:',
          options: [
            'New military technologies that greatly increased the destructiveness of 20th-century warfare',
            'The continued use of medieval siege tactics',
            'Japan\'s use of nuclear weapons against U.S. forces in the Pacific, which led the United States to respond in kind',
            'A peace agreement between the U.S. and Japan'
          ],
          correct: 0,
          skill: 'context',
          explanation: 'Like poison gas, tanks, and aerial bombing, atomic weapons made modern war far more deadly for civilians.'
        }
      ]
    },

    // Unit 8
    {
      unit: 8,
      source: {
        title: 'Nelson Mandela, statement at the Rivonia Trial, Pretoria, South Africa, 1964 (adapted)',
        attribution: 'Speech from the dock, before being sentenced to life imprisonment',
        text:
          'During my lifetime I have dedicated myself to this struggle of the African people. I have fought against white domination, and I have fought against black domination. I have cherished the ideal of a democratic and free society in which all persons live together in harmony and with equal opportunities. It is an ideal which I hope to live for and to achieve. But if needs be, it is an ideal for which I am prepared to die.'
      },
      questions: [
        {
          question: 'Mandela\'s statement was a response to:',
          options: [
            'Apartheid',
            'British colonial rule in India',
            'Soviet control of Eastern Europe',
            'The Rwandan genocide'
          ],
          correct: 0,
          skill: 'context',
          explanation: 'From 1948, South Africa\'s government enforced apartheid, denying Black South Africans political rights.'
        },
        {
          question: 'Mandela\'s ideal of a society "in which all persons live together in harmony" most directly reflects:',
          options: [
            'Universal human rights principles like those in the UN\'s 1948 Universal Declaration of Human Rights',
            'Social Darwinism',
            'Mercantilism',
            'The divine right of kings'
          ],
          correct: 0,
          skill: 'comparison',
          explanation: 'His call for equality regardless of race echoes the universal rights of the UDHR.'
        },
        {
          question: 'Apartheid in South Africa ended in the early 1990s mainly as a result of:',
          options: [
            'Resistance plus global sanctions',
            'A U.S. military invasion',
            'The return of British colonial rule',
            'A Soviet takeover'
          ],
          correct: 0,
          skill: 'causation',
          explanation: 'Protests, strikes, and armed struggle at home, plus global economic and sports boycotts, forced negotiations; Mandela was elected president in 1994.'
        }
      ]
    },
    {
      unit: 8,
      questions: [
        {
          question: 'The partition of British India in 1947 resulted in:',
          options: [
            'The creation of India and Pakistan, accompanied by mass migration and communal violence',
            'A single united independent India',
            'The return of the Mughal Empire',
            'British annexation of Pakistan'
          ],
          correct: 0,
          skill: 'causation',
          explanation: 'Millions of Hindus, Muslims, and Sikhs fled across the new borders, and hundreds of thousands died.'
        },
        {
          question: 'The Vietnam War is best understood as both a war of decolonization and:',
          options: [
            'A Cold War proxy conflict',
            'A religious war between Buddhists and Hindus',
            'A war to restore the Qing dynasty',
            'A conflict over the Suez Canal'
          ],
          correct: 0,
          skill: 'context',
          explanation: 'After defeating France, Vietnam became a battleground between communist North Vietnam, backed by the USSR and China, and the U.S.-backed South.'
        }
      ]
    },

    // Unit 9
    {
      unit: 9,
      source: {
        title: 'Average life expectancy at birth, world (approximate)',
        attribution: 'Adapted from estimates compiled by economic historians and the United Nations',
        text: '1900: about 32 years\n1950: about 46 years\n1975: about 60 years\n2000: about 66 years'
      },
      questions: [
        {
          question: 'The trend shown in the data was most directly caused by:',
          options: [
            'Advances in medicine, vaccination, sanitation, and food production',
            'The end of all major wars after 1900, which allowed governments to spend more on schools and hospitals',
            'Declining global population',
            'The Columbian Exchange'
          ],
          correct: 0,
          skill: 'causation',
          explanation: 'Vaccines, antibiotics, clean water, and the Green Revolution sharply reduced deaths, especially among children.'
        },
        {
          question: 'Which of the following was a major consequence of the trend in the data?',
          options: [
            'Rapid global population growth',
            'A worldwide labor shortage',
            'The end of urbanization',
            'Falling demand for food'
          ],
          correct: 0,
          skill: 'causation',
          explanation: 'Lower death rates led to rapid population growth, from about 2.5 billion in 1950 to over 6 billion by 2000.'
        },
        {
          question: 'Which development after 1980 most challenged the trend shown in the data in some regions?',
          options: [
            'The HIV/AIDS epidemic, especially in sub-Saharan Africa',
            'The eradication of smallpox',
            'The Green Revolution',
            'The discovery of penicillin'
          ],
          correct: 0,
          skill: 'ccot',
          explanation: 'HIV/AIDS caused life expectancy to fall sharply in several southern African countries in the 1990s.'
        }
      ]
    },
    {
      unit: 9,
      questions: [
        {
          question: 'The European Union is best understood as an example of:',
          options: [
            'Regional integration',
            'A Cold War military alliance led by the Soviet Union',
            'A colonial empire',
            'A religious organization'
          ],
          correct: 0,
          skill: 'context',
          explanation: 'Beginning with coal and steel cooperation in the 1950s, European states built a common market and later a shared currency.'
        },
        {
          question: 'Which of the following best describes a cultural effect of globalization after 1990?',
          options: [
            'Spread of global pop culture and local pushback',
            'The end of all cultural exchange',
            'The disappearance of national identities everywhere',
            'A ban on international travel'
          ],
          correct: 0,
          skill: 'claims',
          explanation: 'Global media spread music, film, and brands, while some groups pushed back to defend local cultures and religious values.'
        }
      ]
    }
  ],

  saqs: [
    {
      id: 't3-saq1',
      unit: 3,
      type: 'SAQ',
      stimulus: {
        title: 'Practice passage on the Ottoman millet system',
        attribution: 'Secondary source written for practice, in the style of a modern historian',
        text:
          'The Ottoman sultans ruled over Greek Orthodox Christians, Armenians, Jews, and Muslims of many backgrounds. Rather than forcing conversion, they organized non-Muslims into religious communities, later called millets, each led by its own religious authorities, who ran courts for family law, schools, and charities and collected taxes. Non-Muslims paid an extra tax and faced restrictions, but they could practice their faith. This flexible arrangement helped keep a diverse empire stable for centuries, though it also kept communities separate and unequal.'
      },
      prompt:
        '(a) Identify ONE way the millet system described in the passage organized non-Muslim subjects. (b) Explain ONE reason the Ottoman sultans used the millet system. (c) Explain ONE way another land-based empire treated religious minorities differently from the Ottomans in the period 1450–1750.',
      guidance:
        'Strong answers name a feature (communities led by their own religious leaders, own courts and schools, extra tax), explain the sultans\' motive (stability, tax revenue, ruling a diverse empire with less resistance), and contrast with a specific empire: the Safavids pressuring Sunnis to convert, Aurangzeb reimposing the jizya, or Spain expelling Jews and Muslims.',
      rubric: [
        { description: 'Identify a feature of the millet system', keywords: [['communit', 'religious leader', 'own court', 'school', 'tax', 'self-govern', 'autonom']] },
        { description: 'Explain the sultans\' motive (stability, revenue)', keywords: [['stabil', 'loyal', 'revenue', 'tax', 'diverse', 'rebel', 'control']] },
        { description: 'Name another empire', keywords: [['safavid', 'mughal', 'aurangzeb', 'akbar', 'spain', 'spanish', 'qing', 'france']] },
        { description: 'Explain the difference in treatment', keywords: [['convert', 'forced', 'expel', 'jizya', 'toleran', 'persecut', 'inquisition']] }
      ]
    },
    {
      id: 't3-saq2',
      unit: 8,
      type: 'SAQ',
      stimulus: {
        title: 'Mohandas K. Gandhi, Hind Swaraj (Indian Home Rule), 1909 (adapted)',
        attribution: 'Book written as a dialogue between a reader and an editor',
        text:
          'Passive resistance is a method of securing rights by personal suffering; it is the reverse of resistance by arms. When I refuse to do a thing that is repugnant to my conscience, I use soul-force. If this kind of force is used to cause a government to repeal an unjust law, it is the true way. The English have not taken India; we have given it to them. They are not in India because of their strength, but because we keep them.'
      },
      prompt:
        '(a) Identify ONE argument Gandhi makes in the passage. (b) Explain ONE way Gandhi put the ideas in the passage into practice in the period 1919–1947. (c) Explain ONE way another independence movement in the period 1900–1975 differed from the methods Gandhi describes.',
      guidance:
        'Strong answers name an argument (nonviolent "soul-force" is stronger than arms; British rule depends on Indian cooperation), give a specific campaign (non-cooperation 1920–22, the Salt March 1930, Quit India 1942, boycotts of British cloth), and contrast with an armed struggle: Algeria\'s FLN, Kenya\'s Mau Mau, or the Viet Minh.',
      rubric: [
        { description: 'Identify an argument (nonviolence, Indian cooperation sustains British rule)', keywords: [['nonviolen', 'passive', 'soul-force', 'suffering', 'cooperat', 'consent', 'arms']] },
        { description: 'Name a Gandhian campaign', keywords: [['salt march', 'non-cooperation', 'quit india', 'boycott', 'civil disobedience', 'homespun', 'khadi', 'swadeshi']] },
        { description: 'Name another independence movement', keywords: [['algeria', 'fln', 'kenya', 'mau mau', 'vietnam', 'viet minh', 'ho chi minh', 'angola', 'mozambique']] },
        { description: 'Explain the difference (armed struggle, violence)', keywords: [['armed', 'violen', 'war', 'guerrilla', 'fight', 'military']] }
      ]
    },
    {
      id: 't3-saq3',
      unit: 1,
      type: 'SAQ',
      prompt:
        '(a) Identify ONE way Islam spread to a new region in the period 1200–1450. (b) Explain ONE way Islamic states contributed to intellectual or cultural developments in the period 1200–1450. (c) Explain ONE way the political unity of the Islamic world changed in the period 1200–1450.',
      guidance:
        'Strong answers name a pathway (merchants to West Africa and Southeast Asia, Sufi missionaries, military conquest in the Delhi Sultanate), a contribution (preservation and translation of Greek texts, advances in mathematics and astronomy, Timbuktu\'s libraries, Persian literature), and a political change (fragmentation of the Abbasid caliphate, the Mongol sack of Baghdad in 1258, rise of Turkic states such as the Seljuks and the early Ottomans).',
      rubric: [
        { description: 'Identify a pathway of spread (merchants, Sufis, conquest)', keywords: [['merchant', 'trade', 'sufi', 'conquest', 'missionar', 'mali', 'indonesia', 'malacca', 'delhi']] },
        { description: 'Explain an intellectual or cultural contribution', keywords: [['math', 'algebra', 'astronom', 'medicine', 'translat', 'greek', 'timbuktu', 'house of wisdom', 'scholar']] },
        { description: 'Explain a political change (fragmentation, Mongols, Turkic states)', keywords: [['abbasid', 'baghdad', '1258', 'mongol', 'seljuk', 'ottoman', 'fragment', 'mamluk', 'decline']] }
      ]
    },
    {
      id: 't3-saq4',
      unit: 9,
      type: 'SAQ',
      prompt:
        '(a) Identify ONE technological innovation in communication or transportation in the period 1950–2001. (b) Explain ONE way that innovation increased global economic connections. (c) Explain ONE way people resisted or criticized economic globalization in the period 1980–2001.',
      guidance:
        'Strong answers name a specific technology (container shipping, jet air travel, satellites, personal computers, the internet, cell phones), explain an effect (global supply chains, outsourcing, faster financial transactions), and give a specific form of resistance (the 1999 WTO protests in Seattle, the Zapatista uprising against NAFTA, environmental and labor activism, economic nationalism).',
      rubric: [
        { description: 'Name a technology', keywords: [['internet', 'container', 'jet', 'satellite', 'computer', 'cell phone', 'mobile', 'television']] },
        { description: 'Explain an economic effect', keywords: [['trade', 'supply chain', 'outsourc', 'multinational', 'corporation', 'market', 'cheaper', 'faster']] },
        { description: 'Give an example of resistance', keywords: [['seattle', 'wto', 'zapatista', 'nafta', 'protest', 'union', 'environmental', 'anti-globalization', 'tariff']] }
      ]
    }
  ],

  dbq: {
    id: 't3-dbq',
    unit: 6,
    title: 'Reform in the Face of Imperialism',
    prompt:
      'Evaluate the extent to which states in East Asia and the Ottoman Empire reformed their governments and societies in response to Western imperialism in the period 1850–1910.',
    contextHint:
      'Possible context: European and American industrialization created enormous military and economic advantages; Britain defeated China in the Opium Wars, and Commodore Perry forced Japan to open its ports in 1853–54; the Ottoman Empire had been losing territory to European powers since the late 1700s.',
    outsideEvidence: [
      'Japan\'s victory over Russia in the Russo-Japanese War (1904–1905)',
      'The Self-Strengthening Movement\'s arsenals and shipyards in China',
      'The Young Turk Revolution of 1908',
      'The Sino-Japanese War of 1894–1895',
      'The Ottoman Constitution of 1876 and its suspension by Abdulhamid II'
    ],
    documents: [
      {
        source: 'Feng Guifen, Chinese scholar and adviser, "On the Adoption of Western Knowledge," 1861 (adapted)',
        text:
          'We are shamefully humiliated by the foreigners. Why are they small and yet strong, while we are large and yet weak? We should use the ethical teachings of China as the foundation and supplement them with the methods of the foreign countries for wealth and strength. What we then have to learn from the barbarians is only one thing: solid ships and effective guns.',
        sourcing: 'Point of view: a Confucian scholar who wanted to borrow Western technology while keeping Chinese values, the core idea of the Self-Strengthening Movement.'
      },
      {
        source: 'Ottoman Reform Edict (Hatt-ı Hümayun), issued by Sultan Abdulmejid I, 1856 (adapted)',
        text:
          'The guarantees promised to all the subjects of my Empire, without distinction of class or religion, for the security of their persons and property and the preservation of their honor, are confirmed. Every distinction tending to make any class of my subjects inferior to another because of their religion, language, or race shall be forever removed from administrative documents. All subjects shall be admitted to public employment.',
        sourcing: 'Historical situation: issued as the Crimean War ended, when the Ottomans needed the support of Britain and France, who pressured them to improve the status of Christians.'
      },
      {
        source: 'Fukuzawa Yukichi, Japanese educator and writer, "On Leaving Asia," newspaper editorial, 1885 (adapted)',
        text:
          'The wind of Western civilization is blowing to the East, and every blade of grass and every tree is bending before it. Our country cannot wait for the enlightenment of our neighbors so that we may work together to develop Asia. We must leave their ranks and cast our lot with the civilized nations of the West.',
        sourcing: 'Point of view: an influential promoter of Western learning, impatient with China and Korea; his ideas fed Japan\'s sense of superiority over its neighbors.'
      },
      {
        source: 'Itō Hirobumi, principal author of the Meiji Constitution, Commentaries on the Constitution of the Empire of Japan, 1889 (adapted)',
        text:
          'The sacred throne was established at the time when the heavens and the earth became separated. The Emperor is Heaven-descended, divine, and sacred. He combines in himself the rights of sovereignty. The Imperial Diet shall give its consent to laws, but it is the Emperor who sanctions them and orders them to be promulgated.',
        sourcing: 'Purpose: the constitution borrowed from Prussia\'s, adopting Western forms such as a parliament while keeping power in the hands of the emperor and his advisers.'
      },
      {
        source: 'Railway track in operation in Japan (approximate)',
        text: '1872: about 30 kilometers\n1890: about 2,300 kilometers\n1910: about 8,000 kilometers',
        sourcing: 'Historical situation: the Meiji state built the first lines itself and encouraged private companies, showing the speed of state-led industrialization.'
      },
      {
        source: 'Kang Youwei, Chinese reformer, memorial to the Guangxu Emperor, 1898 (adapted)',
        text:
          'If we continue to cling to old ways, we shall lose our territory and our people. Look at Japan: within thirty years of reforming its institutions, it became strong enough to defeat us. I beg Your Majesty to adopt the Meiji reforms as a model, to establish modern schools and a constitution, and to change our laws as well as our weapons.',
        sourcing: 'Historical situation: written after China\'s defeat by Japan in 1895; the Hundred Days\' Reform it inspired was crushed by Empress Dowager Cixi.'
      },
      {
        source: 'Placard posted by members of the Boxer movement in northern China, 1900 (adapted)',
        text:
          'The foreign devils came with their teaching, and converts to Catholicism and Protestantism have become numerous. They have no respect for the gods, and they deceive our emperor. The rain no longer falls and the earth is dry. Tear up the railways, cut the telegraph lines, destroy the steamships, and kill the foreigners.',
        sourcing: 'Point of view: a popular anti-foreign movement that rejected Western technology outright, a contrast to the reformers in Docs 1 and 6.'
      }
    ]
  },

  leqs: [
    {
      id: 't3-leq2',
      unit: 1,
      type: 'LEQ',
      prompt:
        'Develop an argument that evaluates the extent to which religion shaped political authority in Afro-Eurasia in the period 1200–1450.',
      guidance:
        'Strong essays use evidence from more than one religious tradition: Neo-Confucianism in Song China, Islamic legitimacy in the Delhi Sultanate and Mali, the power of the pope and the Church in Europe, and Buddhism in Southeast Asian states. Complexity can come from showing limits, such as Turkic military power behind Islamic rulers or conflicts between popes and kings.',
      rubric: [
        { description: 'Thesis that evaluates extent', keywords: [['extent', 'largely', 'significantly', 'limited', 'although', 'while', 'partially']] },
        { description: 'Evidence from East Asia (Confucianism, Buddhism)', keywords: [['confucian', 'song', 'buddhis', 'mandate of heaven', 'khmer', 'japan']] },
        { description: 'Evidence from the Islamic world', keywords: [['islam', 'caliph', 'sultan', 'mali', 'mansa musa', 'delhi', 'sharia']] },
        { description: 'Evidence from Europe', keywords: [['pope', 'church', 'catholic', 'christian', 'crusade', 'byzantin', 'orthodox']] },
        { description: 'Complexity: other sources of power or limits', keywords: [['however', 'military', 'army', 'trade', 'conflict', 'limit', 'also']] }
      ]
    },
    {
      id: 't3-leq3',
      unit: 4,
      type: 'LEQ',
      prompt:
        'Develop an argument that evaluates the extent to which European maritime empires changed trade in the Indian Ocean in the period 1450–1750.',
      guidance:
        'Strong essays weigh change (Portuguese forts and the cartaz system, the Dutch VOC\'s control of the spice islands, the British East India Company) against continuity (Asian and African merchants still carried most trade; the Mughals, Safavids, and Ming/Qing remained powerful; Europeans often had to fit into existing networks).',
      rubric: [
        { description: 'Thesis that evaluates extent', keywords: [['extent', 'largely', 'significantly', 'limited', 'although', 'while', 'partially']] },
        { description: 'Evidence of Portuguese impact', keywords: [['portug', 'goa', 'malacca', 'hormuz', 'cartaz', 'da gama']] },
        { description: 'Evidence of Dutch or British companies', keywords: [['dutch', 'voc', 'east india company', 'joint-stock', 'batavia', 'spice island']] },
        { description: 'Evidence of continuity (Asian merchants, empires)', keywords: [['continu', 'asian merchant', 'gujarat', 'mughal', 'existing', 'still', 'chinese']] },
        { description: 'Complexity: change versus continuity', keywords: [['however', 'although', 'both', 'limit', 'but']] }
      ]
    },
    {
      id: 't3-leq4',
      unit: 8,
      type: 'LEQ',
      prompt:
        'Develop an argument that evaluates the extent to which communist revolutions transformed societies in the period 1917–1980.',
      guidance:
        'Strong essays compare revolutions: Russia (collectivization, Five-Year Plans, the Gulag), China (land reform, the Great Leap Forward, the Cultural Revolution), and Cuba (literacy campaigns, nationalization). Complexity can come from continuity (authoritarian rule continued under new names, inequality reappeared) or from comparing successes such as literacy with costs such as famine and repression.',
      rubric: [
        { description: 'Thesis that evaluates extent', keywords: [['extent', 'largely', 'significantly', 'limited', 'although', 'while', 'partially']] },
        { description: 'Evidence from the Soviet Union', keywords: [['lenin', 'stalin', 'bolshevik', 'five-year', 'collectiv', 'gulag', 'soviet']] },
        { description: 'Evidence from China or Cuba', keywords: [['mao', 'great leap', 'cultural revolution', 'castro', 'cuba', 'land reform']] },
        { description: 'Explain social or economic transformation', keywords: [['industrializ', 'literacy', 'women', 'peasant', 'landlord', 'class', 'nationaliz']] },
        { description: 'Complexity: continuity or costs', keywords: [['continu', 'however', 'famine', 'repress', 'authoritarian', 'still', 'cost']] }
      ]
    }
  ]
};

export default test3;
