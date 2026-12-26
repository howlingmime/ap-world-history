// Practice Test 6. Primary sources are excerpted and adapted; "practice passages"
// are written for this app in the style of a secondary source.

const test6 = {
  id: 'test-6',
  title: 'Practice Test 6',
  description: 'DBQ: the motives for European imperialism, 1850–1914. Sources include the Balfour Declaration and the Chinese Exclusion Act.',

  mcq: [
    // Unit 1
    {
      unit: 1,
      source: {
        title: 'Practice passage on Christian Ethiopia',
        attribution: 'Secondary source written for practice, in the style of a modern historian',
        text:
          'In the highlands of northeast Africa, the kingdom of Ethiopia had been Christian since the 300s. Around 1200, King Lalibela ordered a series of churches carved downward into solid rock, meant to serve as a "New Jerusalem" for pilgrims who could no longer safely travel to the Holy Land. After 1270, the Solomonic dynasty claimed descent from King Solomon and the Queen of Sheba. Ethiopia traded with Muslim merchants on the Red Sea coast but fought repeated wars with the Muslim sultanates on its borders.'
      },
      questions: [
        {
          question: 'The Solomonic dynasty\'s claim of descent from King Solomon was most likely intended to:',
          options: [
            'Strengthen its alliance with Mali',
            'Legitimize its rule through religion',
            'Prepare the kingdom for conversion to Islam',
            'Win the support of Portuguese merchants who had settled on the Red Sea coast'
          ],
          correct: 1,
          skill: 'claims',
          explanation: 'Linking the dynasty to biblical kings tied royal authority to Christian sacred history.'
        },
        {
          question: 'The churches of Lalibela are most similar in purpose to which other development of the period 1200–1450?',
          options: [
            'The Great Wall of China, built to defend against northern nomads',
            'Mali\'s salt mines',
            'Monumental religious architecture, such as Angkor Wat, that displayed rulers\' piety and power',
            'The Mongol yam relay system'
          ],
          correct: 2,
          skill: 'comparison',
          explanation: 'Rulers across Afro-Eurasia built grand religious monuments to display devotion and legitimize their rule.'
        },
        {
          question: 'Ethiopia\'s relationship with its Muslim neighbors, as described in the passage, best illustrates:',
          options: [
            'Complete isolation from the Islamic world',
            'Ethiopia\'s conversion to Islam after 1270',
            'An alliance against the Mongols',
            'Commercial contact alongside religious and political rivalry'
          ],
          correct: 3,
          skill: 'context',
          explanation: 'Ethiopia traded with Muslim merchants while fighting the sultanates on its borders.'
        }
      ]
    },
    {
      unit: 1,
      questions: [
        {
          question: 'Which of the following was a major achievement of scholars in the Islamic world before 1450?',
          options: [
            'The invention of the steam engine',
            'Translation of the Bible into German',
            'Advances in mathematics, astronomy, and medicine that built on Greek, Persian, and Indian learning',
            'The rejection of all Greek philosophy'
          ],
          correct: 2,
          skill: 'context',
          explanation: 'Scholars in places such as Baghdad and Córdoba preserved and expanded Greek, Persian, and Indian knowledge.'
        },
        {
          question: 'The Mexica capital of Tenochtitlan fed its large population mainly by using:',
          options: [
            'Chinampas',
            'Imported wheat from Europe',
            'Terraced potato fields in the Andes worked by mit\'a laborers',
            'Fishing fleets that sailed to the Caribbean'
          ],
          correct: 0,
          skill: 'context',
          explanation: 'Chinampas, raised fields built in the shallow lake, produced several harvests a year.'
        }
      ]
    },

    // Unit 2
    {
      unit: 2,
      source: {
        title: 'Practice passage on Kilwa and the Swahili coast',
        attribution: 'Secondary source written for practice, in the style of a modern historian',
        text:
          'By the 1300s, Kilwa, on an island off present-day Tanzania, controlled much of the gold trade coming from the interior of southern Africa. Its sultans minted their own copper coins and built a great mosque and a palace of coral stone. The people of the Swahili coast spoke a Bantu language rich in Arabic words, and most townspeople were Muslim. Ibn Battuta, who visited in 1331, called Kilwa one of the most beautiful cities in the world.'
      },
      questions: [
        {
          question: 'Kilwa\'s wealth was based primarily on:',
          options: [
            'Its role in Indian Ocean trade',
            'Silver mining on the island',
            'Plantations of sugar worked by enslaved laborers and sold to European merchants',
            'Its control of caravan routes across the Sahara'
          ],
          correct: 0,
          skill: 'causation',
          explanation: 'Kilwa grew rich by taxing and trading gold and other goods from the interior with Indian Ocean merchants.'
        },
        {
          question: 'The Swahili language described in the passage is best used as evidence of:',
          options: [
            'Mongol influence in Africa',
            'Cultural blending between African and Arab peoples through trade',
            'The spread of Christianity along the East African coast',
            'Portuguese colonization'
          ],
          correct: 1,
          skill: 'claims',
          explanation: 'A Bantu language with many Arabic words reflects centuries of contact between Africans and Arab merchants.'
        },
        {
          question: 'Kilwa\'s position in the gold trade is most similar to that of which other city?',
          options: [
            'Tenochtitlan, which collected tribute from conquered city-states',
            'Cuzco',
            'Beijing, the political capital of the Yuan dynasty',
            'Timbuktu, which connected West African gold to trans-Saharan merchants'
          ],
          correct: 3,
          skill: 'comparison',
          explanation: 'Both cities linked African gold-producing regions to long-distance Muslim trade networks.'
        }
      ]
    },
    {
      unit: 2,
      questions: [
        {
          question: 'The Mongol conquests contributed to the transfer of which technology from China to the West?',
          options: [
            'The telegraph',
            'The cotton gin',
            'Gunpowder',
            'The steam-powered printing press, which later spread to Europe and the Ottoman Empire'
          ],
          correct: 2,
          skill: 'causation',
          explanation: 'Knowledge of gunpowder spread west across Mongol Eurasia in the 1200s and 1300s.'
        },
        {
          question: 'Which of the following best explains why the Grand Canal and the Silk Roads both declined in importance at times?',
          options: [
            'Political instability',
            'The invention of the airplane',
            'European colonization of China in the 1300s, which moved trade to ports controlled by Portugal',
            'The end of all demand for Chinese goods'
          ],
          correct: 0,
          skill: 'ccot',
          explanation: 'Trade routes flourished when strong states protected them and declined when states fragmented or turned inward.'
        }
      ]
    },

    // Unit 3
    {
      unit: 3,
      source: {
        title: 'Practice passage on Ottoman law under Süleyman',
        attribution: 'Secondary source written for practice, in the style of a modern historian',
        text:
          'Süleyman I (r. 1520–1566) is remembered in Europe as "the Magnificent" but in Turkish as Kanuni, "the Lawgiver." He issued kanun, secular laws on taxes, land, and criminal penalties, which supplemented the Islamic sharia rather than replacing it. His chief religious scholar, Ebussuud Efendi, worked to show that the sultan\'s laws agreed with Islamic principles. The empire\'s courts, run by trained judges, were open to Muslims and non-Muslims alike, and Christians and Jews sometimes chose them over their own community courts.'
      },
      questions: [
        {
          question: 'The relationship between kanun and sharia described in the passage best supports which claim?',
          options: [
            'Ottoman rulers abolished Islamic law',
            'Sultans paired kanun with sharia',
            'The sultan had no role in making laws',
            'Ottoman law applied only to Christians, while Muslims followed only the decisions of local tribal leaders'
          ],
          correct: 1,
          skill: 'claims',
          explanation: 'Süleyman issued secular laws but presented them as consistent with sharia, gaining religious legitimacy.'
        },
        {
          question: 'The use of Ottoman courts by Christians and Jews best illustrates:',
          options: [
            'The forced conversion of non-Muslims',
            'The end of the millet system',
            'The flexibility of Ottoman rule over a religiously diverse population',
            'European control of Ottoman courts'
          ],
          correct: 2,
          skill: 'context',
          explanation: 'Non-Muslims could use their own community courts or the state courts, reflecting a flexible, pragmatic system.'
        },
        {
          question: 'Süleyman\'s legal reforms are most similar to which other ruler\'s actions?',
          options: [
            'Justinian\'s codification of Roman law',
            'Mansa Musa\'s pilgrimage to Mecca, which displayed his wealth to the wider Islamic world',
            'Zheng He\'s voyages',
            'Peter the Great\'s new capital'
          ],
          correct: 0,
          skill: 'comparison',
          explanation: 'Both rulers organized laws to strengthen central authority and were remembered as lawgivers.'
        }
      ]
    },
    {
      unit: 3,
      source: {
        title: 'Practice passage on Tokugawa Japan',
        attribution: 'Secondary source written for practice, in the style of a modern historian',
        text:
          'After decades of civil war, Tokugawa Ieyasu became shogun in 1603. His successors required the daimyo, regional lords, to spend every other year in the capital, Edo, and to leave their families there as hostages when they returned home. The cost of maintaining two households and traveling with large retinues drained the daimyo\'s wealth. Society was officially divided into samurai, peasants, artisans, and merchants, yet merchants in cities such as Osaka grew rich, and some samurai fell into debt to them.'
      },
      questions: [
        {
          question: 'The alternate-attendance system described in the passage was mainly intended to:',
          options: [
            'Encourage trade with Europe',
            'Weaken the daimyo',
            'Spread Christianity among the daimyo',
            'Give the daimyo control over the imperial court and the selection of the emperor in Kyoto'
          ],
          correct: 1,
          skill: 'causation',
          explanation: 'Keeping the daimyo\'s families in Edo and draining their wealth reduced the risk of rebellion.'
        },
        {
          question: 'The Tokugawa system is most similar to which policy of Louis XIV?',
          options: [
            'Revoking the Edict of Nantes and expelling the Huguenots from France',
            'Requiring nobles to live at Versailles',
            'Waging wars against the Dutch',
            'Founding colonies in North America'
          ],
          correct: 1,
          skill: 'comparison',
          explanation: 'Both rulers kept powerful nobles close and spending heavily, weakening their independent power.'
        },
        {
          question: 'The final sentence of the passage best illustrates:',
          options: [
            'Commercial growth that strained an official social hierarchy',
            'The abolition of the samurai class in the 1600s',
            'The decline of cities in Japan',
            'The rejection of trade by Japanese merchants'
          ],
          correct: 0,
          skill: 'ccot',
          explanation: 'Merchants ranked low officially but grew wealthy, while some samurai became indebted to them.'
        }
      ]
    },
    {
      unit: 3,
      questions: [
        {
          question: 'Which of the following helps explain the success of the Qing dynasty in expanding its territory in the 1600s and 1700s?',
          options: [
            'Banner armies and alliances with Mongol groups',
            'Support from the Portuguese navy',
            'The adoption of Christianity as the state religion',
            'The abolition of the civil service examinations, which freed money for the army'
          ],
          correct: 0,
          skill: 'causation',
          explanation: 'Qing banner armies, with Mongol allies, conquered Taiwan, Mongolia, Tibet, and Xinjiang.'
        }
      ]
    },

    // Unit 4
    {
      unit: 4,
      source: {
        title: 'Sir Thomas Roe, English ambassador to the Mughal court, letter to the East India Company, 1616 (adapted)',
        attribution: 'Advice to the directors in London',
        text:
          'The Portuguese, despite their many rich residences and territories, are beggared by keeping soldiers. Their garrisons are mean. They never profited by the Indies since they defended them. A war and traffic are incompatible. Let this be received as a rule: that if you will profit, seek it at sea and in quiet trade, for without controversy it is an error to affect garrisons and land wars in India.'
      },
      questions: [
        {
          question: 'Roe\'s advice was most likely shaped by:',
          options: [
            'The power of the Mughal Empire, which Europeans could not challenge on land',
            'England\'s recent conquest of Bengal',
            'The collapse of the Mughal Empire in 1616',
            'Portuguese control of England'
          ],
          correct: 0,
          skill: 'context',
          explanation: 'In 1616 the Mughals were at the height of their power; Europeans traded only with imperial permission.'
        },
        {
          question: 'Roe\'s view of the Portuguese is best used as evidence that:',
          options: [
            'The Portuguese had conquered all of India',
            'Garrisons ate up profits',
            'The Portuguese had abandoned the Indian Ocean by 1616',
            'English merchants admired Portuguese methods and planned to copy their system of forts and armed fleets'
          ],
          correct: 1,
          skill: 'claims',
          explanation: 'Roe argues that the expense of garrisons left the Portuguese poor despite their territories.'
        },
        {
          question: 'Roe\'s advice contrasts most sharply with the later policies of the East India Company after 1750, when the company:',
          options: [
            'Stopped trading in India',
            'Gave its territories to the Dutch',
            'Allied with the Mughal emperor against all other European traders',
            'Used its own armies to conquer and govern large parts of India'
          ],
          correct: 3,
          skill: 'ccot',
          explanation: 'After the Battle of Plassey (1757), the company became a territorial power ruling Bengal and beyond.'
        }
      ]
    },
    {
      unit: 4,
      source: {
        title: 'Practice passage on Palmares',
        attribution: 'Secondary source written for practice, in the style of a modern historian',
        text:
          'In the hills of northeastern Brazil, people who had escaped from sugar plantations built a network of fortified villages known as Palmares. At its height in the later 1600s, it may have held more than ten thousand people, including Africans, Indigenous people, and poor Portuguese settlers. Its leaders drew on Central African traditions of kingship. Palmares traded with nearby settlers and resisted Dutch and Portuguese expeditions for nearly a century before it was destroyed in 1694–95.'
      },
      questions: [
        {
          question: 'Palmares is best understood as an example of:',
          options: [
            'A Portuguese trading post',
            'Resistance to slavery',
            'A Jesuit mission',
            'An encomienda granted to a Portuguese settler by the king in return for military service'
          ],
          correct: 1,
          skill: 'context',
          explanation: 'Palmares was a maroon community founded by people who escaped slavery.'
        },
        {
          question: 'The passage\'s reference to "Central African traditions of kingship" best supports which claim?',
          options: [
            'Enslaved Africans carried political and cultural traditions with them to the Americas',
            'Palmares was ruled by the king of Kongo',
            'African traditions disappeared in the Americas',
            'Central African kings sent armies to defend Palmares'
          ],
          correct: 0,
          skill: 'claims',
          explanation: 'Leaders of Palmares adapted political traditions from Central Africa, where many captives came from.'
        },
        {
          question: 'Palmares is most similar to which other development of the period 1450–1750?',
          options: [
            'The founding of Jamestown',
            'The Haitian Revolution, which created an independent nation of formerly enslaved people',
            'Maroon communities in Jamaica',
            'The Spanish casta system'
          ],
          correct: 2,
          skill: 'comparison',
          explanation: 'Maroons in Jamaica also built independent communities and fought colonial forces. The Haitian Revolution came later (1791–1804).'
        }
      ]
    },
    {
      unit: 4,
      questions: [
        {
          question: 'The Spanish conquest of the Inca Empire in the 1530s was aided by:',
          options: [
            'A Mexica alliance with the Inca',
            'Inca civil war and smallpox',
            'The Inca use of gunpowder',
            'Portuguese naval support from Brazil, which blocked Inca trade along the Pacific coast'
          ],
          correct: 1,
          skill: 'causation',
          explanation: 'Smallpox and the war between Atahualpa and Huáscar left the Inca divided when Pizarro arrived.'
        },
        {
          question: 'Which of the following was a major effect of the Columbian Exchange on the Americas?',
          options: [
            'Horses and cattle, which transformed Indigenous ways of life',
            'The introduction of maize and potatoes',
            'A rapid increase in Indigenous population',
            'The arrival of tea, which became the main crop on plantations throughout the Caribbean'
          ],
          correct: 0,
          skill: 'causation',
          explanation: 'Horses transformed life on the Great Plains and the pampas, and cattle and sheep changed land use.'
        }
      ]
    },

    // Unit 5
    {
      unit: 5,
      source: {
        title: 'Population of Manchester, England (approximate)',
        attribution: 'Adapted from British census and historical estimates',
        text: '1771: about 22,000\n1801: about 70,000\n1831: about 140,000\n1851: about 300,000'
      },
      questions: [
        {
          question: 'The trend shown in the data was most directly caused by:',
          options: [
            'Migration of workers to jobs in cotton mills',
            'The Columbian Exchange',
            'The arrival of refugees from the French Revolution, who settled mostly in northern English towns',
            'The decline of British agriculture after the Black Death'
          ],
          correct: 0,
          skill: 'causation',
          explanation: 'Manchester was the center of cotton textile manufacturing, drawing rural workers to factory jobs.'
        },
        {
          question: 'Which of the following was a result of the trend shown in the data?',
          options: [
            'A decline in disease',
            'Crowded housing and poor sanitation in rapidly growing cities',
            'The end of child labor in Britain',
            'Manchester becoming the capital of Britain'
          ],
          correct: 1,
          skill: 'causation',
          explanation: 'Rapid growth outpaced housing and sanitation, leading to slums and outbreaks of diseases such as cholera.'
        },
        {
          question: 'The data are best used as evidence of which broader process of the period 1750–1900?',
          options: [
            'Decolonization',
            'The spread of feudalism',
            'Urbanization linked to industrialization',
            'The decline of European population during the Little Ice Age'
          ],
          correct: 2,
          skill: 'context',
          explanation: 'Industrialization drew people from the countryside to cities across Britain and later other countries.'
        }
      ]
    },
    {
      unit: 5,
      source: {
        title: 'Practice passage on Napoleon\'s empire',
        attribution: 'Secondary source written for practice, in the style of a modern historian',
        text:
          'Napoleon Bonaparte seized power in 1799 and crowned himself emperor in 1804. His Civil Code guaranteed equality before the law, protected property, and ended noble privileges, but it also made wives legally subordinate to their husbands. As his armies conquered much of Europe, they spread the Code and abolished feudal dues in many territories. Yet French rule, heavy taxes, and conscription also stirred resentment, and in Spain, the German states, and Russia, people rose against the French in the name of their own nations.'
      },
      questions: [
        {
          question: 'The Napoleonic Code best reflects which combination?',
          options: [
            'Feudal privilege and absolute monarchy',
            'Legal equality, but not for women',
            'Islamic law and Roman law',
            'Communist economic principles and the abolition of private property in all conquered territories'
          ],
          correct: 1,
          skill: 'claims',
          explanation: 'The Code kept revolutionary equality before the law but placed wives under their husbands\' authority.'
        },
        {
          question: 'According to the passage, an unintended effect of Napoleon\'s conquests was:',
          options: [
            'Rising nationalism',
            'The restoration of feudalism',
            'The end of the French Revolution\'s influence in Europe and its colonies',
            'Spain\'s conquest of France'
          ],
          correct: 0,
          skill: 'causation',
          explanation: 'Resistance to French rule encouraged national identity in Spain, Germany, and elsewhere.'
        },
        {
          question: 'Napoleon\'s invasion of Spain in 1808 most directly contributed to which development?',
          options: [
            'The Meiji Restoration',
            'The unification of Italy',
            'The Haitian Revolution, which had begun in 1791 after news of the French Revolution arrived',
            'Independence movements in Spanish America'
          ],
          correct: 3,
          skill: 'causation',
          explanation: 'With the Spanish king removed, creoles in the Americas formed juntas that moved toward independence.'
        }
      ]
    },
    {
      unit: 5,
      questions: [
        {
          question: 'Which of the following best describes the goals of the abolitionist movement in the 1800s?',
          options: [
            'Ending the slave trade and slavery',
            'Expanding plantation agriculture',
            'Restoring the encomienda system',
            'Ending all immigration from Asia and Africa to Europe and the Americas'
          ],
          correct: 0,
          skill: 'context',
          explanation: 'Abolitionists campaigned to end first the slave trade and then slavery itself; Brazil was the last in the Americas, in 1888.'
        },
        {
          question: 'The Ottoman Empire, Qing China, and Russia in the 1800s all:',
          options: [
            'Became colonies of Britain',
            'Tried to reform',
            'Industrialized before Britain',
            'Abolished their monarchies before 1850 and became republics with elected parliaments'
          ],
          correct: 1,
          skill: 'comparison',
          explanation: 'All three faced military defeats and unrest, leading to reform efforts such as the Tanzimat, Self-Strengthening, and the emancipation of the serfs.'
        }
      ]
    },

    // Unit 6
    {
      unit: 6,
      source: {
        title: 'Chinese Exclusion Act, passed by the United States Congress, 1882 (adapted)',
        attribution: 'Federal law',
        text:
          'Whereas, in the opinion of the Government of the United States, the coming of Chinese laborers to this country endangers the good order of certain localities: Therefore, be it enacted that the coming of Chinese laborers to the United States be suspended. Hereafter no State court or court of the United States shall admit Chinese to citizenship.'
      },
      questions: [
        {
          question: 'The act was most directly a response to:',
          options: [
            'The Opium Wars',
            'Chinese migration to work in mining and railroad construction',
            'A Chinese invasion of California',
            'The Boxer Rebellion, which led many Chinese Christians to flee to the United States'
          ],
          correct: 1,
          skill: 'context',
          explanation: 'Many Chinese came to the American West to work in gold mines and on the transcontinental railroad, facing hostility from white workers.'
        },
        {
          question: 'The act best illustrates which broader trend of the late 1800s?',
          options: [
            'Open immigration policies',
            'The abolition of slavery',
            'Growing equality for immigrants in the United States and the British settler colonies',
            'Nativism'
          ],
          correct: 3,
          skill: 'claims',
          explanation: 'Like the White Australia policy, the act reflected hostility toward Asian migrants.'
        },
        {
          question: 'Which of the following was a major cause of Chinese emigration in the 1800s?',
          options: [
            'Poverty, population pressure, and upheaval such as the Taiping Rebellion',
            'Chinese government programs that paid citizens to move abroad',
            'The industrialization of China',
            'The Meiji Restoration'
          ],
          correct: 0,
          skill: 'causation',
          explanation: 'Economic hardship and turmoil in southern China pushed many to seek work abroad.'
        }
      ]
    },
    {
      unit: 6,
      source: {
        title: 'Practice passage on King Chulalongkorn of Siam',
        attribution: 'Secondary source written for practice, in the style of a modern historian',
        text:
          'Siam (Thailand) was squeezed between British Burma and French Indochina. King Chulalongkorn (r. 1868–1910) responded by modernizing his kingdom. He abolished slavery, built railways and telegraph lines, created a European-style civil service and army, and sent princes to study in Europe. He also gave up claims to territories in Laos and Cambodia to France and in the Malay Peninsula to Britain. Siam remained the only state in Southeast Asia that was never colonized.'
      },
      questions: [
        {
          question: 'Chulalongkorn\'s reforms are best understood as an effort to:',
          options: [
            'Preserve Siam\'s independence',
            'Make Siam a colony of France',
            'Restore the power of the Khmer Empire',
            'Spread Theravada Buddhism to Britain and France through Siamese monks sent to Europe'
          ],
          correct: 0,
          skill: 'causation',
          explanation: 'Modernizing the state made it harder for Europeans to justify conquest and strengthened central control.'
        },
        {
          question: 'Chulalongkorn\'s policies are most similar to those of:',
          options: [
            'The Mughal emperor Aurangzeb',
            'Japan\'s Meiji leaders',
            'Leaders of the Boxer Rebellion, who attacked railways and telegraph lines in northern China',
            'King Leopold II'
          ],
          correct: 1,
          skill: 'comparison',
          explanation: 'Both adopted Western institutions and technology to strengthen their states against imperial pressure.'
        },
        {
          question: 'Siam\'s survival as an independent state was also helped by:',
          options: [
            'Its large navy',
            'Its alliance with the Qing dynasty',
            'Its location as a buffer between British and French colonies',
            'The absence of any European interest in Southeast Asia during the 1800s'
          ],
          correct: 2,
          skill: 'context',
          explanation: 'Britain and France preferred to keep Siam as a buffer zone rather than fight over it.'
        }
      ]
    },
    {
      unit: 6,
      questions: [
        {
          question: 'The Ghost Dance movement among Native Americans in the late 1800s is best understood as:',
          options: [
            'A religious response to loss',
            'An alliance with the British Empire',
            'A movement to adopt Christianity',
            'A campaign for U.S. citizenship and voting rights led by graduates of government boarding schools'
          ],
          correct: 0,
          skill: 'context',
          explanation: 'The Ghost Dance promised the renewal of Native life; U.S. fear of it led to the Wounded Knee massacre in 1890.'
        }
      ]
    },

    // Unit 7
    {
      unit: 7,
      source: {
        title: 'The Balfour Declaration, letter from British Foreign Secretary Arthur Balfour to Lord Rothschild, November 1917',
        attribution: 'Statement of British government policy',
        text:
          'His Majesty\'s Government view with favour the establishment in Palestine of a national home for the Jewish people, and will use their best endeavours to facilitate the achievement of this object, it being clearly understood that nothing shall be done which may prejudice the civil and religious rights of existing non-Jewish communities in Palestine.'
      },
      questions: [
        {
          question: 'The declaration was issued in the context of:',
          options: [
            'World War I, as Britain fought the Ottoman Empire',
            'The Cold War',
            'The partition of India',
            'The Congress of Vienna, which redrew the borders of Europe and the Middle East after Napoleon'
          ],
          correct: 0,
          skill: 'context',
          explanation: 'Britain was fighting the Ottomans, who ruled Palestine, and sought support from Jewish communities.'
        },
        {
          question: 'The declaration most directly conflicted with which other British wartime promise?',
          options: [
            'The promise to give India immediate independence',
            'Promises of independence to Arab leaders in exchange for revolt against the Ottomans',
            'The promise to restore the Mughal Empire',
            'Its pledge to help Russia defeat the Bolsheviks'
          ],
          correct: 1,
          skill: 'claims',
          explanation: 'Britain had encouraged the Arab Revolt with promises of Arab independence, which many Arabs believed included Palestine.'
        },
        {
          question: 'After World War I, Palestine was governed under which arrangement?',
          options: [
            'Direct Ottoman rule',
            'A League of Nations mandate administered by Britain',
            'An independent Jewish state',
            'Joint French and Italian control, approved by the United States at the Paris Peace Conference'
          ],
          correct: 1,
          skill: 'causation',
          explanation: 'Britain received the mandate for Palestine, and tensions between Jewish and Arab communities grew.'
        }
      ]
    },
    {
      unit: 7,
      questions: [
        {
          question: 'Which of the following was a major cause of the collapse of the Qing dynasty in 1911?',
          options: [
            'Nationalist revolutionaries',
            'A Japanese conquest of Beijing',
            'The Bolshevik Revolution',
            'The death of Mao Zedong, which left the dynasty without a strong military leader'
          ],
          correct: 0,
          skill: 'causation',
          explanation: 'Revolutionaries such as Sun Yat-sen gained support as the Qing failed to stop foreign encroachment.'
        },
        {
          question: 'Women\'s roles in many countries during World War I changed mainly because:',
          options: [
            'Women were drafted into combat in large numbers in every country',
            'Women replaced men in factories and other jobs',
            'The war ended all paid work for women',
            'Governments banned women from working outside the home to keep jobs for returning soldiers'
          ],
          correct: 1,
          skill: 'causation',
          explanation: 'With men at the front, women worked in munitions factories, transport, and offices; several countries granted women the vote afterward.'
        }
      ]
    },

    // Unit 8
    {
      unit: 8,
      source: {
        title: 'Practice passage on the Cuban Revolution',
        attribution: 'Secondary source written for practice, in the style of a modern historian',
        text:
          'In 1959, guerrillas led by Fidel Castro overthrew Cuba\'s dictator, Fulgencio Batista, whose government had close ties to American businesses. The new government seized land and nationalized American-owned sugar mills, oil refineries, and banks. When the United States responded with an economic embargo and backed a failed invasion at the Bay of Pigs in 1961, Castro turned to the Soviet Union for aid and declared Cuba a socialist state. Cuba expanded literacy and health care but jailed critics and allowed no opposition parties.'
      },
      questions: [
        {
          question: 'The Cuban government\'s nationalization of American-owned businesses is most similar to:',
          options: [
            'Egypt\'s nationalization of the Suez Canal',
            'The Marshall Plan',
            'The Japanese occupation of Korea, which gave Japanese companies control of Korean land',
            'Britain\'s joining of the European Economic Community'
          ],
          correct: 0,
          skill: 'comparison',
          explanation: 'Both governments took control of foreign-owned economic assets to assert national independence.'
        },
        {
          question: 'Cuba\'s alliance with the Soviet Union most directly contributed to:',
          options: [
            'The Korean War',
            'The Cuban Missile Crisis of 1962',
            'The collapse of the Soviet Union',
            'The founding of NATO by the United States and Western European states in 1949'
          ],
          correct: 1,
          skill: 'causation',
          explanation: 'Soviet missiles placed in Cuba led to the 1962 crisis.'
        },
        {
          question: 'The final sentence of the passage best supports which claim?',
          options: [
            'Social gains, political limits',
            'Cuba became a multiparty democracy',
            'The revolution had no effect on Cuban society',
            'Cuba rejected all Soviet aid and turned to the United States for loans and investment'
          ],
          correct: 0,
          skill: 'claims',
          explanation: 'Literacy and health care improved, but the government suppressed dissent.'
        }
      ]
    },
    {
      unit: 8,
      questions: [
        {
          question: 'The Non-Aligned Movement was formed by states that:',
          options: [
            'Joined NATO',
            'Supported the Warsaw Pact',
            'Avoided both blocs',
            'Wanted to restore European colonial empires in Africa and Asia after the Second World War'
          ],
          correct: 2,
          skill: 'context',
          explanation: 'Led by figures such as Nehru, Nasser, Tito, and Sukarno, non-aligned states refused to commit to either superpower.'
        },
        {
          question: 'Which of the following best describes the Rwandan genocide of 1994?',
          options: [
            'Mass killing of Tutsi and moderate Hutu by extremist Hutu forces',
            'A war between Rwanda and France',
            'A Cold War proxy war fought by Soviet and American troops',
            'A famine caused by the Green Revolution'
          ],
          correct: 0,
          skill: 'context',
          explanation: 'About 800,000 people were killed in roughly 100 days, building on ethnic divisions hardened under colonial rule.'
        }
      ]
    },

    // Unit 9
    {
      unit: 9,
      source: {
        title: 'Practice passage on NAFTA and Mexican factories',
        attribution: 'Secondary source written for practice, in the style of a modern historian',
        text:
          'The North American Free Trade Agreement took effect in 1994, removing most tariffs among the United States, Canada, and Mexico. Foreign-owned assembly plants called maquiladoras multiplied along Mexico\'s northern border, employing hundreds of thousands of workers, many of them young women, to assemble cars, electronics, and clothing for export. Supporters pointed to new jobs and investment. Critics noted low wages, weak environmental rules, and the ruin of many Mexican corn farmers who could not compete with cheaper U.S. corn.'
      },
      questions: [
        {
          question: 'NAFTA is best understood as an example of:',
          options: [
            'Mercantilism',
            'Economic globalization through regional free-trade agreements',
            'A Cold War military alliance',
            'Decolonization in Latin America, as Mexico won independence from the United States'
          ],
          correct: 1,
          skill: 'context',
          explanation: 'Like the European Union and the WTO, NAFTA lowered trade barriers to integrate national economies.'
        },
        {
          question: 'The critics\' concerns described in the passage are most similar to criticism of which earlier development?',
          options: [
            'Industrial capitalism in the 1800s, which brought growth but also low wages and harsh conditions',
            'The Columbian Exchange',
            'The Green Revolution\'s high-yield crops, which ended hunger in every region where they were planted',
            'The eradication of smallpox'
          ],
          correct: 0,
          skill: 'comparison',
          explanation: 'Critics of both pointed to growth alongside exploitation of workers and harm to the environment.'
        },
        {
          question: 'The resistance to NAFTA by some Mexicans is best illustrated by:',
          options: [
            'The Mexican Revolution of 1910',
            'The Zapatista uprising in Chiapas in 1994',
            'The Cuban Missile Crisis',
            'The founding of the Organization of American States to promote free trade in the hemisphere'
          ],
          correct: 1,
          skill: 'causation',
          explanation: 'The Zapatistas launched their uprising on the day NAFTA took effect, protesting its effects on Indigenous farmers.'
        }
      ]
    },
    {
      unit: 9,
      questions: [
        {
          question: 'The rapid spread of HIV/AIDS after 1980 is best explained by:',
          options: [
            'Global travel, lack of early awareness, and unequal access to treatment',
            'The Columbian Exchange',
            'The end of international travel after the Cold War, which concentrated disease in a few cities',
            'The Green Revolution'
          ],
          correct: 0,
          skill: 'causation',
          explanation: 'International travel spread the virus, while poverty and limited health care slowed responses, especially in sub-Saharan Africa.'
        },
        {
          question: 'Which of the following best describes the growth of global popular culture after 1950?',
          options: [
            'It ended local traditions everywhere',
            'It spread mainly through movies, television, and music, often from the United States, while also drawing on many cultures',
            'It was banned by the United Nations',
            'It spread only within Europe'
          ],
          correct: 1,
          skill: 'claims',
          explanation: 'American media spread widely, but global culture also drew on sources such as Bollywood, reggae, K-pop, and anime.'
        }
      ]
    }
  ],

  saqs: [
    {
      id: 't6-saq1',
      unit: 3,
      type: 'SAQ',
      stimulus: {
        title: 'Practice passage on the "gunpowder empires" debate',
        attribution: 'Secondary source written for practice, in the style of a modern historian',
        text:
          'Historians once called the Ottoman, Safavid, and Mughal states "gunpowder empires," arguing that cannons and muskets allowed their rulers to crush rivals and build centralized states. More recent scholars find the label too simple. Gunpowder mattered, they agree, but these empires also depended on skilled bureaucracies, religious legitimacy, alliances with local elites, and control of trade. The Mughals, for example, relied as much on cavalry and on cooperation with Hindu Rajput nobles as on artillery.'
      },
      prompt:
        '(a) Identify ONE argument made by the historians who used the term "gunpowder empires." (b) Explain ONE piece of evidence that supports the more recent scholars\' view. (c) Explain ONE way a land-based empire outside the Islamic world consolidated power in the period 1450–1750.',
      guidance:
        'Strong answers name the original argument (firearms allowed rulers to defeat rivals and centralize), support the newer view with specific evidence (the devshirme and Ottoman bureaucracy, Safavid Shi\'ism, Akbar\'s alliances with Rajputs, zamindar tax collection), and give an example from the Qing, Russia, or the Tokugawa (banner armies, Confucian bureaucracy, Peter the Great\'s reforms, alternate attendance).',
      rubric: [
        { description: 'Identify the original argument (firearms enabled centralization)', keywords: [['gunpowder', 'cannon', 'musket', 'firearm', 'weapon', 'artiller'], ['central', 'conquer', 'power', 'defeat', 'expand', 'crush']] },
        { description: 'Give evidence for other foundations of power', keywords: [['bureaucra', 'devshirme', 'religio', 'shi\'a', 'rajput', 'zamindar', 'alliance', 'elite', 'tax', 'akbar']] },
        { description: 'Name a non-Islamic land-based empire', keywords: [['qing', 'ming', 'russia', 'tokugawa', 'japan', 'peter', 'manchu']] },
        { description: 'Explain a method of consolidation', keywords: [['banner', 'confucian', 'exam', 'daimyo', 'alternate attendance', 'serf', 'reform', 'army']] }
      ]
    },
    {
      id: 't6-saq2',
      unit: 7,
      type: 'SAQ',
      stimulus: {
        title: 'Prince Konoe Fumimaro, Prime Minister of Japan, radio statement, November 1938 (adapted)',
        attribution: 'Announcement of a "New Order in East Asia"',
        text:
          'What Japan seeks is the establishment of a new order which will ensure the permanent stability of East Asia. This new order has for its foundation a relationship of mutual aid among Japan, Manchukuo, and China in political, economic, and cultural fields. Japan is confident that other powers will understand her intentions and adapt their attitudes to the new conditions in East Asia.'
      },
      prompt:
        '(a) Identify ONE goal Konoe describes in the statement. (b) Explain ONE way Japan\'s actions in East Asia in the period 1931–1945 differed from the "mutual aid" Konoe describes. (c) Explain ONE cause of Japanese expansion in the period 1931–1941.',
      guidance:
        'Strong answers identify the "new order" or the economic bloc of Japan, Manchukuo, and China, contrast the language of mutual aid with the reality of conquest (the Nanjing Massacre, forced labor, "comfort women," exploitation of resources), and explain a cause: the need for raw materials, the Great Depression, militarist control of the government, or resentment of Western imperial powers.',
      rubric: [
        { description: 'Identify a goal (new order, stability, Japanese-led bloc)', keywords: [['new order', 'stabil', 'mutual', 'manchukuo', 'bloc', 'co-prosperity', 'lead']] },
        { description: 'Explain the contrast with Japanese actions (violence, exploitation)', keywords: [['nanjing', 'nanking', 'massacre', 'forced labor', 'comfort women', 'exploit', 'invasion', 'occupation', 'brutal']] },
        { description: 'Explain a cause of expansion', keywords: [['resource', 'raw material', 'oil', 'depression', 'militar', 'nationalis', 'empire', 'manchuria']] }
      ]
    },
    {
      id: 't6-saq3',
      unit: 2,
      type: 'SAQ',
      prompt:
        '(a) Identify ONE technological innovation that facilitated long-distance trade in the period 1200–1450. (b) Explain ONE way a state supported or protected trade in the period 1200–1450. (c) Explain ONE way long-distance trade affected the environment or public health in the period 1200–1450.',
      guidance:
        'Strong answers name an innovation (the compass, the astrolabe, lateen sails, the dhow or junk, caravanserai, the saddle and camel caravans, paper money and bills of exchange), a state role (the Pax Mongolica and paiza passes, the Yuan and Song building canals, Mali protecting trade routes, Ming tribute missions), and an effect (the spread of the Black Death, or the spread of crops such as Champa rice and citrus).',
      rubric: [
        { description: 'Identify a technology', keywords: [['compass', 'astrolabe', 'lateen', 'dhow', 'junk', 'caravanserai', 'saddle', 'paper money', 'flying cash', 'bill of exchange']] },
        { description: 'Explain state support for trade', keywords: [['mongol', 'pax mongolica', 'paiza', 'protect', 'canal', 'mali', 'tribute', 'yuan', 'ming', 'safe']] },
        { description: 'Explain an environmental or health effect', keywords: [['plague', 'black death', 'disease', 'champa', 'rice', 'crop', 'citrus', 'sugar']] }
      ]
    },
    {
      id: 't6-saq4',
      unit: 8,
      type: 'SAQ',
      prompt:
        '(a) Identify ONE example of mass migration caused by decolonization or the partition of a territory in the period 1945–1980. (b) Explain ONE cause of that migration. (c) Explain ONE way migration from former colonies to former imperial powers affected those societies in the period 1945–2001.',
      guidance:
        'Strong answers give a specific case (the partition of India and Pakistan in 1947, the creation of Israel and the Palestinian refugee crisis in 1948, the flight of European settlers from Algeria in 1962), explain its cause (religious or ethnic violence, new borders), and describe an effect of postcolonial migration: South Asians and Caribbean migrants in Britain (the Windrush generation), North Africans in France, more diverse societies, and anti-immigrant backlash.',
      rubric: [
        { description: 'Identify a specific migration', keywords: [['partition', 'pakistan', 'palestin', 'israel', 'algeria', 'refugee', 'bangladesh']] },
        { description: 'Explain a cause (violence, new borders, independence)', keywords: [['violence', 'border', 'religio', 'hindu', 'muslim', 'ethnic', 'war', 'independence']] },
        { description: 'Explain an effect on former imperial powers', keywords: [['britain', 'france', 'windrush', 'diverse', 'divers', 'backlash', 'racism', 'immigra', 'community']] }
      ]
    }
  ],

  dbq: {
    id: 't6-dbq',
    unit: 6,
    title: 'Motives for Imperialism',
    prompt:
      'Evaluate the extent to which economic motives drove European imperialism in Africa and Asia in the period 1850–1914.',
    contextHint:
      'Possible context: the Industrial Revolution created demand for raw materials and new markets; new technologies such as steamships, quinine, and the machine gun made conquest of the interior of Africa and Asia possible; and rivalry among European nation-states intensified after German and Italian unification.',
    outsideEvidence: [
      'The Berlin Conference (1884–1885)',
      'King Leopold II\'s rubber regime in the Congo Free State',
      'The British takeover of Egypt in 1882 to protect the Suez Canal',
      'Social Darwinism and the idea of a "civilizing mission"',
      'The Sepoy Rebellion (1857) and British Crown rule in India'
    ],
    documents: [
      {
        source: 'King Leopold II of Belgium, opening speech to the Brussels Geographic Conference, 1876 (adapted)',
        text:
          'To open to civilization the only part of our globe where it has not yet penetrated, to pierce the darkness which hangs over entire peoples, is, I dare say, a crusade worthy of this century of progress. Needless to say, in bringing you to Brussels, I was in no way motivated by selfish designs.',
        sourcing: 'Purpose: Leopold presented humanitarian goals to win international support; his Congo Free State later became notorious for brutal exploitation for profit.'
      },
      {
        source: 'Jules Ferry, former Prime Minister of France, speech to the French Chamber of Deputies, 1885 (adapted)',
        text:
          'Colonies are, for rich countries, one of the most profitable ways of investing capital. France, which has always had surplus capital, has an interest in considering this side of the colonial question. It is also a question of markets for our industries. And I say that the superior races have a right, because they have a duty: the duty to civilize the inferior races.',
        sourcing: 'Audience: Ferry was defending French expansion in Indochina and Tunisia to legislators, combining economic and "civilizing" arguments to win votes.'
      },
      {
        source: 'Frederick Lugard, British soldier and colonial administrator, The Rise of Our East African Empire, 1893 (adapted)',
        text:
          'The scramble for Africa by the nations of Europe was due to the growing commercial rivalry, which brought home to civilized nations the vital necessity of securing the only remaining fields for industrial enterprise and expansion. It is well, then, to realize that it is for our advantage, and not alone at the dictates of duty, that we have undertaken responsibilities in East Africa.',
        sourcing: 'Point of view: a man who helped conquer East Africa and Nigeria, frankly admitting economic interest alongside "duty."'
      },
      {
        source: 'Joseph Chamberlain, British Colonial Secretary, speech in the House of Commons, 1895 (adapted)',
        text:
          'I regard many of our colonies as being in the condition of undeveloped estates, and estates which can never be developed without imperial assistance. I believe that there are many of our colonies which, if they were part of the dominions of any other country, would long ago have been developed, giving employment to British labor and markets for British goods.',
        sourcing: 'Purpose: arguing for government investment in railways and infrastructure in the colonies, which he linked to jobs at home.'
      },
      {
        source: 'Bernhard von Bülow, German Foreign Secretary, speech to the Reichstag, 1897 (adapted)',
        text:
          'The times when the German left the earth to one of his neighbors and the sea to the other, while keeping heaven for himself, are over. We do not want to put anyone in the shade, but we also demand our place in the sun. In East Asia as in the West Indies, we will safeguard our rights and interests.',
        sourcing: 'Historical situation: a newly unified Germany sought colonies and a navy to match Britain and France, stressing national prestige.'
      },
      {
        source: 'British overseas investment by region, 1914 (approximate share of total)',
        text:
          'United States: 21%\nLatin America: 20%\nCanada: 14%\nAustralia and New Zealand: 11%\nIndia and Ceylon: 10%\nSouth Africa: 10%\nEurope: 6%\nRest of Africa: 2%\nOther: 6%',
        sourcing: 'Historical situation: adapted from estimates by economic historians; most British capital went to independent or settler states, not newly conquered colonies, which complicates the economic argument.'
      },
      {
        source: 'J. A. Hobson, British economist, Imperialism: A Study, 1902 (adapted)',
        text:
          'The economic taproot of imperialism is the desire of strongly organized industrial and financial interests to secure and develop, at the public expense and by the public force, private markets for their surplus goods and their surplus capital. Imperialism has been bad business for the nation, but good business for certain classes.',
        sourcing: 'Point of view: a critic of the Boer War who argued that a small group of investors profited while the nation paid the costs.'
      }
    ]
  },

  leqs: [
    {
      id: 't6-leq2',
      unit: 1,
      type: 'LEQ',
      prompt:
        'Develop an argument that evaluates the extent to which trade shaped the development of states in Africa in the period 1200–1450.',
      guidance:
        'Strong essays use several states: Mali (gold and salt trade, Mansa Musa, Timbuktu), Great Zimbabwe (gold trade through Swahili ports), the Swahili city-states (Kilwa, Mombasa), and Ethiopia (Christian kingdom with Red Sea trade). Complexity can come from weighing trade against other factors such as religion, agriculture and cattle herding, or military power.',
      rubric: [
        { description: 'Thesis that evaluates extent', keywords: [['extent', 'largely', 'significantly', 'limited', 'although', 'while', 'partially']] },
        { description: 'Evidence from West Africa (Mali, Songhai)', keywords: [['mali', 'mansa musa', 'timbuktu', 'gold', 'salt', 'sahara']] },
        { description: 'Evidence from East or southern Africa', keywords: [['swahili', 'kilwa', 'great zimbabwe', 'mombasa', 'indian ocean', 'ethiopia']] },
        { description: 'Explain how trade shaped states (wealth, Islam, cities)', keywords: [['wealth', 'islam', 'city', 'cities', 'tax', 'convert', 'mosque']] },
        { description: 'Complexity: other factors', keywords: [['however', 'religio', 'agricultur', 'cattle', 'military', 'also', 'christian']] }
      ]
    },
    {
      id: 't6-leq3',
      unit: 4,
      type: 'LEQ',
      prompt:
        'Develop an argument that evaluates the extent to which European colonization changed social hierarchies in the Americas in the period 1450–1750.',
      guidance:
        'Strong essays use evidence such as the casta system (peninsulares, creoles, mestizos), the destruction of Mexica and Inca ruling classes alongside some Indigenous nobles who kept privileges, the growth of a large enslaved African population, and the plantation elite. Complexity can come from continuity, such as Spanish use of existing Indigenous labor systems (the mit\'a) and local leaders.',
      rubric: [
        { description: 'Thesis that evaluates extent', keywords: [['extent', 'largely', 'significantly', 'limited', 'although', 'while', 'partially']] },
        { description: 'Evidence about the casta system', keywords: [['casta', 'peninsular', 'creole', 'mestizo', 'mulatto']] },
        { description: 'Evidence about slavery or plantations', keywords: [['slave', 'enslaved', 'plantation', 'sugar', 'african']] },
        { description: 'Evidence about Indigenous elites or labor', keywords: [['inca', 'aztec', 'mexica', 'noble', 'mita', 'mit\'a', 'encomienda', 'indigenous']] },
        { description: 'Complexity: continuity', keywords: [['continu', 'however', 'kept', 'existing', 'adapt', 'still']] }
      ]
    },
    {
      id: 't6-leq4',
      unit: 9,
      type: 'LEQ',
      prompt:
        'Develop an argument that evaluates the extent to which international organizations shaped global affairs in the period 1945–2001.',
      guidance:
        'Strong essays use several organizations: the United Nations (peacekeeping, the Universal Declaration of Human Rights), the WHO (smallpox eradication), the IMF and World Bank (loans and structural adjustment), the European Union, and the WTO. Complexity can come from showing limits, such as the Cold War paralyzing the UN Security Council or failures in Rwanda and Bosnia.',
      rubric: [
        { description: 'Thesis that evaluates extent', keywords: [['extent', 'largely', 'significantly', 'limited', 'although', 'while', 'partially']] },
        { description: 'Evidence about the United Nations', keywords: [['united nations', 'un ', 'security council', 'peacekeep', 'universal declaration']] },
        { description: 'Evidence about economic organizations', keywords: [['imf', 'world bank', 'wto', 'european union', 'eu', 'nafta']] },
        { description: 'Evidence about health or human rights', keywords: [['who', 'smallpox', 'human rights', 'refugee', 'health']] },
        { description: 'Complexity: limits or failures', keywords: [['however', 'limit', 'fail', 'rwanda', 'bosnia', 'veto', 'cold war']] }
      ]
    }
  ]
};

export default test6;
