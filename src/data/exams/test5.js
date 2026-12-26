// Practice Test 5. Primary sources are excerpted and adapted; "practice passages"
// are written for this app in the style of a secondary source.

const test5 = {
  id: 'test-5',
  title: 'Practice Test 5',
  description: 'DBQ: the Cold War and newly independent states, 1945–1991. Sources include Vasco da Gama\'s voyage and the Qianlong emperor.',

  mcq: [
    // Unit 1
    {
      unit: 1,
      source: {
        title: 'Practice passage on the Vijayanagara Empire',
        attribution: 'Secondary source written for practice, in the style of a modern historian',
        text:
          'Founded in 1336 by two brothers who had served the Delhi Sultanate, Vijayanagara became the dominant Hindu state of southern India. Its rulers patronized Hindu temples on a vast scale and presented themselves as defenders of Hindu tradition against the Muslim sultanates to the north. Yet they hired Muslim cavalry, adopted Persian-style court dress, and imported war horses from Arabia and Persia through ports on the western coast. Foreign visitors described its capital as one of the largest cities in the world.'
      },
      questions: [
        {
          question: 'The passage best supports which claim about Vijayanagara?',
          options: [
            'It blended Hindu identity with Islamic practices',
            'It was a province of the Delhi Sultanate throughout its history',
            'It rejected all trade with the Islamic world',
            'It was founded by Portuguese merchants'
          ],
          correct: 0,
          skill: 'claims',
          explanation: 'Vijayanagara defended Hindu tradition but used Muslim cavalry and Persian court styles.'
        },
        {
          question: 'Vijayanagara\'s import of war horses through western ports shows its connection to:',
          options: [
            'Indian Ocean trade networks',
            'The trans-Saharan trade',
            'The Columbian Exchange',
            'The Silk Roads through Siberia'
          ],
          correct: 0,
          skill: 'context',
          explanation: 'Horses arrived by sea from Arabia and Persia, a major part of Indian Ocean trade.'
        },
        {
          question: 'The rivalry between Vijayanagara and the Muslim sultanates is most similar to which other relationship of 1200–1450?',
          options: [
            'The Reconquista in Iberia',
            'The alliance between the Song and the Mongols',
            'The partnership between Mali and Portugal',
            'Cooperation between the Inca and the Mexica'
          ],
          correct: 0,
          skill: 'comparison',
          explanation: 'In both cases, rulers framed political rivalry partly in religious terms while still trading and borrowing from each other.'
        }
      ]
    },
    {
      unit: 1,
      questions: [
        {
          question: 'Which of the following was a key feature of Song China\'s economy?',
          options: [
            'Commercialization, with large markets, paper money, and growing production of goods such as porcelain and iron',
            'A barter economy with no currency',
            'Dependence on silver from the Americas',
            'Rejection of all foreign trade'
          ],
          correct: 0,
          skill: 'context',
          explanation: 'Song China had one of the most commercialized economies in the world, with booming cities and industries.'
        },
        {
          question: 'Sufism contributed to the spread of Islam mainly because Sufis:',
          options: [
            'Emphasized mystical, personal devotion and often adapted Islam to local traditions',
            'Required converts to adopt Arabic as their first language and to move to cities with large mosques',
            'Led military conquests in Southeast Asia',
            'Rejected all contact with non-Muslims'
          ],
          correct: 0,
          skill: 'causation',
          explanation: 'Sufi mystics\' flexible, devotional approach appealed to many converts in South Asia, Central Asia, and Africa.'
        }
      ]
    },

    // Unit 2
    {
      unit: 2,
      source: {
        title: 'Practice passage on the Ilkhanate in Persia',
        attribution: 'Secondary source written for practice, in the style of a modern historian',
        text:
          'Hülegü, a grandson of Genghis Khan, destroyed Baghdad in 1258 and founded the Ilkhanate in Persia. At first the Mongol rulers favored Buddhists and Christians, but in 1295 the Ilkhan Ghazan converted to Islam, and most Mongols in Persia followed. Ghazan relied on Persian officials such as the historian-minister Rashid al-Din, who reformed taxes and wrote a history of the known world based on Chinese, Indian, and European sources. The Ilkhanate fell apart in the 1330s.'
      },
      questions: [
        {
          question: 'Ghazan\'s conversion to Islam is best understood as an example of:',
          options: [
            'Mongols adopting local culture',
            'Forced conversion of Persians to Buddhism',
            'Mongol rejection of local customs',
            'European influence on the Middle East'
          ],
          correct: 0,
          skill: 'claims',
          explanation: 'Like the Golden Horde, the Ilkhanate\'s rulers adopted the religion of most of their subjects.'
        },
        {
          question: 'Rashid al-Din\'s world history is best used as evidence of:',
          options: [
            'Cultural and intellectual exchange encouraged by the Mongol empires',
            'The isolation of Persia from other regions after the Mongols closed the Silk Roads to protect their own merchants',
            'The decline of Persian scholarship under the Mongols',
            'The influence of the Ottoman Empire'
          ],
          correct: 0,
          skill: 'claims',
          explanation: 'Drawing on Chinese, Indian, and European sources, his work reflects the connections across Mongol Eurasia.'
        },
        {
          question: 'The destruction of Baghdad in 1258 most directly resulted in:',
          options: [
            'The end of the Abbasid caliphate in Baghdad',
            'The founding of the Ottoman Empire',
            'The start of the Crusades',
            'The spread of Buddhism in Persia'
          ],
          correct: 0,
          skill: 'causation',
          explanation: 'The Mongols killed the last Abbasid caliph in Baghdad, ending the caliphate there.'
        }
      ]
    },
    {
      unit: 2,
      questions: [
        {
          question: 'The Hanseatic League was:',
          options: [
            'A league of northern European trading cities',
            'A Mongol khanate in Russia',
            'A Muslim merchant community in the Indian Ocean',
            'A Portuguese trading company'
          ],
          correct: 0,
          skill: 'context',
          explanation: 'Hanseatic cities such as Lübeck cooperated to protect and control trade in northern Europe.'
        },
        {
          question: 'Which of the following was an important effect of the spread of Champa rice and other crops along trade routes before 1450?',
          options: [
            'Increased food supplies that supported population growth',
            'The collapse of agriculture in Asia',
            'The end of trade on the Silk Roads',
            'The spread of the potato to China, which replaced rice as the main crop in the south before 1450'
          ],
          correct: 0,
          skill: 'causation',
          explanation: 'Crops that spread through trade, such as Champa rice in China, raised yields and supported larger populations.'
        }
      ]
    },

    // Unit 3
    {
      unit: 3,
      source: {
        title: 'Practice passage on Ming state-building',
        attribution: 'Secondary source written for practice, in the style of a modern historian',
        text:
          'Zhu Yuanzhang, a former peasant and Buddhist monk, drove out the Mongols and founded the Ming dynasty in 1368. He restored the civil service examinations, promoted Confucian family values, and ruled with an iron hand, executing tens of thousands of officials suspected of disloyalty. His successors built the Forbidden City in Beijing and rebuilt the Great Wall in stone and brick to guard against the Mongols. The Ming presented themselves as restorers of Chinese tradition after a century of foreign rule.'
      },
      questions: [
        {
          question: 'The Ming policies described in the passage were most likely intended to:',
          options: [
            'Restore Chinese rule',
            'Encourage Mongol settlement in China',
            'Replace Confucianism with Christianity',
            'Open China to European colonization'
          ],
          correct: 0,
          skill: 'causation',
          explanation: 'The Ming revived Confucian institutions and centralized power to distinguish themselves from the Yuan.'
        },
        {
          question: 'The rebuilding of the Great Wall best illustrates which continuity in Chinese history?',
          options: [
            'Concern with defending against nomadic peoples from the north',
            'Dependence on maritime trade with Southeast Asia to supply the capital with grain and building materials',
            'Rule by foreign dynasties',
            'Rejection of monumental architecture'
          ],
          correct: 0,
          skill: 'ccot',
          explanation: 'For centuries, Chinese dynasties had to defend against steppe nomads on their northern frontier.'
        },
        {
          question: 'The Forbidden City is most similar in purpose to which other structure?',
          options: [
            'The Palace of Versailles, built to display royal power',
            'The Inca road system',
            'The Suez Canal',
            'The Berlin Wall'
          ],
          correct: 0,
          skill: 'comparison',
          explanation: 'Both were grand palaces that displayed the ruler\'s power and separated him from ordinary subjects.'
        }
      ]
    },
    {
      unit: 3,
      source: {
        title: 'Practice passage on printing and the Reformation',
        attribution: 'Secondary source written for practice, in the style of a modern historian',
        text:
          'Johannes Gutenberg\'s movable-type press, developed in Mainz around 1450, spread to more than 200 European cities within fifty years. When Martin Luther challenged the Church in 1517, printers turned out hundreds of thousands of copies of his pamphlets, many illustrated with woodcuts that even the illiterate could understand. Luther\'s German translation of the Bible let ordinary believers read scripture for themselves. Earlier critics of the Church had been silenced; Luther\'s ideas spread too fast to be stopped.'
      },
      questions: [
        {
          question: 'The passage argues that printing:',
          options: [
            'Spread Protestant ideas too fast to stop',
            'Had no effect on religious change',
            'Was invented by Martin Luther',
            'Was used mainly by the Catholic Church to stop the Reformation'
          ],
          correct: 0,
          skill: 'claims',
          explanation: 'The passage contrasts Luther with earlier critics, saying printing made his ideas impossible to stop.'
        },
        {
          question: 'Gutenberg\'s press is best understood as an example of:',
          options: [
            'A technology with East Asian roots',
            'A technology that had no earlier precedents',
            'An invention brought from the Americas',
            'A product of the Industrial Revolution'
          ],
          correct: 0,
          skill: 'context',
          explanation: 'Paper and printing were invented in China and spread west; Gutenberg adapted movable type for European alphabets.'
        },
        {
          question: 'Which of the following was a political consequence of the developments described?',
          options: [
            'Religious wars in Europe and the strengthening of some rulers who broke with Rome',
            'The unification of all Christian churches',
            'The end of monarchy in Europe',
            'The Ottoman conquest of Germany after Protestant and Catholic princes refused to unite against the sultan\'s armies'
          ],
          correct: 0,
          skill: 'causation',
          explanation: 'Princes who adopted Protestantism gained power over church lands, and wars such as the Thirty Years\' War followed.'
        }
      ]
    },
    {
      unit: 3,
      questions: [
        {
          question: 'The Safavid capital of Isfahan under Shah Abbas I is best known for:',
          options: [
            'Grand mosques and public squares',
            'Being the site of the first Protestant church',
            'Its role as a Portuguese trading post',
            'Its destruction by the Mughals'
          ],
          correct: 0,
          skill: 'context',
          explanation: 'Shah Abbas rebuilt Isfahan as a showcase capital, centered on the great Naqsh-e Jahan square.'
        }
      ]
    },

    // Unit 4
    {
      unit: 4,
      source: {
        title: 'Account of Vasco da Gama\'s arrival in Calicut, India, 1498, attributed to a member of his crew (adapted)',
        attribution: 'Journal of the first Portuguese voyage to India',
        text:
          'The captain prepared the following presents for the king: twelve pieces of striped cloth, four scarlet hoods, six hats, four strings of coral, a case of six wash-basins, a case of sugar, two casks of oil, and two of honey. When the king\'s officials saw them, they laughed and said it was not a thing to offer a king, that the poorest merchant from Mecca or any other part of India gave more, and that if he wanted to make a present it should be in gold.'
      },
      questions: [
        {
          question: 'The officials\' reaction is best used as evidence that:',
          options: [
            'Europe had little that Asia wanted',
            'Calicut was a poor and isolated port',
            'The Portuguese were the first foreigners to visit India',
            'India had no contact with the Islamic world'
          ],
          correct: 0,
          skill: 'claims',
          explanation: 'The officials compared the gifts unfavorably with those of Muslim merchants, showing Europe\'s weak trading position.'
        },
        {
          question: 'Because of the situation described in the source, the Portuguese increasingly turned to:',
          options: [
            'Naval force and fortified bases to control and tax Indian Ocean trade',
            'Selling manufactured textiles to India, which soon became Portugal\'s largest export market in Asia',
            'Abandoning trade with Asia',
            'Forming an alliance with the Mughal Empire against Spain'
          ],
          correct: 0,
          skill: 'causation',
          explanation: 'Unable to compete commercially, the Portuguese used cannon-armed ships and forts to force their way into the trade.'
        },
        {
          question: 'Later Europeans solved the problem shown in the source mainly by paying for Asian goods with:',
          options: [
            'Silver from the Americas',
            'Factory-made steel',
            'Enslaved Africans',
            'Paper money from Europe'
          ],
          correct: 0,
          skill: 'ccot',
          explanation: 'American silver gave Europeans something Asian markets valued, especially China.'
        }
      ]
    },
    {
      unit: 4,
      source: {
        title: 'Practice passage on social hierarchy in Spanish America',
        attribution: 'Secondary source written for practice, in the style of a modern historian',
        text:
          'By the 1700s, Spanish American society had developed an elaborate system of categories based on ancestry. Painters in Mexico produced sets of "casta paintings" showing families of mixed Spanish, Indigenous, and African descent, each labeled with a name and placed in a ranked order. At the top stood peninsulares, born in Spain, who held the highest offices; below them were creoles, American-born Spaniards, and then the many mixed groups. In practice, wealth and connections could sometimes help people move between categories.'
      },
      questions: [
        {
          question: 'The system described in the passage developed mainly as a result of:',
          options: [
            'Intermarriage in the colonies',
            'The Ottoman millet system',
            'The Industrial Revolution',
            'The Enlightenment\'s ideas of equality'
          ],
          correct: 0,
          skill: 'causation',
          explanation: 'The mixing of Spanish, Indigenous, and African populations created new groups that colonial society ranked.'
        },
        {
          question: 'Creole resentment of peninsulare privilege most directly contributed to:',
          options: [
            'Latin American independence movements in the early 1800s',
            'The Pueblo Revolt of 1680, which was led by mixed-race creoles in New Mexico',
            'The Spanish conquest of the Aztecs',
            'The Opium Wars'
          ],
          correct: 0,
          skill: 'causation',
          explanation: 'Creoles, shut out of top offices, led independence movements such as Bolívar\'s.'
        },
        {
          question: 'The final sentence of the passage suggests that the casta system was:',
          options: [
            'Flexible in practice',
            'Enforced with no exceptions',
            'Abolished by 1700',
            'Based only on religion'
          ],
          correct: 0,
          skill: 'claims',
          explanation: 'Wealth and connections let some people move between categories, showing flexibility in practice.'
        }
      ]
    },
    {
      unit: 4,
      questions: [
        {
          question: 'Which of the following explains why the Ottoman Empire and the Ming dynasty were less affected by European maritime expansion in the 1500s than the Americas were?',
          options: [
            'They were powerful states',
            'They had already been colonized by Europe',
            'They had no contact with European traders',
            'Their populations were immune to all diseases'
          ],
          correct: 0,
          skill: 'comparison',
          explanation: 'Strong Asian states could control European traders; the Americas suffered conquest worsened by epidemics.'
        },
        {
          question: 'The Atlantic system of trade in the 1600s and 1700s is best described as:',
          options: [
            'The exchange of manufactured goods, enslaved Africans, and plantation crops among Europe, Africa, and the Americas',
            'Trade between China and Japan',
            'Overland trade across the Sahara',
            'Trade in furs across Siberia'
          ],
          correct: 0,
          skill: 'context',
          explanation: 'European goods went to Africa, enslaved Africans to the Americas, and sugar, tobacco, and cotton to Europe.'
        }
      ]
    },

    // Unit 5
    {
      unit: 5,
      source: {
        title: 'John Locke, English philosopher, Second Treatise of Government, 1690 (adapted)',
        attribution: 'Political treatise',
        text:
          'Men being by nature all free, equal, and independent, no one can be put out of this estate and subjected to the political power of another without his own consent. The great and chief end of men uniting into commonwealths and putting themselves under government is the preservation of their property, meaning their lives, liberties, and estates. Whenever the legislators endeavor to take away and destroy the property of the people, the people have a right to resume their original liberty.'
      },
      questions: [
        {
          question: 'Locke\'s argument most directly challenged which political idea?',
          options: [
            'Divine right of kings',
            'Representative government',
            'Natural rights',
            'Constitutional limits on rulers'
          ],
          correct: 0,
          skill: 'context',
          explanation: 'Locke grounded government in the consent of the governed, rejecting the claim that kings ruled by God\'s will alone.'
        },
        {
          question: 'Locke\'s claim that people may "resume their original liberty" was most directly used to justify:',
          options: [
            'The American Revolution',
            'The Congress of Vienna',
            'The Meiji Restoration, in which Japanese reformers overthrew the emperor and created a republic',
            'The Scramble for Africa'
          ],
          correct: 0,
          skill: 'causation',
          explanation: 'The Declaration of Independence echoed Locke, arguing that people may abolish a government that violates their rights.'
        },
        {
          question: 'A historian would most likely use this source as evidence of:',
          options: [
            'Enlightenment political thought',
            'Confucian ideas about filial piety',
            'Mercantilist economic theory',
            'Marxist ideas of class struggle'
          ],
          correct: 0,
          skill: 'sourcing',
          explanation: 'Locke\'s ideas of natural rights and government by consent are core Enlightenment political theory.'
        }
      ]
    },
    {
      unit: 5,
      source: {
        title: 'Practice passage on the Chartist movement',
        attribution: 'Secondary source written for practice, in the style of a modern historian',
        text:
          'In 1838, British working men drew up a "People\'s Charter" with six demands, including the vote for all adult men, secret ballots, and pay for members of Parliament so that workers could serve. Millions signed Chartist petitions in 1839, 1842, and 1848, and Parliament rejected each one. The movement faded after 1848. Yet within seventy years, nearly all its demands except annual elections had become law, as industrial workers organized into unions and new political parties.'
      },
      questions: [
        {
          question: 'The Chartist movement is best understood as a response to:',
          options: [
            'Workers\' exclusion from voting',
            'The Columbian Exchange',
            'The French conquest of Britain',
            'The Opium Wars'
          ],
          correct: 0,
          skill: 'context',
          explanation: 'Even after the Reform Act of 1832, most working men could not vote.'
        },
        {
          question: 'The final sentence of the passage best illustrates:',
          options: [
            'Gradual reform as an alternative to revolution in industrial societies',
            'The complete failure of working-class movements',
            'The rise of absolutism in Britain as Parliament gave the monarch power to rule without elections',
            'The end of industrialization'
          ],
          correct: 0,
          skill: 'ccot',
          explanation: 'Although the petitions failed, workers\' demands were achieved over time through reform.'
        },
        {
          question: 'The Chartists\' goals differed most from those of Marx and Engels in that the Chartists:',
          options: [
            'Sought political rights within the existing system rather than overthrowing capitalism',
            'Wanted to restore absolute monarchy',
            'Opposed voting rights for workers',
            'Supported the slave trade'
          ],
          correct: 0,
          skill: 'comparison',
          explanation: 'The Chartists wanted the vote and parliamentary reform; Marx called for revolution against the capitalist system.'
        }
      ]
    },
    {
      unit: 5,
      questions: [
        {
          question: 'Which of the following was a major reason for the expansion of the cotton textile industry in Britain?',
          options: [
            'New machines such as the spinning jenny and power loom, and a supply of raw cotton from slave plantations',
            'A ban on cotton imports',
            'The decline of coal mining',
            'The end of the British Empire\'s monopoly on Indian cotton, which let new mill owners buy raw cotton cheaply from many suppliers abroad'
          ],
          correct: 0,
          skill: 'causation',
          explanation: 'Mechanization and cheap cotton grown by enslaved people in the American South fueled the industry.'
        },
        {
          question: 'Japan\'s industrialization in the late 1800s differed from Britain\'s mainly because it was:',
          options: [
            'Directed and funded largely by the government',
            'Based on colonies in the Americas',
            'The first in the world',
            'Opposed by the state'
          ],
          correct: 0,
          skill: 'comparison',
          explanation: 'The Meiji state built railways and factories, then sold many to private firms (zaibatsu).'
        }
      ]
    },

    // Unit 6
    {
      unit: 6,
      source: {
        title: 'Qianlong Emperor of China, letter to King George III of Britain, 1793 (adapted)',
        attribution: 'Response to the British embassy led by Lord Macartney',
        text:
          'Our Celestial Empire possesses all things in prolific abundance and lacks no product within its borders. There is therefore no need to import the manufactures of outside barbarians in exchange for our own produce. But as the tea, silk, and porcelain which the Celestial Empire produces are absolute necessities to European nations and to yourselves, we have permitted, as a sign of favor, that trading houses be established at Canton.'
      },
      questions: [
        {
          question: 'The Qianlong Emperor\'s letter most directly reflects:',
          options: [
            'China\'s sense of superiority',
            'China\'s eagerness to industrialize',
            'Qing fear of British military power',
            'China\'s desire to import British manufactured goods'
          ],
          correct: 0,
          skill: 'claims',
          explanation: 'The emperor treated Britain as a lesser state and trade as a favor, in line with the tributary system.'
        },
        {
          question: 'The trade imbalance implied in the letter most directly led Britain to:',
          options: [
            'Export opium from India to China to pay for Chinese goods',
            'Stop drinking tea',
            'Close the port of Canton',
            'Ally with Japan against China and use Japanese ports to sell British textiles in Asia'
          ],
          correct: 0,
          skill: 'causation',
          explanation: 'British merchants smuggled Indian opium into China to reverse the flow of silver, leading to the Opium Wars.'
        },
        {
          question: 'The situation in the letter changed most significantly after:',
          options: [
            'China\'s defeat in the Opium Wars and the unequal treaties that followed',
            'The fall of the Ming dynasty',
            'The voyages of Zheng He',
            'The founding of the People\'s Republic in 1949'
          ],
          correct: 0,
          skill: 'ccot',
          explanation: 'Within fifty years, British industrial and military power forced China to open more ports on unequal terms.'
        }
      ]
    },
    {
      unit: 6,
      source: {
        title: 'Practice passage on the Suez Canal and British control of Egypt',
        attribution: 'Secondary source written for practice, in the style of a modern historian',
        text:
          'The Suez Canal, built by a French company with Egyptian labor and opened in 1869, cut the sea route from Britain to India by thousands of miles. Egypt\'s ruler borrowed heavily from European banks to pay for it and other modernization projects. In 1875, deep in debt, he sold Egypt\'s canal shares to Britain. When Egyptian army officers rose against growing foreign control in 1882, Britain invaded and occupied Egypt, which remained under British domination for decades.'
      },
      questions: [
        {
          question: 'Britain\'s interest in the Suez Canal was driven mainly by:',
          options: [
            'Its route to India',
            'Its gold deposits',
            'A desire to spread Christianity in Egypt',
            'The need to defend against Ottoman invasion of Britain'
          ],
          correct: 0,
          skill: 'causation',
          explanation: 'The canal was a lifeline to India, the most valuable part of the British Empire.'
        },
        {
          question: 'The passage best illustrates which method of imperial expansion?',
          options: [
            'Economic imperialism, in which debt led to political control',
            'Settler colonialism',
            'Religious conversion, as missionaries used canal revenues to build churches across Egypt',
            'The tributary system'
          ],
          correct: 0,
          skill: 'claims',
          explanation: 'Egypt\'s debts to European banks opened the way for British financial and then military control.'
        },
        {
          question: 'Egypt\'s experience is most similar to that of which other state in the late 1800s?',
          options: [
            'The indebted Ottoman Empire',
            'Japan, which avoided foreign debt and industrialized',
            'Ethiopia, which defeated Italy',
            'The United States, which expanded westward'
          ],
          correct: 0,
          skill: 'comparison',
          explanation: 'After the Ottoman state defaulted in 1875, European creditors took control of much of its revenue.'
        }
      ]
    },
    {
      unit: 6,
      questions: [
        {
          question: 'The Boxer Rebellion (1899–1901) was primarily directed against:',
          options: [
            'Foreign influence and Chinese Christians in China',
            'The Mongol rulers of China',
            'Japanese settlers in Korea',
            'The Communist Party'
          ],
          correct: 0,
          skill: 'context',
          explanation: 'The Boxers attacked foreigners and Chinese Christians and were crushed by an international force.'
        }
      ]
    },

    // Unit 7
    {
      unit: 7,
      source: {
        title: 'Nuremberg Laws, Nazi Germany, September 1935 (adapted)',
        attribution: 'Law for the Protection of German Blood and German Honor',
        text:
          'Moved by the understanding that purity of German blood is essential to the further existence of the German people, the Reichstag has unanimously adopted the following law:\n1. Marriages between Jews and citizens of German or kindred blood are forbidden.\n2. Sexual relations outside marriage between Jews and citizens of German or kindred blood are forbidden.\n3. Jews will not be permitted to employ female citizens of German blood under forty-five years of age in their households.'
      },
      questions: [
        {
          question: 'The Nuremberg Laws most directly reflect:',
          options: [
            'Nazi racial ideology',
            'Enlightenment ideas of equality',
            'Communist class struggle',
            'Religious tolerance in Germany'
          ],
          correct: 0,
          skill: 'claims',
          explanation: 'The laws were based on pseudo-scientific racism that defined Jewishness by ancestry, not religion.'
        },
        {
          question: 'The laws are best understood as a step toward which later development?',
          options: [
            'The Holocaust, the systematic murder of six million Jews',
            'The founding of the United Nations, which Germany joined in 1935 to win support for its racial laws',
            'German unification in 1871',
            'The Berlin Conference'
          ],
          correct: 0,
          skill: 'causation',
          explanation: 'Legal exclusion was followed by violence, deportation, and genocide during WWII.'
        },
        {
          question: 'The Nuremberg Laws are most similar to which other policy?',
          options: [
            'Apartheid laws in South Africa that enforced racial separation',
            'The Meiji Charter Oath',
            'The Marshall Plan',
            'The Tanzimat reforms'
          ],
          correct: 0,
          skill: 'comparison',
          explanation: 'Both used law to classify people by race and ban intermarriage and equal rights.'
        }
      ]
    },
    {
      unit: 7,
      questions: [
        {
          question: 'The policy of appeasement in the 1930s refers to:',
          options: [
            'Concessions to Hitler',
            'U.S. economic aid to Europe',
            'Soviet support for decolonization',
            'Japan\'s withdrawal from China'
          ],
          correct: 0,
          skill: 'context',
          explanation: 'At Munich in 1938, Britain and France allowed Germany to take the Sudetenland, hoping to satisfy Hitler.'
        },
        {
          question: 'The 1918 influenza pandemic spread rapidly around the world mainly because of:',
          options: [
            'Troop movements and crowded conditions at the end of World War I',
            'The Columbian Exchange',
            'The end of international trade',
            'The Green Revolution, which brought crowded farm workers together in new agricultural towns'
          ],
          correct: 0,
          skill: 'causation',
          explanation: 'Soldiers in crowded camps, ships, and trenches spread the virus worldwide, killing tens of millions.'
        }
      ]
    },

    // Unit 8
    {
      unit: 8,
      source: {
        title: 'Mikhail Gorbachev, leader of the Soviet Union, Perestroika, 1987 (adapted)',
        attribution: 'Book written for audiences in the Soviet Union and abroad',
        text:
          'At some stage, the country began to lose momentum. Economic failures became more frequent. Elements of stagnation began to appear. Perestroika means overcoming the stagnation process. It means the development of democracy, openness, and broad initiative of the masses. We need a broad democratization of all aspects of society. We want more socialism and therefore more democracy.'
      },
      questions: [
        {
          question: 'Gorbachev\'s reforms were most directly a response to:',
          options: [
            'Economic stagnation',
            'The Soviet victory in World War II',
            'The success of collectivized agriculture',
            'The Cuban Revolution'
          ],
          correct: 0,
          skill: 'context',
          explanation: 'By the 1980s, the Soviet economy lagged badly, strained by military spending and inefficient planning.'
        },
        {
          question: 'Gorbachev\'s reforms most directly contributed to which unintended outcome?',
          options: [
            'The collapse of communist governments in Eastern Europe and the breakup of the Soviet Union',
            'A stronger Soviet hold over Eastern Europe',
            'The start of the Cold War, as Western leaders feared that a reformed Soviet Union would become stronger',
            'China\'s adoption of democracy'
          ],
          correct: 0,
          skill: 'causation',
          explanation: 'Openness allowed criticism and nationalism to grow; communist regimes fell in 1989, and the USSR dissolved in 1991.'
        },
        {
          question: 'Gorbachev\'s approach differed most from China\'s reforms under Deng Xiaoping in that Gorbachev:',
          options: [
            'Combined economic reform with political openness, while Deng kept strict one-party control',
            'Refused all economic reform',
            'Introduced market reforms without any political change',
            'Closed his country to foreign trade'
          ],
          correct: 0,
          skill: 'comparison',
          explanation: 'Deng opened China\'s economy but crushed political dissent, as at Tiananmen Square in 1989.'
        }
      ]
    },
    {
      unit: 8,
      questions: [
        {
          question: 'The Korean War (1950–1953) is best understood as:',
          options: [
            'A Cold War proxy war',
            'A war of independence against Japan',
            'A religious war',
            'A war between Korea and India'
          ],
          correct: 0,
          skill: 'context',
          explanation: 'North Korea\'s invasion of the South drew in UN forces led by the U.S. and later Chinese troops; it ended in a stalemate.'
        },
        {
          question: 'The Cultural Revolution in China (1966–1976) was primarily:',
          options: [
            'A campaign by Mao to purge rivals and "bourgeois" influences, carried out largely by young Red Guards',
            'An effort to restore Confucian traditions',
            'A movement to open China to Western culture',
            'A program to industrialize Chinese agriculture by moving millions of city youths to state farms with tractors and fertilizer'
          ],
          correct: 0,
          skill: 'context',
          explanation: 'Red Guards attacked teachers, officials, and traditional culture, causing years of chaos.'
        }
      ]
    },

    // Unit 9
    {
      unit: 9,
      source: {
        title: 'Practice passage on the internet and the "digital divide"',
        attribution: 'Secondary source written for practice, in the style of a modern historian',
        text:
          'The internet grew from a U.S. military research network of the 1960s into a global system used by hundreds of millions of people by 2001. It allowed companies to coordinate production across continents and let activists, scholars, and families communicate instantly and cheaply. But access was uneven. In 2000, most internet users lived in North America, Europe, and East Asia, while in much of Africa and South Asia only a tiny share of the population was online.'
      },
      questions: [
        {
          question: 'The passage best supports which claim?',
          options: [
            'It connected the world unevenly',
            'The internet was equally available worldwide by 2000',
            'The internet had no effect on business',
            'The internet was invented in Africa'
          ],
          correct: 0,
          skill: 'claims',
          explanation: 'The internet linked the world more closely, but access mirrored existing economic gaps.'
        },
        {
          question: 'The internet\'s role in coordinating production across continents most directly contributed to:',
          options: [
            'Economic globalization and the growth of multinational corporations',
            'The return of mercantilism as countries used the internet to block imports and protect domestic industries',
            'The collapse of world trade',
            'The end of manufacturing in Asia'
          ],
          correct: 0,
          skill: 'causation',
          explanation: 'Instant communication made global supply chains and outsourcing practical.'
        },
        {
          question: 'The internet\'s effect on communication is most similar to the effect of which earlier technology?',
          options: [
            'The telegraph in the 1800s',
            'The spinning jenny',
            'The caravel',
            'The cotton gin'
          ],
          correct: 0,
          skill: 'comparison',
          explanation: 'The telegraph also transformed the speed of long-distance communication, linking markets and empires.'
        }
      ]
    },
    {
      unit: 9,
      questions: [
        {
          question: 'Which of the following was a major cause of the rise of religious fundamentalist movements in the late 1900s?',
          options: [
            'Reaction against secularism',
            'The spread of the Enlightenment in the 1700s',
            'The end of globalization',
            'The decline of mass media'
          ],
          correct: 0,
          skill: 'causation',
          explanation: 'Many fundamentalist movements framed themselves as defending tradition against secular and foreign influences.'
        },
        {
          question: 'Non-governmental organizations (NGOs) such as Amnesty International and Doctors Without Borders are best understood as examples of:',
          options: [
            'Global civil society working on human rights and humanitarian issues across borders',
            'National armies',
            'Multinational corporations that are owned by several governments and earn profits from aid work',
            'Colonial governments'
          ],
          correct: 0,
          skill: 'context',
          explanation: 'NGOs grew rapidly after 1945, addressing human rights, health, and disasters internationally.'
        }
      ]
    }
  ],

  saqs: [
    {
      id: 't5-saq1',
      unit: 4,
      type: 'SAQ',
      stimulus: {
        title: 'Practice passage on new cultures in the Atlantic world',
        attribution: 'Secondary source written for practice, in the style of a modern historian',
        text:
          'The meeting of European, African, and Indigenous American peoples after 1492 produced cultures that had never existed before. In Mexico, the Virgin of Guadalupe, said to have appeared to an Indigenous man in 1531 at a site sacred to an Aztec goddess, became a symbol that blended Catholic and Indigenous devotion. In Brazil and the Caribbean, enslaved Africans combined West African religious traditions with Catholic saints, creating faiths such as Candomblé and Vodou. These blended traditions were not simply imposed from above; they were built by ordinary people.'
      },
      prompt:
        '(a) Identify ONE example of cultural blending described in the passage. (b) Explain ONE reason why cultural blending occurred in the Americas in the period 1450–1750. (c) Explain ONE way European colonizers tried to suppress Indigenous or African cultures in the period 1450–1750.',
      guidance:
        'Strong answers name an example (the Virgin of Guadalupe, Vodou, Candomblé, Santería) and explain causes: forced conversion that people adapted, enslaved Africans preserving traditions under Christian forms, and intermarriage. Suppression examples include destroying temples and codices, the Inquisition, banning drumming and African religious practices, and missions that forced labor and conversion.',
      rubric: [
        { description: 'Identify an example of blending', keywords: [['guadalupe', 'vodou', 'voodoo', 'candombl', 'santer', 'saint', 'syncret']] },
        { description: 'Explain a cause of blending', keywords: [['convert', 'conversion', 'enslaved', 'slave', 'missionar', 'intermarr', 'mix', 'preserv', 'adapt']] },
        { description: 'Explain a method of suppression', keywords: [['destroy', 'ban', 'inquisition', 'forbid', 'burn', 'mission', 'forced', 'punish']] }
      ]
    },
    {
      id: 't5-saq2',
      unit: 6,
      type: 'SAQ',
      stimulus: {
        title: 'Queen Liliʻuokalani of the Kingdom of Hawaiʻi, statement of protest, January 17, 1893 (adapted)',
        attribution: 'Issued as she yielded power after a coup by American businessmen backed by U.S. Marines',
        text:
          'I, Liliʻuokalani, Queen of the Hawaiian Kingdom, do hereby solemnly protest against any and all acts done against myself and the constitutional government of the Hawaiian Kingdom by certain persons claiming to have established a provisional government. I yield to the superior force of the United States of America. Now, to avoid any collision of armed forces and perhaps the loss of life, I do under this protest yield my authority until such time as the Government of the United States shall undo the action of its representatives and reinstate me.'
      },
      prompt:
        '(a) Identify ONE reason Liliʻuokalani gives for yielding her authority. (b) Explain ONE economic motive behind the overthrow of the Hawaiian monarchy. (c) Explain ONE way the United States expanded its influence in another region in the period 1850–1914.',
      guidance:
        'Strong answers note that she yielded to avoid bloodshed and in hope of U.S. reversal, explain sugar planters\' interest in annexation and duty-free access to U.S. markets, and give a specific example of U.S. expansion: the Spanish-American War (1898) and annexation of the Philippines and Puerto Rico, the Open Door policy in China, or the Panama Canal.',
      rubric: [
        { description: 'Identify her reason (avoid bloodshed, superior force)', keywords: [['force', 'avoid', 'loss of life', 'bloodshed', 'violence', 'armed', 'marines']] },
        { description: 'Explain an economic motive (sugar, planters, trade)', keywords: [['sugar', 'planter', 'plantation', 'business', 'tariff', 'trade', 'profit']] },
        { description: 'Name another U.S. expansion', keywords: [['philippines', 'spanish-american', 'cuba', 'puerto rico', 'panama', 'open door', 'guam']] },
        { description: 'Explain how influence expanded', keywords: [['war', 'annex', 'canal', 'military', 'naval', 'econom', 'control']] }
      ]
    },
    {
      id: 't5-saq3',
      unit: 1,
      type: 'SAQ',
      prompt:
        '(a) Identify ONE method the Inca used to govern their empire in the period 1200–1450. (b) Explain ONE similarity between the Inca and Mexica (Aztec) states in the period 1200–1450. (c) Explain ONE difference between the Inca and Mexica (Aztec) states in the period 1200–1450.',
      guidance:
        'Strong answers name an Inca method (mit\'a labor, the road system with relay runners, quipus for records, resettlement of conquered peoples, Quechua as a common language), give a similarity (both expanded through conquest, both used religion such as sun worship to legitimize rulers, both collected tribute or labor), and give a difference (Inca direct, centralized rule versus the Mexica\'s looser tributary empire that left local rulers in place; Inca labor tax versus Mexica tribute in goods).',
      rubric: [
        { description: 'Identify an Inca method', keywords: [['mit\'a', 'mita', 'road', 'quipu', 'khipu', 'resettle', 'mitma', 'quechua', 'runner']] },
        { description: 'Explain a similarity', keywords: [['both', 'similar', 'conquest', 'religio', 'sun', 'tribute', 'sacrifice', 'also']] },
        { description: 'Explain a difference (centralization, labor vs. tribute)', keywords: [['central', 'direct', 'indirect', 'local ruler', 'labor', 'tribute', 'whereas', 'unlike']] }
      ]
    },
    {
      id: 't5-saq4',
      unit: 7,
      type: 'SAQ',
      prompt:
        '(a) Identify ONE cause of World War II in Europe. (b) Explain ONE cause of World War II in Asia and the Pacific. (c) Explain ONE way World War II differed from World War I.',
      guidance:
        'Strong answers name a European cause (resentment of the Treaty of Versailles, the Great Depression, Hitler\'s expansion, appeasement at Munich, the Nazi-Soviet Pact), an Asian cause (Japanese expansion for resources, the invasion of Manchuria in 1931 and China in 1937, the U.S. oil embargo and Pearl Harbor), and a difference (more mobile warfare with tanks and aircraft, far more civilian deaths, the Holocaust, the atomic bomb, a truly global war).',
      rubric: [
        { description: 'Identify a European cause', keywords: [['versailles', 'hitler', 'nazi', 'appease', 'munich', 'depression', 'poland', 'rhineland', 'sudeten']] },
        { description: 'Explain an Asian or Pacific cause', keywords: [['japan', 'manchuria', 'china', 'pearl harbor', 'embargo', 'oil', 'resource', 'nanjing']] },
        { description: 'Explain a difference from World War I', keywords: [['civilian', 'holocaust', 'atomic', 'tank', 'aircraft', 'bomb', 'blitzkrieg', 'trench', 'mobile', 'global']] }
      ]
    }
  ],

  dbq: {
    id: 't5-dbq',
    unit: 8,
    title: 'The Cold War and New Nations',
    prompt:
      'Evaluate the extent to which the Cold War shaped the policies of newly independent states in the period 1945–1991.',
    contextHint:
      'Possible context: World War II left Britain and France exhausted and weakened their hold on their empires, while the United States and the Soviet Union emerged as rival superpowers with competing capitalist and communist systems.',
    outsideEvidence: [
      'India\'s mixed economy and five-year plans under Nehru',
      'The Congo Crisis and the assassination of Patrice Lumumba (1961)',
      'The Cuban Revolution and Cuba\'s alliance with the Soviet Union',
      'Proxy wars in Angola and Mozambique after independence',
      'The Organization of African Unity (1963)'
    ],
    documents: [
      {
        source: 'Harry S. Truman, President of the United States, address to Congress (the Truman Doctrine), March 1947 (adapted)',
        text:
          'At the present moment in world history nearly every nation must choose between alternative ways of life. One way of life is based upon the will of the majority and free institutions. The second is based upon the will of a minority forcibly imposed upon the majority, relying upon terror and oppression. I believe that it must be the policy of the United States to support free peoples who are resisting attempted subjugation by armed minorities or by outside pressures.',
        sourcing: 'Purpose: asking Congress for aid to Greece and Turkey, Truman framed the world as divided into two camps that every nation must choose between.'
      },
      {
        source: 'Sukarno, President of Indonesia, opening speech at the Asian-African Conference, Bandung, Indonesia, April 1955 (adapted)',
        text:
          'We are united by a common detestation of colonialism in whatever form it appears. We are united by a common detestation of racialism. And we are united by a common determination to preserve and stabilize peace in the world. Colonialism has also its modern dress, in the form of economic control, intellectual control, actual physical control by a small but alien community within a nation.',
        sourcing: 'Audience: delegates from 29 newly independent Asian and African states, many seeking a path independent of both superpowers.'
      },
      {
        source: 'Gamal Abdel Nasser, President of Egypt, speech announcing the nationalization of the Suez Canal, Alexandria, July 1956 (adapted)',
        text:
          'The Western powers withdrew their offer to help build the High Dam at Aswan, to humiliate us and force us to bend to their policies. We shall build the High Dam ourselves, with the revenues of the canal. Today, citizens, the Suez Canal Company has been nationalized. The canal will be run by Egyptians! Egyptians! Egyptians!',
        sourcing: 'Historical situation: after the U.S. and Britain withdrew funding for the dam because Egypt bought weapons from the Soviet bloc; the Soviets later funded it.'
      },
      {
        source: 'Nikita Khrushchev, leader of the Soviet Union, speech in Moscow, January 1961 (adapted)',
        text:
          'Liberation wars will continue to exist as long as imperialism exists, as long as colonialism exists. These are revolutionary wars. Such wars are not only admissible but inevitable. Communists fully support such just wars and march in the front rank with the peoples waging liberation struggles.',
        sourcing: 'Point of view: the Soviet leader presented the USSR as the ally of anti-colonial movements, competing with the U.S. for influence in the decolonizing world.'
      },
      {
        source: 'Kwame Nkrumah, former President of Ghana, Neo-Colonialism: The Last Stage of Imperialism, 1965 (adapted)',
        text:
          'The essence of neo-colonialism is that the State which is subject to it is, in theory, independent and has all the outward trappings of international sovereignty. In reality its economic system and thus its political policy is directed from outside. Foreign capital is used for the exploitation rather than for the development of the less developed parts of the world.',
        sourcing: 'Point of view: a Pan-Africanist leader who leaned toward the Soviet bloc; he was overthrown in a coup the next year.'
      },
      {
        source: 'Ernesto "Che" Guevara, Argentine-born revolutionary, "Message to the Tricontinental," 1967 (adapted)',
        text:
          'How close we could look into a bright future should two, three, or many Vietnams flourish throughout the world, with their share of deaths and their immense tragedies, their everyday heroism and their repeated blows against imperialism, forcing it to disperse its forces under the attack of the increasing hatred of all the peoples of the world!',
        sourcing: 'Purpose: written for a conference of revolutionary movements from Asia, Africa, and Latin America, calling for armed struggle against the United States.'
      },
      {
        source: 'Number of member states of the United Nations',
        text: '1945: 51\n1960: 99\n1970: 127\n1980: 154\n1991: 166',
        sourcing: 'Historical situation: the growth reflects decolonization; by the 1960s, newly independent states formed a majority in the UN General Assembly.'
      }
    ]
  },

  leqs: [
    {
      id: 't5-leq2',
      unit: 3,
      type: 'LEQ',
      prompt:
        'Develop an argument that evaluates the extent to which the Protestant Reformation changed political structures in Europe in the period 1517–1750.',
      guidance:
        'Strong essays use evidence such as the Peace of Augsburg (rulers choosing their states\' religion), Henry VIII\'s Church of England, the Thirty Years\' War and the Peace of Westphalia (1648), and the Dutch revolt against Catholic Spain. Complexity can come from continuity (monarchs grew stronger in both Catholic and Protestant states; absolutism in Catholic France) or from weighing other causes such as gunpowder warfare and overseas wealth.',
      rubric: [
        { description: 'Thesis that evaluates extent', keywords: [['extent', 'largely', 'significantly', 'limited', 'although', 'while', 'partially']] },
        { description: 'Evidence of religious settlements or wars', keywords: [['augsburg', 'westphalia', 'thirty years', 'wars of religion', 'huguenot', 'edict of nantes']] },
        { description: 'Evidence of rulers gaining power over churches', keywords: [['henry viii', 'church of england', 'anglican', 'prince', 'church land', 'monarch']] },
        { description: 'Explain political change (sovereignty, state power)', keywords: [['sovereign', 'state', 'power', 'central', 'independen', 'dutch']] },
        { description: 'Complexity: continuity or other causes', keywords: [['continu', 'however', 'catholic', 'absolut', 'louis xiv', 'also']] }
      ]
    },
    {
      id: 't5-leq3',
      unit: 5,
      type: 'LEQ',
      prompt:
        'Develop an argument that evaluates the extent to which the Atlantic revolutions changed social hierarchies in the period 1750–1900.',
      guidance:
        'Strong essays compare the American, French, Haitian, and Latin American revolutions. Change: the end of noble privilege in France, the abolition of slavery in Haiti, and expanding citizenship. Continuity: slavery persisted in the U.S. until 1865, women were excluded from political rights, and creole elites kept power over Indigenous and mixed-race people in Latin America.',
      rubric: [
        { description: 'Thesis that evaluates extent', keywords: [['extent', 'largely', 'significantly', 'limited', 'although', 'while', 'partially']] },
        { description: 'Evidence from the French or American revolutions', keywords: [['french revolution', 'american revolution', 'nobility', 'estate', 'rights of man', 'declaration']] },
        { description: 'Evidence from Haiti or Latin America', keywords: [['haiti', 'toussaint', 'bolivar', 'bolívar', 'creole', 'latin america', 'peninsular']] },
        { description: 'Evidence about slavery or women', keywords: [['slavery', 'enslaved', 'abolition', 'women', 'wollstonecraft', 'de gouges']] },
        { description: 'Complexity: change and continuity', keywords: [['continu', 'however', 'remained', 'still', 'excluded', 'limited']] }
      ]
    },
    {
      id: 't5-leq4',
      unit: 7,
      type: 'LEQ',
      prompt:
        'Develop an argument that evaluates the extent to which the Great Depression changed the role of governments in the economy in the period 1929–1945.',
      guidance:
        'Strong essays compare responses: the U.S. New Deal, Nazi Germany\'s rearmament and public works, Japan\'s military expansion and state-guided industry, Latin American import-substitution policies, and Stalin\'s Five-Year Plans as a contrast (already state-run). Complexity can come from showing that WWII mobilization expanded government even further, or that many changes lasted after 1945 (welfare states).',
      rubric: [
        { description: 'Thesis that evaluates extent', keywords: [['extent', 'largely', 'significantly', 'limited', 'although', 'while', 'partially']] },
        { description: 'Evidence from a democracy (New Deal, Britain)', keywords: [['new deal', 'roosevelt', 'social security', 'public works', 'keynes']] },
        { description: 'Evidence from an authoritarian state', keywords: [['nazi', 'hitler', 'germany', 'japan', 'mussolini', 'fascis', 'rearm']] },
        { description: 'Evidence from Latin America or the USSR', keywords: [['latin america', 'brazil', 'vargas', 'mexico', 'cardenas', 'import substitution', 'stalin', 'five-year']] },
        { description: 'Complexity: continuity, war, or lasting change', keywords: [['however', 'world war', 'welfare', 'continu', 'lasting', 'already']] }
      ]
    }
  ]
};

export default test5;
