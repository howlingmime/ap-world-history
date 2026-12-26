// Practice Test 2. Primary sources are excerpted and adapted; "practice passages"
// are written for this app in the style of a secondary source.

const test2 = {
  id: 'test-2',
  title: 'Practice Test 2',
  description: 'DBQ: religion and the power of rulers, 1450–1750. Sources include Ibn Khaldun on the plague and Olympe de Gouges.',

  mcq: [
    // Unit 1
    {
      unit: 1,
      source: {
        title: 'Practice passage on Great Zimbabwe',
        attribution: 'Secondary source written for practice, in the style of a modern historian',
        text:
          'Between about 1200 and 1450, the Shona-speaking rulers of Great Zimbabwe built massive stone enclosures without mortar on a plateau in southern Africa. Their power rested on cattle herding and on control of gold mined in the region, which was carried to the coast and traded at Swahili ports such as Kilwa. Archaeologists have found Chinese porcelain, Persian pottery, and glass beads from India at the site. By the mid-1400s the city was largely abandoned, probably because of overgrazing and a shift in trade routes to the north.'
      },
      questions: [
        {
          question: 'The archaeological finds described in the passage are best used as evidence that Great Zimbabwe:',
          options: [
            'Was linked to Indian Ocean trade',
            'Was conquered by the Ming dynasty',
            'Had no contact with peoples outside southern Africa',
            'Was a colony of Persia'
          ],
          correct: 0,
          skill: 'claims',
          explanation: 'Chinese porcelain and Indian beads arrived through Swahili ports, showing Great Zimbabwe\'s links to Indian Ocean trade.'
        },
        {
          question: 'Great Zimbabwe\'s relationship with Kilwa is most similar to which other relationship of the period 1200–1450?',
          options: [
            'Mali\'s gold trade',
            'Spain\'s control of the silver mines at Potosí, worked by Indigenous laborers under the mita system',
            'The Inca use of mit\'a labor',
            'The Song dynasty\'s use of paper money'
          ],
          correct: 0,
          skill: 'comparison',
          explanation: 'In both cases an inland state supplied gold to long-distance traders who connected it to wider networks.'
        },
        {
          question: 'According to the passage, the decline of Great Zimbabwe was most likely caused by:',
          options: [
            'Portuguese conquest',
            'Environmental strain and changing trade routes',
            'The spread of Christianity',
            'A Mongol invasion'
          ],
          correct: 1,
          skill: 'causation',
          explanation: 'The passage points to overgrazing and trade shifting north, both before the Portuguese arrived.'
        }
      ]
    },
    {
      unit: 1,
      questions: [
        {
          question: 'Which of the following best describes the role of the civil service examination in Song China?',
          options: [
            'It tested Confucian learning for office',
            'It was used to select Buddhist monks for monasteries',
            'It was open only to members of the imperial family',
            'It tested military skill for cavalry officers'
          ],
          correct: 0,
          skill: 'context',
          explanation: 'The exams recruited scholar-officials based on mastery of Confucian classics, strengthening the bureaucracy.'
        },
        {
          question: 'In Western Europe c. 1200–1450, political power was most often decentralized because:',
          options: [
            'Nobles held land and armies',
            'The Abbasid Caliphate ruled most of Europe',
            'Merchant guilds in the growing towns had replaced kings and nobles as the main rulers of most regions',
            'The Catholic Church had no political influence'
          ],
          correct: 0,
          skill: 'context',
          explanation: 'Under feudalism, nobles controlled land, knights, and peasants, which limited the power of kings.'
        }
      ]
    },

    // Unit 2
    {
      unit: 2,
      source: {
        title: 'Ibn Khaldun, North African historian, the Muqaddimah, 1377 (adapted)',
        attribution: 'Introduction to his history of the world',
        text:
          'In the middle of the eighth [Islamic] century, civilization both in the East and the West was visited by a destructive plague which devastated nations and caused populations to vanish. It swallowed up many of the good things of civilization and wiped them out. Cities and buildings were laid waste, roads and way signs were obliterated, settlements and mansions became empty, dynasties and tribes grew weak. The entire inhabited world changed.'
      },
      questions: [
        {
          question: 'The plague Ibn Khaldun describes spread across Afro-Eurasia mainly because of:',
          options: [
            'Trade routes linked by the Mongols',
            'European voyages to the Americas',
            'The Crusades of the 1100s',
            'The expansion of the Inca road system'
          ],
          correct: 0,
          skill: 'causation',
          explanation: 'The Black Death moved along Silk Road caravan routes and sea lanes linked under Mongol rule.'
        },
        {
          question: 'Ibn Khaldun\'s observation that "dynasties and tribes grew weak" is best supported by which development?',
          options: [
            'The fall of the Yuan in 1368',
            'The rise of the Spanish Empire after plague weakened its Muslim rivals in North Africa and Iberia',
            'The founding of the Mughal Empire',
            'The growth of the Atlantic slave trade'
          ],
          correct: 0,
          skill: 'claims',
          explanation: 'Plague and its economic effects contributed to instability in the Mongol states; the Yuan fell to the Ming in 1368.'
        },
        {
          question: 'In Western Europe, a major long-term effect of the plague was:',
          options: [
            'Labor shortages that weakened serfdom',
            'A rapid increase in population',
            'The end of the Catholic Church',
            'The immediate start of the Industrial Revolution'
          ],
          correct: 0,
          skill: 'causation',
          explanation: 'With so many dead, workers could demand higher wages, and serfdom declined in much of Western Europe.'
        }
      ]
    },
    {
      unit: 2,
      questions: [
        {
          question: 'Mansa Musa\'s pilgrimage to Mecca in 1324 is significant because it:',
          options: [
            'Displayed Mali\'s wealth to the Islamic world',
            'Led to the conversion of the Mongols to Islam',
            'Began the Atlantic slave trade',
            'Ended trans-Saharan trade'
          ],
          correct: 0,
          skill: 'context',
          explanation: 'His lavish gold spending in Cairo made Mali famous, and he returned with scholars and architects who built up Timbuktu.'
        },
        {
          question: 'Which technology most directly allowed merchants to sail the Indian Ocean more efficiently in 1200–1450?',
          options: [
            'The steam engine',
            'The astrolabe, the magnetic compass, and knowledge of monsoon winds',
            'The telegraph',
            'The caravel armed with cannons, which Portuguese and Indian merchants used on all major routes'
          ],
          correct: 1,
          skill: 'causation',
          explanation: 'Navigational tools and knowledge of predictable monsoon winds made Indian Ocean voyages safer and more regular.'
        }
      ]
    },

    // Unit 3
    {
      unit: 3,
      source: {
        title: 'Practice passage on Manchu rule in Qing China',
        attribution: 'Secondary source written for practice, in the style of a modern historian',
        text:
          'When the Manchus seized Beijing in 1644, they were a small minority ruling a vast Han Chinese population. They ordered Han men to shave their foreheads and wear the Manchu queue as a sign of submission, and they kept Manchu banner armies separate from the Chinese. Yet they also kept the Ming bureaucracy and the civil service examinations, and emperors such as Kangxi studied the Confucian classics and sponsored huge scholarly projects. Many Chinese scholars who had refused to serve the new dynasty eventually accepted posts.'
      },
      questions: [
        {
          question: 'The passage best supports which claim about Qing rule?',
          options: [
            'The Qing blended Manchu identity with Confucian rule',
            'The Qing abolished the civil service examinations',
            'The Qing forced Han Chinese to adopt Tibetan Buddhism',
            'The Qing ruled only northern China'
          ],
          correct: 0,
          skill: 'claims',
          explanation: 'The Manchus kept themselves separate (queue, banners) while governing through Confucian institutions.'
        },
        {
          question: 'The Qing approach described in the passage is most similar to that of which earlier dynasty?',
          options: [
            'The Yuan dynasty',
            'The Song, which kept the civil service exams and was the last dynasty before the Mongol conquest of China',
            'The Abbasids, who ruled from Baghdad',
            'The Tokugawa, who ruled Japan'
          ],
          correct: 0,
          skill: 'comparison',
          explanation: 'The Mongol Yuan were also outsiders ruling China. They used some Chinese practices but kept a separate identity, though they relied less on Confucian scholars than the Qing.'
        },
        {
          question: 'Kangxi\'s sponsorship of Confucian scholarship was most likely intended to:',
          options: [
            'Win the loyalty of the Han Chinese elite and legitimize Manchu rule',
            'Prepare for war with Japan',
            'Convert the Manchus to Christianity',
            'Reduce the size of the bureaucracy'
          ],
          correct: 0,
          skill: 'causation',
          explanation: 'Patronizing Confucian learning presented the Qing as rightful rulers and drew Chinese scholars into government service.'
        }
      ]
    },
    {
      unit: 3,
      source: {
        title: 'Practice passage on Peter the Great',
        attribution: 'Secondary source written for practice, in the style of a modern historian',
        text:
          'Tsar Peter I traveled through Western Europe in 1697–98, studying shipyards in the Netherlands and England. On his return he ordered nobles to shave their beards and wear European dress, built a new capital at St. Petersburg on the Baltic, and created a navy and a modern army. He replaced the patriarch of the Orthodox Church with a council under state control and made noble rank depend on service to the state. These reforms strengthened the tsar, but they deepened the burdens on serfs, whose labor paid for them.'
      },
      questions: [
        {
          question: 'Peter\'s reforms are best understood as an effort to:',
          options: [
            'Strengthen Russia by borrowing Western methods',
            'Abolish serfdom',
            'Reduce the power of the tsar',
            'Make Russia a Protestant country'
          ],
          correct: 0,
          skill: 'claims',
          explanation: 'Peter adopted Western technology and methods to build military power and centralize authority.'
        },
        {
          question: 'Peter\'s policy toward the Orthodox Church is most similar to which other ruler\'s actions?',
          options: [
            'Henry VIII placing the English church under royal control',
            'Mansa Musa\'s pilgrimage to Mecca',
            'Akbar\'s House of Worship, where he invited scholars of many faiths to debate religion before him',
            'Zheng He\'s voyages'
          ],
          correct: 0,
          skill: 'comparison',
          explanation: 'Both rulers brought the national church under the control of the state.'
        },
        {
          question: 'The final sentence of the passage best illustrates which continuity in Russian history?',
          options: [
            'Reliance on coerced peasant labor',
            'Rejection of European influence',
            'Rule by elected assemblies',
            'Control of Indian Ocean trade'
          ],
          correct: 0,
          skill: 'ccot',
          explanation: 'Serfdom continued and even intensified; it was not abolished until 1861.'
        }
      ]
    },
    {
      unit: 3,
      questions: [
        {
          question: 'The Ottoman conquest of Constantinople in 1453 was made possible largely by:',
          options: [
            'Large cannons',
            'An alliance with the Safavid Empire',
            'Naval support from Portugal',
            'The Black Death killing the city\'s defenders'
          ],
          correct: 0,
          skill: 'causation',
          explanation: 'Mehmed II used massive cannons to batter the walls that had protected the city for centuries.'
        }
      ]
    },

    // Unit 4
    {
      unit: 4,
      source: {
        title: 'Practice passage on silver and the Ming economy',
        attribution: 'Secondary source written for practice, in the style of a modern historian',
        text:
          'In the 1570s the Ming government began requiring that most taxes be paid in silver, a reform known as the Single Whip. China\'s own mines could not meet the demand. Silver poured in from Japan and from Spanish America, much of it carried across the Pacific by the Manila galleons from Acapulco. In return, Chinese silk and porcelain flowed to Europe and the Americas. Some historians argue that when silver imports fell in the 1630s, the resulting economic crisis helped bring down the Ming.'
      },
      questions: [
        {
          question: 'The developments in the passage best illustrate:',
          options: [
            'A truly global trade network',
            'The decline of Chinese manufacturing as cheaper European silk and porcelain flooded Asian and American markets in the 1600s',
            'The end of the Columbian Exchange',
            'China\'s rejection of foreign trade'
          ],
          correct: 0,
          skill: 'claims',
          explanation: 'American silver crossing both the Atlantic and Pacific to reach China connected all inhabited continents in one trade system.'
        },
        {
          question: 'The Manila galleon trade was made possible by:',
          options: [
            'Spain ruling Mexico and the Philippines',
            'Portuguese control of Japan',
            'The Dutch East India Company\'s control of Acapulco',
            'Chinese colonies in South America'
          ],
          correct: 0,
          skill: 'context',
          explanation: 'Spain ruled both Mexico (New Spain) and the Philippines, linking Acapulco and Manila across the Pacific.'
        },
        {
          question: 'The historians\' argument in the final sentence is an example of reasoning about:',
          options: ['Comparison', 'Causation', 'Contextualization only', 'Periodization of the Neolithic'],
          correct: 1,
          skill: 'causation',
          explanation: 'It argues that a drop in silver imports caused an economic crisis that contributed to the Ming collapse.'
        }
      ]
    },
    {
      unit: 4,
      source: {
        title: 'Charter of the Dutch East India Company (VOC), granted by the States General of the Netherlands, 1602 (adapted)',
        attribution: 'Founding charter',
        text:
          'No one but this Company shall sail east of the Cape of Good Hope or through the Straits of Magellan for trade, for twenty-one years. The Company may make contracts and alliances with princes and rulers in those lands in the name of the States General, build fortresses, appoint governors, maintain soldiers, and take other necessary measures for the advancement of trade. Any inhabitant of these lands may buy shares in the Company.'
      },
      questions: [
        {
          question: 'The charter is best used as evidence that the VOC:',
          options: [
            'Acted like a state',
            'Was controlled by the Mughal emperor, who granted it the right to trade in Bengal in exchange for tribute',
            'Was a missionary organization',
            'Was banned from building forts'
          ],
          correct: 0,
          skill: 'claims',
          explanation: 'The VOC could make treaties, build forts, and keep soldiers, acting almost like a state in Asia.'
        },
        {
          question: 'The final sentence of the charter reflects which economic innovation?',
          options: [
            'The joint-stock company',
            'The encomienda system',
            'Barter trade along the Silk Roads',
            'Mercantilist bans on all foreign investment'
          ],
          correct: 0,
          skill: 'context',
          explanation: 'By selling shares, joint-stock companies raised large amounts of capital and spread the risks of long voyages.'
        },
        {
          question: 'The VOC\'s activities in the Indian Ocean most directly led to:',
          options: [
            'Dutch control of the spice trade in parts of Indonesia',
            'The fall of the Ming dynasty',
            'The end of Portuguese presence in Brazil',
            'Japanese conquest of Southeast Asia'
          ],
          correct: 0,
          skill: 'causation',
          explanation: 'The VOC used force to dominate the spice islands, based at Batavia (Jakarta).'
        }
      ]
    },
    {
      unit: 4,
      questions: [
        {
          question: 'Mercantilism was based on the idea that:',
          options: [
            'Exports and bullion build state power',
            'Governments should never regulate trade',
            'Colonies should become economically independent',
            'Workers should own the means of production'
          ],
          correct: 0,
          skill: 'context',
          explanation: 'Mercantilists believed wealth was limited, so states used colonies and trade rules to build up bullion.'
        },
        {
          question: 'Which of the following was an effect of the Columbian Exchange on Europe?',
          options: [
            'Population growth from new crops',
            'The introduction of horses and cattle to Europe from the Americas, which transformed European farming',
            'Massive population decline from smallpox',
            'The end of European agriculture'
          ],
          correct: 0,
          skill: 'causation',
          explanation: 'Potatoes and maize provided calories that supported population growth in Europe.'
        }
      ]
    },

    // Unit 5
    {
      unit: 5,
      source: {
        title: 'Olympe de Gouges, French playwright, Declaration of the Rights of Woman and of the Female Citizen, 1791 (adapted)',
        attribution: 'Pamphlet addressed to Queen Marie Antoinette',
        text:
          'Article 1. Woman is born free and lives equal to man in her rights.\nArticle 10. No one is to be disquieted for his very basic opinions; woman has the right to mount the scaffold; she must equally have the right to mount the rostrum.\nWoman, wake up; the tocsin of reason is being heard throughout the whole universe; discover your rights.'
      },
      questions: [
        {
          question: 'De Gouges\'s declaration was most directly a response to:',
          options: [
            'The exclusion of women from the rights proclaimed in the Declaration of the Rights of Man (1789)',
            'The Napoleonic Code',
            'The Congress of Vienna',
            'British factory conditions'
          ],
          correct: 0,
          skill: 'context',
          explanation: 'She modeled her text on the 1789 Declaration to point out that its "universal" rights left women out.'
        },
        {
          question: 'Article 10 argues that women should have the right to speak in politics because:',
          options: [
            'Women punished as equals deserve an equal voice',
            'Women were the majority of the National Assembly',
            'The king had granted women the vote',
            'Women did not pay taxes'
          ],
          correct: 0,
          skill: 'claims',
          explanation: 'If women can be executed (mount the scaffold) for their opinions, they should also be able to speak in public assemblies (the rostrum).'
        },
        {
          question: 'De Gouges\'s ideas are most similar to those of which other writer?',
          options: [
            'Mary Wollstonecraft, A Vindication of the Rights of Woman (1792)',
            'Thomas Hobbes, Leviathan (1651), which argued for an all-powerful ruler to prevent chaos',
            'Rudyard Kipling, "The White Man\'s Burden"',
            'Adam Smith, The Wealth of Nations'
          ],
          correct: 0,
          skill: 'comparison',
          explanation: 'Wollstonecraft also used Enlightenment reasoning to argue for women\'s education and equality.'
        }
      ]
    },
    {
      unit: 5,
      source: {
        title: 'Railway track in operation, selected countries (kilometers, approximate)',
        attribution: 'Adapted from historical economic statistics',
        text:
          'Britain: 1840: 2,400 · 1870: 21,500 · 1900: 30,000\nGermany: 1840: 500 · 1870: 18,900 · 1900: 51,700\nRussia: 1840: 30 · 1870: 10,700 · 1900: 53,200'
      },
      questions: [
        {
          question: 'The data best support which claim?',
          options: [
            'Industrialization spread beyond Britain',
            'Russia industrialized before Britain',
            'Railway building stopped after 1870',
            'Germany had no railways before 1900'
          ],
          correct: 0,
          skill: 'claims',
          explanation: 'Britain started first, but Germany and Russia expanded their networks quickly after 1870, overtaking Britain in total length.'
        },
        {
          question: 'Russia\'s rapid railway building after 1870 was most directly the result of:',
          options: [
            'State-sponsored industrialization, such as Sergei Witte\'s policies and the Trans-Siberian Railway',
            'The Bolshevik Revolution',
            'Russia\'s colonization by Britain',
            'Free-market policies that left railway building entirely to private investors with no government involvement or loans'
          ],
          correct: 0,
          skill: 'causation',
          explanation: 'The Russian state led industrialization, financing railways such as the Trans-Siberian with foreign loans.'
        },
        {
          question: 'Which of the following was a major effect of railways like those in the data?',
          options: [
            'Faster movement of raw materials, goods, and people, which expanded markets',
            'The decline of coal mining',
            'An end to urbanization',
            'The revival of the Silk Roads'
          ],
          correct: 0,
          skill: 'causation',
          explanation: 'Railways cut transport costs, linking mines, factories, ports, and cities into national markets.'
        }
      ]
    },
    {
      unit: 5,
      questions: [
        {
          question: 'Latin American independence movements in the early 1800s were led mainly by:',
          options: [
            'Creole elites',
            'Enslaved Africans who abolished slavery everywhere',
            'Spanish-born peninsulares loyal to the king',
            'Indigenous rulers seeking to restore the Inca Empire'
          ],
          correct: 0,
          skill: 'context',
          explanation: 'Creoles such as Simón Bolívar led independence movements, often preserving their own social position.'
        },
        {
          question: 'Which of the following best describes the Ottoman Tanzimat reforms (1839–1876)?',
          options: [
            'Modernizing reforms',
            'A return to rule by the Janissaries',
            'A ban on all contact with Europe',
            'The conquest of new territory in Central Asia to make up for the loss of Ottoman lands in the Balkans'
          ],
          correct: 0,
          skill: 'context',
          explanation: 'The Tanzimat reorganized the legal system, schools, and army and declared equality for subjects of all religions.'
        }
      ]
    },

    // Unit 6
    {
      unit: 6,
      source: {
        title: 'Practice passage on the Taiping Rebellion',
        attribution: 'Secondary source written for practice, in the style of a modern historian',
        text:
          'Hong Xiuquan, a failed examination candidate, came to believe he was the younger brother of Jesus Christ, sent to rid China of demons, among whom he counted the Manchu rulers. His Taiping ("Great Peace") movement promised shared land, banned opium and foot binding, and allowed women to serve in its armies. From 1850 to 1864 the Taiping controlled much of southern China. The Qing defeated them only with regional armies raised by Chinese gentry and some help from Western-led forces. Perhaps 20 million people died.'
      },
      questions: [
        {
          question: 'The Taiping Rebellion is best understood in the context of:',
          options: [
            'Qing weakness and rural hardship',
            'The Meiji Restoration in Japan',
            'The Columbian Exchange',
            'China\'s victory over Britain'
          ],
          correct: 0,
          skill: 'context',
          explanation: 'Defeat in the Opium War, economic hardship, and corruption weakened the Qing and fed rebellion.'
        },
        {
          question: 'The way the Qing defeated the Taiping most directly led to:',
          options: [
            'Stronger regional armies and officials',
            'The immediate end of the Qing dynasty',
            'China becoming a British colony after Western-led forces helped defeat the Taiping armies at Nanjing in 1864',
            'The adoption of Christianity as China\'s state religion'
          ],
          correct: 0,
          skill: 'causation',
          explanation: 'Relying on gentry-led regional armies shifted power away from Beijing, weakening central authority.'
        },
        {
          question: 'The Taiping Rebellion is most similar to which other movement of the period 1750–1900?',
          options: [
            'Other religiously inspired resistance movements, such as the Ghost Dance or the Mahdist movement in Sudan',
            'The Congress of Vienna',
            'The Glorious Revolution',
            'The formation of the Dutch East India Company'
          ],
          correct: 0,
          skill: 'comparison',
          explanation: 'Like the Mahdists and the Ghost Dance, the Taiping combined religious vision with resistance to existing rulers.'
        }
      ]
    },
    {
      unit: 6,
      source: {
        title: 'Cecil Rhodes, British businessman and colonial politician, "Confession of Faith," 1877 (adapted)',
        attribution: 'Private statement written while a student at Oxford',
        text:
          'I contend that we are the finest race in the world and that the more of the world we inhabit the better it is for the human race. Just fancy those parts that are at present inhabited by the most despicable specimens of human beings; what an alteration there would be if they were brought under Anglo-Saxon influence. Africa is still lying ready for us; it is our duty to take it.'
      },
      questions: [
        {
          question: 'Rhodes\'s ideas most directly reflect which belief used to justify imperialism?',
          options: [
            'Social Darwinism and claims of racial superiority',
            'Confucian filial piety',
            'Marxist class struggle',
            'Enlightenment ideas of universal equality'
          ],
          correct: 0,
          skill: 'claims',
          explanation: 'Rhodes claimed the "Anglo-Saxon race" was superior and had a right and duty to rule others.'
        },
        {
          question: 'Rhodes later put his ideas into practice by:',
          options: [
            'Colonizing what became Rhodesia',
            'Leading the Sepoy Rebellion',
            'Founding the Indian National Congress',
            'Negotiating the Treaty of Nanjing'
          ],
          correct: 0,
          skill: 'causation',
          explanation: 'Rhodes\'s chartered company seized land in southern Africa, and the colony was named after him.'
        },
        {
          question: 'Which of the following best explains why historians should consider that this was a private statement?',
          options: [
            'It likely reveals his real motives',
            'Private statements are always false',
            'It shows the official policy of the British government, since Rhodes later became prime minister of the Cape Colony',
            'It proves that all Britons agreed with Rhodes'
          ],
          correct: 0,
          skill: 'sourcing',
          explanation: 'Because it was not written to persuade the public, it is useful evidence of Rhodes\'s own beliefs.'
        }
      ]
    },
    {
      unit: 6,
      questions: [
        {
          question: 'In the late 1800s, Latin American economies were most often characterized by:',
          options: [
            'Exporting raw materials and cash crops',
            'Rapid industrialization that surpassed Britain',
            'Complete isolation from world markets',
            'Collective farms run by the state'
          ],
          correct: 0,
          skill: 'context',
          explanation: 'Economic imperialism tied Latin America to exporting goods such as beef, guano, coffee, and copper, with British and U.S. investment.'
        }
      ]
    },

    // Unit 7
    {
      unit: 7,
      source: {
        title: 'Practice passage on the Great Depression',
        attribution: 'Secondary source written for practice, in the style of a modern historian',
        text:
          'The crash of the New York stock market in 1929 quickly became a world crisis. American banks called in loans to Europe, and countries raised tariffs to protect their own industries, which caused world trade to fall by more than half. Prices for exports such as coffee, rubber, and wheat collapsed, ruining farmers from Brazil to the Dutch East Indies. Governments responded in very different ways: the United States expanded public works through the New Deal, while in Germany and Japan, the crisis strengthened movements that promised national revival through dictatorship and expansion.'
      },
      questions: [
        {
          question: 'The passage best supports which claim about the Great Depression?',
          options: [
            'Economic ties spread the crisis worldwide',
            'The Depression affected only industrial countries',
            'Tariffs ended the Depression quickly',
            'The Depression began in Brazil'
          ],
          correct: 0,
          skill: 'claims',
          explanation: 'Loans, trade, and commodity prices carried the crisis worldwide, hitting exporters of raw materials especially hard.'
        },
        {
          question: 'The responses described in the passage show that the Depression led to:',
          options: [
            'Greater government involvement in the economy',
            'The end of all governments\' role in economic affairs',
            'The immediate return of the gold standard everywhere',
            'The collapse of the Soviet Union'
          ],
          correct: 0,
          skill: 'causation',
          explanation: 'Both democratic and authoritarian governments took bigger roles in managing their economies.'
        },
        {
          question: 'The Depression contributed most directly to which later development?',
          options: [
            'The rise of the Nazi Party in Germany and Japanese expansion in Manchuria',
            'The Meiji Restoration',
            'The Scramble for Africa',
            'The Haitian Revolution'
          ],
          correct: 0,
          skill: 'causation',
          explanation: 'Mass unemployment boosted Nazi support, and Japan invaded Manchuria in 1931 partly to secure resources.'
        }
      ]
    },
    {
      unit: 7,
      questions: [
        {
          question: 'Which of the following was a major cause of the Mexican Revolution (1910–1920)?',
          options: [
            'Land concentration under Porfirio Díaz',
            'A Spanish attempt to reconquer Mexico',
            'Mexico\'s defeat in World War I',
            'The spread of communism from China'
          ],
          correct: 0,
          skill: 'causation',
          explanation: 'Peasants, led by figures such as Emiliano Zapata, demanded land reform after decades of land concentration under Díaz.'
        },
        {
          question: 'The Holocaust and the Armenian Genocide are both examples of:',
          options: [
            'Wartime genocide by states',
            'Anti-colonial uprisings in which colonized peoples killed European settlers and officials during the world wars',
            'Famines caused by drought',
            'Economic policies of the Great Depression'
          ],
          correct: 0,
          skill: 'comparison',
          explanation: 'The Ottoman government during WWI and Nazi Germany during WWII carried out systematic killing of targeted groups.'
        }
      ]
    },

    // Unit 8
    {
      unit: 8,
      source: {
        title: 'Practice passage on the Iranian Revolution',
        attribution: 'Secondary source written for practice, in the style of a modern historian',
        text:
          'Shah Mohammad Reza Pahlavi, restored to power with American and British help in 1953, pushed a program of rapid Westernization. Oil wealth built highways and universities, but it also fed inflation and corruption, and the shah\'s secret police jailed critics. By 1978 a broad coalition of students, workers, merchants, and Shi\'a clergy filled the streets. When the shah fled in 1979, the exiled cleric Ayatollah Ruhollah Khomeini returned to lead a new Islamic Republic that rejected both American and Soviet influence.'
      },
      questions: [
        {
          question: 'The Iranian Revolution is best understood as part of which broader trend after 1945?',
          options: [
            'Religious challenges to secular rule',
            'The spread of European colonial empires',
            'The revival of the Mongol Empire',
            'Communist revolutions led by peasants'
          ],
          correct: 0,
          skill: 'context',
          explanation: 'Like other religious revival movements, it rejected secular, Westernizing rule and Cold War superpower influence.'
        },
        {
          question: 'The 1953 event mentioned in the passage is best understood in the context of:',
          options: [
            'Cold War competition and Western interest in Middle Eastern oil',
            'The Scramble for Africa',
            'World War I',
            'The founding of the Non-Aligned Movement at Bandung by leaders who rejected both superpowers'
          ],
          correct: 0,
          skill: 'context',
          explanation: 'The U.S. and Britain backed a coup against Prime Minister Mossadegh, who had nationalized Iran\'s oil industry.'
        },
        {
          question: 'Khomeini\'s rejection of both American and Soviet influence is most similar to the goals of:',
          options: [
            'The Non-Aligned Movement',
            'NATO',
            'The Warsaw Pact',
            'The Marshall Plan'
          ],
          correct: 0,
          skill: 'comparison',
          explanation: 'Non-aligned states also refused to side with either superpower, though for different reasons.'
        }
      ]
    },
    {
      unit: 8,
      questions: [
        {
          question: 'Mao Zedong\'s Great Leap Forward (1958–1962) resulted in:',
          options: [
            'A devastating famine',
            'China becoming the world\'s largest industrial economy and steel producer within five years',
            'The end of communist rule in China',
            'China\'s entry into NATO'
          ],
          correct: 0,
          skill: 'causation',
          explanation: 'Unrealistic production targets and collectivization disrupted farming and caused one of history\'s deadliest famines.'
        },
        {
          question: 'Which of the following was a major reason for the collapse of the Soviet Union in 1991?',
          options: [
            'Economic stagnation and nationalism',
            'A U.S. invasion of Moscow',
            'The success of Soviet central planning',
            'The Cuban Missile Crisis'
          ],
          correct: 0,
          skill: 'causation',
          explanation: 'A weak economy, military spending, Gorbachev\'s reforms, and nationalism in the republics combined to break up the USSR.'
        }
      ]
    },

    // Unit 9
    {
      unit: 9,
      source: {
        title: 'World Health Assembly resolution declaring the eradication of smallpox, May 1980 (adapted)',
        attribution: 'World Health Organization, Geneva',
        text:
          'Having considered the development and results of the global program on smallpox eradication, initiated by WHO in 1958 and intensified since 1967, the Assembly declares solemnly that the world and all its peoples have won freedom from smallpox, which was a most devastating disease sweeping in epidemic form through many countries since earliest times, leaving death, blindness, and disfigurement in its wake.'
      },
      questions: [
        {
          question: 'The achievement described in the resolution was made possible mainly by:',
          options: [
            'Global vaccination campaigns',
            'The discovery of antibiotics',
            'The end of the Cold War',
            'Closing all international borders'
          ],
          correct: 0,
          skill: 'causation',
          explanation: 'WHO coordinated vaccination and the targeted containment of outbreaks across many countries, even during the Cold War.'
        },
        {
          question: 'The resolution is best used as evidence of which development after 1900?',
          options: [
            'Gains in global health',
            'The spread of diseases through the Columbian Exchange',
            'The decline of international organizations, as countries stopped cooperating on health after the Second World War',
            'Rising death rates around the world'
          ],
          correct: 0,
          skill: 'claims',
          explanation: 'Vaccines and global institutions such as WHO helped raise life expectancy worldwide.'
        },
        {
          question: 'The smallpox eradication campaign contrasts most sharply with the role of smallpox in which earlier period?',
          options: [
            'The 1500s, when smallpox devastated Indigenous populations in the Americas',
            'The 1990s, when smallpox spread through Europe',
            'World War II, when smallpox ended the war',
            'The Industrial Revolution, when smallpox was unknown'
          ],
          correct: 0,
          skill: 'ccot',
          explanation: 'Smallpox had killed millions of Indigenous Americans after 1492; by 1980 it had been eliminated entirely.'
        }
      ]
    },
    {
      unit: 9,
      questions: [
        {
          question: 'Which of the following best describes the purpose of the World Trade Organization (founded 1995)?',
          options: [
            'To lower trade barriers',
            'To end all international trade',
            'To provide military defense for Western Europe',
            'To coordinate global vaccination campaigns'
          ],
          correct: 0,
          skill: 'context',
          explanation: 'The WTO promotes free trade and settles disputes, a major institution of economic globalization.'
        },
        {
          question: 'Feminist movements in the later 1900s most often worked to achieve:',
          options: [
            'Equal legal rights, access to education and employment, and reproductive rights for women',
            'The restoration of monarchies',
            'Limits on women\'s education and employment so that women could focus on raising families',
            'The end of international organizations'
          ],
          correct: 0,
          skill: 'context',
          explanation: 'Women\'s movements worldwide pushed for legal equality, education, workplace rights, and control over reproduction.'
        }
      ]
    }
  ],

  saqs: [
    {
      id: 't2-saq1',
      unit: 2,
      type: 'SAQ',
      stimulus: {
        title: 'Practice passage on Mongol rule in China',
        attribution: 'Secondary source written for practice, in the style of a modern historian',
        text:
          'Kublai Khan declared the Yuan dynasty in 1271 and completed the conquest of the Song in 1279. The Mongols ranked the population in four classes, with Mongols at the top and southern Chinese at the bottom, and they suspended the civil service examinations for decades, preferring Central Asian Muslims and other foreigners as officials. Yet Kublai also built a Chinese-style capital at Dadu (Beijing), extended the Grand Canal, and promoted trade. Merchants, whom Confucian scholars had looked down upon, found new opportunities under Mongol rule.'
      },
      prompt:
        '(a) Identify ONE way the Mongols, according to the passage, maintained their separate identity while ruling China. (b) Explain ONE way Mongol rule in China changed Chinese society or government. (c) Explain ONE way Mongol rule in another region differed from Mongol rule in China in the period 1200–1450.',
      guidance:
        'Strong answers name the four-class system or the suspension of the exams, explain a change such as the rising status of merchants or reliance on foreign officials, and compare with a specific khanate: the Ilkhanate converting to Islam and adopting Persian administration, or the Golden Horde ruling Russia indirectly through tribute collected by Russian princes.',
      rubric: [
        { description: 'Identify a method of separation (class ranking, foreign officials, exams suspended)', keywords: [['class', 'rank', 'exam', 'foreign', 'muslim', 'central asian', 'separate']] },
        { description: 'Explain a change in China (merchants, trade, government)', keywords: [['merchant', 'trade', 'grand canal', 'beijing', 'dadu', 'official', 'bureaucra']] },
        { description: 'Name another Mongol khanate or region', keywords: [['ilkhan', 'golden horde', 'russia', 'persia', 'chagatai', 'baghdad']] },
        { description: 'Explain the difference (Islam, tribute, indirect rule)', keywords: [['islam', 'convert', 'tribute', 'indirect', 'prince', 'persian', 'tax']] }
      ]
    },
    {
      id: 't2-saq2',
      unit: 7,
      type: 'SAQ',
      stimulus: {
        title: 'Emiliano Zapata and supporters, Plan of Ayala, Mexico, 1911 (adapted)',
        attribution: 'Program of the revolutionary army of southern Mexico',
        text:
          'The lands, woods, and waters which the landlords, científicos, or bosses have usurped through tyranny and venal justice shall be returned at once to the villages and citizens who hold titles to them. Because the immense majority of Mexican villages and citizens own nothing but the land they walk on, suffering the horrors of poverty without being able to improve their situation, one third of the great estates shall be expropriated, with compensation, so that villages may obtain lands for farming.'
      },
      prompt:
        '(a) Identify ONE demand made in the Plan of Ayala. (b) Explain ONE cause of the conditions that the Plan of Ayala protests. (c) Explain ONE way the Mexican Revolution was similar to OR different from another revolution in the period 1900–1950.',
      guidance:
        'Strong answers name land redistribution, connect the problem to land concentration and foreign investment under Porfirio Díaz, and compare with a specific revolution: the Russian Revolution (also driven by peasant land hunger, but led by Marxists) or the Chinese Revolution of 1911 or 1949.',
      rubric: [
        { description: 'Identify a demand (return of land, expropriation of estates)', keywords: [['land', 'estate', 'hacienda', 'return', 'expropriat', 'redistribut']] },
        { description: 'Explain a cause (Díaz, landlords, foreign investment)', keywords: [['diaz', 'díaz', 'porfiri', 'landlord', 'hacendado', 'foreign', 'investor', 'elite']] },
        { description: 'Name another revolution', keywords: [['russia', 'bolshevik', 'china', 'chinese', 'mao', 'sun yat-sen', 'lenin', 'cuba']] },
        { description: 'Explain a similarity or difference', keywords: [['similar', 'both', 'differ', 'unlike', 'whereas', 'also', 'communis', 'peasant']] }
      ]
    },
    {
      id: 't2-saq3',
      unit: 4,
      type: 'SAQ',
      prompt:
        '(a) Identify ONE labor system used in the Americas in the period 1450–1750. (b) Explain ONE reason why European colonizers increasingly relied on enslaved African labor in the period 1450–1750. (c) Explain ONE way a labor system in the Americas was adapted from an earlier Indigenous or European practice.',
      guidance:
        'Strong answers name a system (encomienda, hacienda, Spanish mita, chattel slavery, indentured servitude), explain the shift to African slavery (Indigenous population collapse from disease, the labor demands of sugar plantations), and show adaptation: the Spanish mita came from the Inca mit\'a, and the encomienda grew out of Spanish Reconquista practices.',
      rubric: [
        { description: 'Name a labor system', keywords: [['encomienda', 'hacienda', 'mita', 'mit\'a', 'slavery', 'enslaved', 'indentur']] },
        { description: 'Explain reliance on African slavery (disease, plantations)', keywords: [['disease', 'smallpox', 'died', 'population', 'sugar', 'plantation', 'cash crop']] },
        { description: 'Explain an adaptation from earlier practice', keywords: [['inca', 'reconquista', 'adapt', 'earlier', 'borrow', 'based on', 'already']] }
      ]
    },
    {
      id: 't2-saq4',
      unit: 6,
      type: 'SAQ',
      prompt:
        '(a) Identify ONE way industrialized states used economic power to expand their influence in the period 1800–1914. (b) Explain ONE way a state in Asia or Latin America responded to economic imperialism in the period 1800–1914. (c) Explain ONE effect of economic imperialism on a society in Asia, Africa, or Latin America in the period 1800–1914.',
      guidance:
        'Strong answers give specifics: British opium trade and the Opium Wars, spheres of influence in China, foreign investment in Latin American railways and mines, the Suez Canal. Responses might include China\'s Self-Strengthening Movement or the Boxer Rebellion, or Latin American export economies. Effects: dependence on exporting cash crops, debt, or the loss of local industries.',
      rubric: [
        { description: 'Identify a form of economic imperialism', keywords: [['opium', 'sphere', 'invest', 'railway', 'loan', 'unequal treat', 'suez', 'banana', 'concession']] },
        { description: 'Name a response by an Asian or Latin American state', keywords: [['self-strengthening', 'boxer', 'meiji', 'tariff', 'nationaliz', 'resist', 'reform']] },
        { description: 'Explain an effect (dependence, debt, cash crops)', keywords: [['depend', 'debt', 'cash crop', 'export', 'raw material', 'monocult', 'decline']] }
      ]
    }
  ],

  dbq: {
    id: 't2-dbq',
    unit: 3,
    title: 'Religion and Royal Power',
    prompt:
      'Evaluate the extent to which rulers used religion to legitimize and consolidate their power in the period 1450–1750.',
    contextHint:
      'Possible context: gunpowder weapons allowed rulers to build larger empires; the Protestant Reformation (1517) split Western Christianity; and the Sunni-Shi\'a divide shaped rivalry between the Ottoman and Safavid empires.',
    outsideEvidence: [
      'Shah Ismail I making Twelver Shi\'ism the Safavid state religion',
      'Akbar\'s policy of religious tolerance and abolition of the jizya',
      'Louis XIV\'s Palace of Versailles and revocation of the Edict of Nantes (1685)',
      'Henry VIII and the Church of England',
      'The Ottoman millet system allowing religious communities self-rule'
    ],
    documents: [
      {
        source: 'Ottoman Sultan Selim I, letter to Shah Ismail I of Safavid Persia, 1514 (adapted)',
        text:
          'You have subjected the upright community of Muhammad to your devious will, undermined the firm foundation of the faith, and cursed the rightly guided caliphs. The religious scholars have given their judgment that you and your followers are unbelievers, and that it is the duty of every Muslim to rise against you. I am the ruler chosen by God to defend the true faith.',
        sourcing: 'Purpose: written just before the battle of Chaldiran to justify war against a Shi\'a rival in religious terms.'
      },
      {
        source: 'Saqi Mustad Khan, Mughal court historian, describing the policies of Emperor Aurangzeb in 1679, written c. 1710 (adapted)',
        text:
          'As all the aims of the religious Emperor were directed to spreading the law of Islam and overthrowing the practices of the unbelievers, he issued orders that the jizya should be collected from the non-Muslims, in accordance with the holy law. Many Hindus gathered to protest, but the Emperor would not hear them.',
        sourcing: 'Point of view: a historian who admired Aurangzeb\'s piety; the reversal of Akbar\'s tolerance alienated many Hindu subjects.'
      },
      {
        source: 'Jacques-Bénigne Bossuet, French bishop and tutor to the son of Louis XIV, Politics Drawn from Holy Scripture, c. 1700 (adapted)',
        text:
          'God establishes kings as his ministers and reigns through them over the peoples. The royal throne is not the throne of a man but the throne of God himself. The person of the king is sacred, and to attack him in any way is sacrilege. The king need render account of his acts to no one.',
        sourcing: 'Purpose: a churchman close to the royal court, writing to teach the future king and justify absolute monarchy.'
      },
      {
        source: 'The Requerimiento, a statement Spanish conquistadors were required to read to Indigenous peoples, 1513 (adapted)',
        text:
          'God our Lord gave charge of all people to Saint Peter and his successors, the popes. One of these popes has given these islands and mainland to the King and Queen of Spain. Therefore we ask that you acknowledge the Church and the King. If you do not, with the help of God we shall enter your country by force and make war against you, and take your wives and children and make slaves of them.',
        sourcing: 'Audience: often read in Spanish to people who could not understand it, showing that religion was used as a legal justification for conquest.'
      },
      {
        source: 'Kangxi Emperor of Qing China, the Sacred Edict, 1670 (adapted)',
        text:
          'Esteem most highly filial piety and brotherly submission, in order to give due prominence to social relations. Give weight to agriculture and silk culture, in order to ensure enough clothing and food. Exalt the schools, in order to make correct the practice of scholars. Wipe out strange doctrines, in order to exalt the correct doctrine.',
        sourcing: 'Purpose: maxims read aloud in every village to promote Confucian order and loyalty to a Manchu dynasty ruling Han Chinese.'
      },
      {
        source: 'Peace of Augsburg, agreement between the Holy Roman Emperor and the Lutheran princes, 1555 (adapted)',
        text:
          'No Estate shall try to persuade the subjects of other Estates to abandon their religion, nor protect them against their own rulers. Each prince shall determine whether his territory follows the Catholic faith or the Augsburg Confession [Lutheranism]. Those who do not wish to follow their ruler\'s religion shall be permitted to leave with their families and property.',
        sourcing: 'Historical situation: a compromise after decades of religious war, giving each prince control over the religion of his subjects.'
      },
      {
        source: 'Inscription over the main door of the Süleymaniye Mosque, Istanbul, completed 1557 (adapted)',
        text:
          'This mosque was built by the Sultan of Sultans, the Proof of the Caliphate, the Shadow of God over all peoples, the Ruler of the lands of the Arabs and the Persians, the executor of the holy law, Sultan Süleyman Khan.',
        sourcing: 'Purpose: monumental architecture and public inscriptions presented the sultan as caliph and defender of Islamic law to everyone who entered.'
      }
    ]
  },

  leqs: [
    {
      id: 't2-leq2',
      unit: 2,
      type: 'LEQ',
      prompt:
        'Develop an argument that evaluates the extent to which the Mongol conquests changed political structures in Eurasia in the period 1200–1450.',
      guidance:
        'Strong essays compare several regions: the Yuan dynasty in China (foreign rule, later replaced by the Ming), the Ilkhanate in Persia (destruction of the Abbasid caliphate in 1258, later conversion to Islam), and the Golden Horde (indirect rule over Russia that strengthened Moscow). Complexity can come from continuity, such as Mongols adopting local bureaucracies.',
      rubric: [
        { description: 'Thesis that evaluates extent', keywords: [['extent', 'largely', 'significantly', 'limited', 'although', 'while', 'partially']] },
        { description: 'Evidence from China (Yuan, Ming)', keywords: [['yuan', 'kublai', 'ming', 'china']] },
        { description: 'Evidence from the Middle East or Russia', keywords: [['ilkhan', 'baghdad', 'abbasid', 'golden horde', 'russia', 'moscow', 'persia']] },
        { description: 'Explain political change (new dynasties, destruction, centralization)', keywords: [['dynasty', 'destroy', 'collapse', 'tribute', 'central', 'rule']] },
        { description: 'Complexity: continuity or adaptation', keywords: [['continu', 'adopt', 'adapt', 'kept', 'local', 'however']] }
      ]
    },
    {
      id: 't2-leq3',
      unit: 5,
      type: 'LEQ',
      prompt:
        'Develop an argument that evaluates the extent to which industrialization changed social structures in industrializing societies in the period 1750–1900.',
      guidance:
        'Strong essays use specifics: the rise of a middle class and an industrial working class, urbanization, changes in women\'s and children\'s work, labor unions and socialist movements. Complexity can come from continuity (aristocracies kept power in Russia and Japan, gender roles adapted rather than disappeared) or comparison between Britain and Japan or Russia.',
      rubric: [
        { description: 'Thesis that evaluates extent', keywords: [['extent', 'largely', 'significantly', 'limited', 'although', 'while', 'partially']] },
        { description: 'Explain new classes (middle class, working class)', keywords: [['middle class', 'working class', 'bourgeois', 'proletariat', 'factory worker']] },
        { description: 'Use evidence of urbanization or working conditions', keywords: [['urban', 'city', 'cities', 'manchester', 'tenement', 'child labor', 'factory']] },
        { description: 'Explain responses (unions, reforms, socialism)', keywords: [['union', 'reform', 'socialis', 'marx', 'strike', 'factory act']] },
        { description: 'Complexity: continuity or comparison', keywords: [['continu', 'however', 'japan', 'russia', 'aristocra', 'gender', 'women']] }
      ]
    },
    {
      id: 't2-leq4',
      unit: 9,
      type: 'LEQ',
      prompt:
        'Develop an argument that evaluates the extent to which movements for equality changed societies in the period 1945–2001.',
      guidance:
        'Strong essays use evidence from more than one movement: the U.S. civil rights movement, the anti-apartheid movement in South Africa, feminist movements, and decolonization. Complexity can come from showing limits (persistent inequality, backlash) or the role of global institutions such as the UN\'s Universal Declaration of Human Rights.',
      rubric: [
        { description: 'Thesis that evaluates extent', keywords: [['extent', 'largely', 'significantly', 'limited', 'although', 'while', 'partially']] },
        { description: 'Evidence about civil rights or anti-apartheid movements', keywords: [['civil rights', 'martin luther king', 'apartheid', 'mandela', 'segregation']] },
        { description: 'Evidence about women\'s rights', keywords: [['feminis', 'women', 'suffrage', 'gender', 'equal pay']] },
        { description: 'Explain legal or social change', keywords: [['law', 'act', 'vote', 'voting', 'right', 'ended', 'abolish']] },
        { description: 'Complexity: limits, backlash, or global connections', keywords: [['however', 'limit', 'still', 'backlash', 'universal declaration', 'udhr', 'global']] }
      ]
    }
  ]
};

export default test2;
