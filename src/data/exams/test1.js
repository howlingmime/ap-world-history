// Practice Test 1. Primary sources are excerpted and adapted; "practice passages"
// are written for this app in the style of a secondary source.

const test1 = {
  id: 'test-1',
  title: 'Practice Test 1',
  description: 'DBQ: the Columbian Exchange. Sources include the Tokugawa closed-country edict and the Communist Manifesto.',

  mcq: [
    // Unit 1
    {
      unit: 1,
      source: {
        title: 'Practice passage on the Delhi Sultanate',
        attribution: 'Secondary source written for practice, in the style of a modern historian',
        text:
          'The sultans who ruled from Delhi after 1206 were Turkic Muslims governing a largely Hindu population. They relied on Persian as the language of administration and on cavalry recruited from Central Asia. Sultans such as Alauddin Khalji fixed grain prices and collected land taxes as high as half the harvest to pay their armies, which repeatedly turned back Mongol invasions. Yet most villages continued to be run by Hindu headmen and landholders, and the sultans rarely attempted mass conversion.'
      },
      questions: [
        {
          question: 'The passage best supports which claim about the Delhi Sultanate?',
          options: [
            'It relied on local Hindu elites under Muslim rule',
            'It forced most of its Hindu subjects to convert to Islam and banned the building of Hindu temples throughout its lands',
            'It was a maritime empire that relied on control of Indian Ocean ports',
            'It adopted Sanskrit as its official language of government'
          ],
          correct: 0,
          skill: 'claims',
          explanation: 'Muslim sultans held power at the top, but Hindu headmen and landholders still ran most villages, and mass conversion was rare.'
        },
        {
          question: 'The heavy land taxes described in the passage were most directly intended to:',
          options: [
            'Fund the construction of a navy to trade with East Africa',
            'Support armies needed to defend against Mongol invasions',
            'Pay tribute to the Abbasid caliph in Baghdad',
            'Finance the spread of Buddhism in South Asia'
          ],
          correct: 1,
          skill: 'causation',
          explanation: 'The passage connects the taxes to paying armies that repeatedly turned back the Mongols.'
        },
        {
          question: 'The Delhi Sultanate\'s use of Persian in government is most similar to which other development of the period 1200–1450?',
          options: [
            'The Inca practice of recording tribute and census information on knotted cords called quipus instead of writing',
            'The Song dynasty\'s use of Confucian civil service exams',
            'Turkic rulers elsewhere adopting Persian culture',
            'The use of Latin by Christian kingdoms in Western Europe for church affairs'
          ],
          correct: 2,
          skill: 'comparison',
          explanation: 'Turkic dynasties such as the Seljuks also adopted Persian as a court and administrative language while ruling as Muslim sultans.'
        }
      ]
    },
    {
      unit: 1,
      questions: [
        {
          question: 'Which of the following best explains the wealth of the Mali Empire in the 1300s?',
          options: [
            'Control of the trans-Saharan trade in gold and salt',
            'Large-scale export of silver to China',
            'Plantation production of sugar for European markets',
            'Taxes on Indian Ocean spice trade'
          ],
          correct: 0,
          skill: 'causation',
          explanation: 'Mali controlled gold fields and the trade routes that carried gold north and salt south across the Sahara.'
        },
        {
          question: 'The Inca state of the 1400s maintained control over a large territory mainly through:',
          options: [
            'A system of tribute in the form of silver coins',
            'Conversion of conquered peoples to Christianity',
            'Mit\'a labor, roads, and resettlement',
            'Alliances with Mesoamerican states such as the Mexica, who sent soldiers and tribute to the Inca capital at Cuzco'
          ],
          correct: 2,
          skill: 'context',
          explanation: 'The Inca used mit\'a labor, roads with way stations, and the resettlement of loyal groups (mitma) to hold their empire together.'
        }
      ]
    },

    // Unit 2
    {
      unit: 2,
      source: {
        title: 'Inscription erected by Admiral Zheng He at Liujiagang, China, 1431 (adapted)',
        attribution: 'Stone tablet honoring the goddess of sailors, set up before the seventh voyage',
        text:
          'The Imperial Ming dynasty, in unifying seas and continents, surpasses the dynasties of old. The countries beyond the horizon and at the ends of the earth have all become subjects. We have traversed more than one hundred thousand li of immense water spaces and have beheld huge waves like mountains rising sky-high. When we arrived at the foreign countries, those who were stubborn and disrespectful we captured alive, and those who were respectful were rewarded with gifts.'
      },
      questions: [
        {
          question: 'The inscription most directly reflects which purpose of the Ming treasure-fleet voyages?',
          options: [
            'Establishing permanent Chinese settler colonies in East Africa and India to grow rice for export back to China',
            'Displaying Ming power and collecting tribute',
            'Spreading Buddhism to Southeast Asia',
            'Searching for a sea route to the Americas'
          ],
          correct: 1,
          skill: 'claims',
          explanation: 'The tablet stresses that distant countries "have become subjects," reflecting the voyages\' goal of projecting prestige and collecting tribute.'
        },
        {
          question: 'Which of the following best explains why the Ming ended the voyages soon after 1433?',
          options: [
            'Portuguese fleets armed with cannon defeated the Chinese navy in a series of battles off the coasts of India and Malacca',
            'The voyages had failed to reach any foreign ports',
            'Cost and threats on the northern frontier',
            'The Black Death had wiped out most of China\'s sailors'
          ],
          correct: 2,
          skill: 'causation',
          explanation: 'Court officials saw the voyages as wasteful, and the Ming turned resources toward the northern frontier and the Great Wall.'
        },
        {
          question: 'Zheng He\'s voyages were made possible in part by which earlier development?',
          options: [
            'Advances such as the compass and large junks',
            'The arrival of European caravels and navigators in Chinese ports, who taught Chinese sailors to use the astrolabe',
            'The Columbian Exchange',
            'The joint-stock company'
          ],
          correct: 0,
          skill: 'context',
          explanation: 'The compass and large junks were developed in China, and Indian Ocean sailors used monsoon knowledge.'
        }
      ]
    },
    {
      unit: 2,
      questions: [
        {
          question: 'The spread of the bubonic plague in the 1300s was most directly facilitated by:',
          options: [
            'Trade and military campaigns across the Mongol-dominated Silk Roads',
            'Spanish voyages to the Caribbean',
            'The construction of the Grand Canal',
            'The Crusades of the 1000s'
          ],
          correct: 0,
          skill: 'causation',
          explanation: 'Plague spread along trade and military routes in the Mongol empires, reaching the Black Sea and then Europe in 1347.'
        },
        {
          question: 'Swahili city-states such as Kilwa and Mombasa developed primarily as a result of:',
          options: [
            'Gold mining in the Andes',
            'Trans-Saharan caravan trade',
            'Portuguese colonization of the East African coast and the settlement of Portuguese farmers there in the 1300s',
            'Indian Ocean trade'
          ],
          correct: 3,
          skill: 'context',
          explanation: 'Monsoon-driven Indian Ocean trade brought Muslim merchants to the East African coast, producing the mixed Bantu-Arabic Swahili culture.'
        }
      ]
    },

    // Unit 3
    {
      unit: 3,
      source: {
        title: 'Abul Fazl, court historian to the Mughal emperor Akbar, Akbarnama, c. 1590s (adapted)',
        attribution: 'Official history of Akbar\'s reign',
        text:
          'His Majesty built a House of Worship, where learned men of every faith gathered on Thursday nights: Sunni and Shi\'a scholars, Brahmins, Jains, Zoroastrians, and Christian priests from Goa. He listened to each and judged their arguments by reason. He resolved that in his realm there should be universal peace among all religions, and he abolished the tax on non-Muslims, for a ruler is the shadow of God and must care for all his subjects.'
      },
      questions: [
        {
          question: 'Akbar\'s policies described in the passage were most likely intended to:',
          options: [
            'Convert the Hindu majority to Shi\'a Islam',
            'Win the loyalty of diverse subjects',
            'Prepare for a military alliance with the Ottoman Empire against the Shi\'a Safavid rulers of Persia',
            'Break the power of Portuguese merchants in Goa'
          ],
          correct: 1,
          skill: 'causation',
          explanation: 'As a Muslim ruler of a mostly Hindu realm, Akbar used tolerance and the abolition of the jizya to win support and stabilize his empire.'
        },
        {
          question: 'Which aspect of the source is most important for a historian to consider in evaluating its claims?',
          options: [
            'Abul Fazl was a close adviser writing an official history meant to glorify Akbar',
            'Abul Fazl was a Portuguese missionary hostile to Islam',
            'The text was written centuries after Akbar\'s death',
            'Abul Fazl was a Hindu priest opposed to Mughal rule'
          ],
          correct: 0,
          skill: 'sourcing',
          explanation: 'As the emperor\'s friend and official historian, Abul Fazl had reason to present Akbar as wise and just.'
        },
        {
          question: 'Akbar\'s religious policy differed most from that of which later Mughal ruler?',
          options: ['Babur', 'Humayun', 'Shah Jahan', 'Aurangzeb'],
          correct: 3,
          skill: 'comparison',
          explanation: 'Aurangzeb reimposed the jizya and favored strict Sunni orthodoxy, alienating many Hindu subjects.'
        }
      ]
    },
    {
      unit: 3,
      source: {
        title: 'Practice passage on the Safavid Empire',
        attribution: 'Secondary source written for practice, in the style of a modern historian',
        text:
          'When Shah Ismail I proclaimed Twelver Shi\'ism the official faith of Iran in 1501, most of his subjects were Sunni. He imported Shi\'a scholars from Lebanon and Bahrain and pressured Sunnis to convert. The new identity set Safavid Iran apart from its Sunni neighbors, above all the Ottomans, with whom it fought repeated wars. Under Shah Abbas I a century later, the Safavids built a slave-soldier army equipped with firearms and made Isfahan a showcase capital of mosques, bazaars, and gardens.'
      },
      questions: [
        {
          question: 'Shah Ismail\'s religious policy described in the passage most directly contributed to:',
          options: [
            'Lasting conflict between the Safavid and Ottoman empires',
            'An alliance between the Safavids and the Mughals against Europe',
            'The spread of Sunni Islam into Iran',
            'The end of Persian as a literary language'
          ],
          correct: 0,
          skill: 'causation',
          explanation: 'Shi\'ism became central to Safavid identity and deepened rivalry with the Sunni Ottomans, producing repeated wars such as Chaldiran (1514).'
        },
        {
          question: 'The army of Shah Abbas described in the passage is most similar to which Ottoman institution?',
          options: [
            'The millet system',
            'The Janissary corps',
            'The timar land-grant system for Turkish nobles',
            'The Ottoman navy at Lepanto'
          ],
          correct: 1,
          skill: 'comparison',
          explanation: 'Both were slave-soldier forces loyal directly to the ruler and trained to use gunpowder weapons.'
        },
        {
          question: 'The passage is best used as evidence for which broader development of the period 1450–1750?',
          options: [
            'The decline of land-based empires in Asia as European maritime powers conquered the interiors of Iran and India',
            'Religion and gunpowder in state-building',
            'The rejection of firearms by Islamic empires',
            'The spread of Protestant Christianity'
          ],
          correct: 1,
          skill: 'context',
          explanation: 'Like the Ottomans and Mughals, the Safavids combined religious legitimacy with gunpowder military power.'
        }
      ]
    },
    {
      unit: 3,
      questions: [
        {
          question: 'Which of the following was a major cause of the Thirty Years\' War (1618–1648)?',
          options: [
            'Competition between the Dutch and the Portuguese over control of Indian Ocean trade and the spice islands of Indonesia',
            'Catholic-Protestant conflict in the Holy Roman Empire',
            'Ottoman attempts to convert Europe to Islam',
            'Peasant revolts caused by the Columbian Exchange'
          ],
          correct: 1,
          skill: 'causation',
          explanation: 'The war began as a conflict between Protestant and Catholic states in the Holy Roman Empire and grew into a wider European power struggle.'
        }
      ]
    },

    // Unit 4
    {
      unit: 4,
      source: {
        title: 'Tokugawa shogunate, Closed Country Edict, Japan, 1635 (adapted)',
        attribution: 'Order issued to the governors of Nagasaki',
        text:
          'Japanese ships are strictly forbidden to leave for foreign countries. No Japanese is permitted to go abroad. If any Japanese returns from overseas after residing there, he must be put to death. If there is any place where the teachings of the padres (Christianity) are practiced, investigate it fully. Anyone who reports a priest shall be rewarded. As for the Portuguese and other foreigners, they must be closely watched.'
      },
      questions: [
        {
          question: 'The edict was most directly a response to:',
          options: [
            'Fear of Christianity\'s influence',
            'A Mongol invasion of Japan',
            'The collapse of the Japanese silver trade',
            'Chinese demands that Japan pay tribute'
          ],
          correct: 0,
          skill: 'context',
          explanation: 'Christian converts had grown numerous, and the shogunate saw missionaries and Christian loyalties as a political danger, especially after the Shimabara Rebellion (1637–38).'
        },
        {
          question: 'Which of the following best describes the effect of policies like this edict on Japan\'s foreign trade?',
          options: [
            'Japan ended all foreign trade and diplomatic contact with other countries until the end of World War II in 1945',
            'Japan traded only with the Ottoman Empire',
            'Limited trade continued with the Dutch and Chinese',
            'Japan became a colony of Portugal'
          ],
          correct: 2,
          skill: 'ccot',
          explanation: 'Japan did not cut itself off completely; controlled trade continued with the Dutch at Dejima and with Chinese merchants.'
        },
        {
          question: 'The edict is most similar to which other state response to European contact in 1450–1750?',
          options: [
            'The Mughal emperors\' invitation of Jesuit missionaries to take part in religious debates at court',
            'Chinese limits on European trade',
            'The Kingdom of Kongo\'s conversion to Christianity',
            'The Spanish encomienda system'
          ],
          correct: 1,
          skill: 'comparison',
          explanation: 'China also restricted Europeans, eventually limiting them to Canton, to control foreign influence while still profiting from trade.'
        }
      ]
    },
    {
      unit: 4,
      source: {
        title: 'Estimated number of enslaved Africans embarked for the Americas, by century',
        attribution: 'Adapted from data in the Trans-Atlantic Slave Trade Database (rounded)',
        text:
          '1501–1600: about 0.3 million\n1601–1700: about 1.9 million\n1701–1800: about 6.5 million\n1801–1866: about 3.9 million'
      },
      questions: [
        {
          question: 'The increase in the 1700s shown in the data was most directly caused by:',
          options: [
            'Expanding sugar plantations',
            'The end of the encomienda system',
            'Abolition of slavery in Britain',
            'The decline of European demand for tobacco'
          ],
          correct: 0,
          skill: 'causation',
          explanation: 'Sugar plantations demanded huge amounts of labor, and high death rates kept demand for new captives high.'
        },
        {
          question: 'The decline in the 1800s shown in the data is best explained by:',
          options: [
            'The end of the Columbian Exchange',
            'Abolitionism and British naval patrols',
            'The collapse of the Mughal Empire',
            'A decline in West African populations so severe that there were almost no people left to capture and sell'
          ],
          correct: 1,
          skill: 'causation',
          explanation: 'Britain banned the trade in 1807 and used its navy against slavers; other states followed, though the trade to Brazil and Cuba continued for decades.'
        },
        {
          question: 'Which of the following was an effect of the trend shown in the data on West Africa?',
          options: [
            'The rise of states such as Dahomey',
            'The immediate end of trans-Saharan trade',
            'A rapid rise in West African populations',
            'The conversion of all West African states to Christianity after Portuguese missionaries persuaded them to ban the trade'
          ],
          correct: 0,
          skill: 'causation',
          explanation: 'Some states, such as Dahomey and Asante, expanded by trading captives for firearms and goods, while other regions were devastated.'
        }
      ]
    },
    {
      unit: 4,
      questions: [
        {
          question: 'The Portuguese "trading-post empire" in the Indian Ocean in the 1500s relied mainly on:',
          options: [
            'Large settler colonies of Portuguese farmers in the interior of India, Sri Lanka, and the Malay Peninsula',
            'Coastal forts and naval power',
            'Conquest of the Mughal Empire',
            'A monopoly on the trans-Saharan gold trade'
          ],
          correct: 1,
          skill: 'context',
          explanation: 'Portugal seized ports such as Goa, Hormuz, and Malacca and used the cartaz pass system to tax Indian Ocean shipping.'
        },
        {
          question: 'The casta system in Spanish America was primarily:',
          options: [
            'A religious order that converted Indigenous peoples',
            'A tax collected on silver mining',
            'A social hierarchy based on ancestry, with peninsulares at the top',
            'A form of forced labor in the silver mines'
          ],
          correct: 2,
          skill: 'context',
          explanation: 'The casta system ranked people by ancestry: peninsulares, creoles, mestizos, mulattoes, Indigenous people, and enslaved Africans.'
        }
      ]
    },

    // Unit 5
    {
      unit: 5,
      source: {
        title: 'Karl Marx and Friedrich Engels, The Communist Manifesto, 1848 (adapted)',
        attribution: 'Pamphlet published in London',
        text:
          'The history of all hitherto existing society is the history of class struggles. Our epoch, the epoch of the bourgeoisie, has simplified class antagonisms: society as a whole is splitting into two great hostile camps, bourgeoisie and proletariat. The modern laborer, instead of rising with the progress of industry, sinks deeper and deeper. Let the ruling classes tremble at a communist revolution. The proletarians have nothing to lose but their chains. Workers of all countries, unite!'
      },
      questions: [
        {
          question: 'The ideas in the passage were most directly a response to:',
          options: [
            'Industrial working conditions',
            'The spread of mercantilism in the 1600s',
            'The Columbian Exchange',
            'The Congress of Vienna\'s restoration of conservative monarchies across Europe after Napoleon\'s defeat'
          ],
          correct: 0,
          skill: 'context',
          explanation: 'Marx and Engels wrote in reaction to factory conditions, urban poverty, and the growing gap between industrial owners and workers.'
        },
        {
          question: 'Which of the following was a different response to the problems described in the passage?',
          options: [
            'Mercantilist tariffs',
            'Unions and reform laws',
            'The revival of serfdom in Western Europe as factory owners legally bound workers to their mills for life',
            'The encomienda system'
          ],
          correct: 1,
          skill: 'comparison',
          explanation: 'Many workers and reformers sought gradual change through unions and legislation rather than revolution.'
        },
        {
          question: 'Ideas from the passage most directly influenced which later development?',
          options: [
            'The Meiji Restoration',
            'The Glorious Revolution',
            'The Bolshevik Revolution in Russia in 1917',
            'The Haitian Revolution'
          ],
          correct: 2,
          skill: 'causation',
          explanation: 'Lenin and the Bolsheviks built their revolution on Marxist theory.'
        }
      ]
    },
    {
      unit: 5,
      source: {
        title: 'The Charter Oath of the Meiji Emperor, Japan, 1868 (adapted)',
        attribution: 'Issued at the start of the Meiji Restoration',
        text:
          '1. Deliberative assemblies shall be widely established, and all matters decided by public discussion.\n2. All classes, high and low, shall unite in carrying out the administration of affairs of state.\n4. Evil customs of the past shall be broken off, and everything based on the just laws of Nature.\n5. Knowledge shall be sought throughout the world so as to strengthen the foundations of imperial rule.'
      },
      questions: [
        {
          question: 'Article 5 of the Charter Oath most directly led to:',
          options: [
            'Japan\'s total isolation from Western nations',
            'State-led adoption of Western models',
            'The restoration of power to the Tokugawa shogun and the samurai class who had ruled Japan since 1603',
            'Japan\'s conversion to Christianity'
          ],
          correct: 1,
          skill: 'causation',
          explanation: 'Meiji leaders sent missions abroad, hired foreign experts, and built railways, factories, and a modern army.'
        },
        {
          question: 'The Charter Oath was issued in the context of:',
          options: [
            'Japan\'s victory in the Russo-Japanese War and annexation of Korea, which made it a great power in East Asia',
            'Western pressure after Perry\'s arrival',
            'The Opium War between Japan and Britain',
            'The Japanese invasion of Korea in the 1590s'
          ],
          correct: 1,
          skill: 'context',
          explanation: 'Unequal treaties forced on Japan after Perry\'s arrival discredited the shogunate and led to its overthrow in 1868.'
        },
        {
          question: 'Japan\'s response to Western pressure differed most from that of Qing China in that Japan:',
          options: [
            'Rejected all Western technology',
            'Industrialized rapidly under state direction',
            'Was colonized by Britain',
            'Refused to sign any treaties with Western powers and successfully kept all foreign ships out of its ports'
          ],
          correct: 1,
          skill: 'comparison',
          explanation: 'Meiji Japan industrialized rapidly and defeated China (1895) and Russia (1905), while Qing reform efforts were limited and slower.'
        }
      ]
    },
    {
      unit: 5,
      questions: [
        {
          question: 'Which factor most helped Great Britain become the first country to industrialize?',
          options: [
            'Coal, capital, and available labor',
            'A lack of overseas colonies',
            'Government ownership of all factories and mines, which allowed the state to direct investment into new industries',
            'The absence of rivers and ports'
          ],
          correct: 0,
          skill: 'causation',
          explanation: 'Coal, iron, investment capital, colonial markets, and workers freed by enclosure and agricultural improvements all favored Britain.'
        },
        {
          question: 'The Haitian Revolution (1791–1804) was unique among the Atlantic revolutions because it:',
          options: [
            'Restored a monarchy',
            'Was led by creole elites who declared independence from Spain but kept slavery and the casta system in place',
            'Produced an independent state founded by formerly enslaved people',
            'Was the first revolution inspired by the Enlightenment'
          ],
          correct: 2,
          skill: 'comparison',
          explanation: 'Haiti was the only revolution in which enslaved people overthrew slavery and founded their own nation.'
        }
      ]
    },

    // Unit 6
    {
      unit: 6,
      source: {
        title: 'Practice passage on indentured labor',
        attribution: 'Secondary source written for practice, in the style of a modern historian',
        text:
          'After Britain abolished slavery in its colonies in 1834, sugar planters in the Caribbean, Mauritius, and Fiji turned to a new source of labor. Over the next eighty years, more than a million workers from India, along with many from China, signed contracts of indenture, agreeing to work for five years or more in exchange for passage, wages, and sometimes a return ticket. Recruiters often misled them about conditions, and the work resembled slavery in its harshness. Yet many indentured workers stayed after their contracts ended, creating lasting South Asian communities across the world.'
      },
      questions: [
        {
          question: 'The development described in the passage was most directly caused by:',
          options: [
            'The abolition of slavery',
            'Indian independence from Britain',
            'The Columbian Exchange of the 1500s',
            'Rising demand for labor in Chinese factories'
          ],
          correct: 0,
          skill: 'causation',
          explanation: 'Plantation owners needed a new labor force once slavery ended in the British Empire.'
        },
        {
          question: 'The final sentence of the passage best supports which claim?',
          options: [
            'Indentured labor had no lasting effects',
            'Migration created lasting diasporic communities',
            'Most indentured workers returned home immediately',
            'Indentured labor from India ended slavery in the United States by providing a cheaper source of plantation workers'
          ],
          correct: 1,
          skill: 'claims',
          explanation: 'Many workers settled permanently, forming South Asian communities in Trinidad, Guyana, Fiji, Mauritius, and elsewhere.'
        },
        {
          question: 'Which of the following was another major migration pattern of the period 1750–1900?',
          options: [
            'Mass migration of Europeans to the Americas, often fleeing poverty or seeking land',
            'Mass migration of Americans to the Mughal Empire',
            'The forced resettlement of Indigenous peoples in the Andes under the Inca mitma system of colonization',
            'The Bantu migrations'
          ],
          correct: 0,
          skill: 'comparison',
          explanation: 'Tens of millions of Europeans, such as Irish and Italians, migrated to the Americas in the 1800s.'
        }
      ]
    },
    {
      unit: 6,
      source: {
        title: 'General Act of the Berlin Conference, 1885 (adapted)',
        attribution: 'Agreement signed by European powers and the United States',
        text:
          'Article 34: Any Power which henceforth takes possession of a tract of land on the coasts of the African continent shall notify the other Signatory Powers, in order to enable them, if need be, to make good any claims of their own.\nArticle 35: The Signatory Powers recognize the obligation to insure the establishment of authority in the regions occupied by them, sufficient to protect existing rights.'
      },
      questions: [
        {
          question: 'The provisions of the General Act most directly encouraged:',
          options: [
            'The rapid partition of Africa',
            'African states to unite against Europe',
            'The end of European involvement in Africa',
            'The spread of the Atlantic slave trade to East Africa as new plantations opened in the Americas'
          ],
          correct: 0,
          skill: 'causation',
          explanation: 'Requiring "effective occupation" pushed Europeans to claim and control territory quickly, intensifying the Scramble for Africa.'
        },
        {
          question: 'The source is most useful as evidence that:',
          options: [
            'African rulers took part in deciding the borders of Africa and signed the agreement alongside the European powers',
            'European powers sought to manage rivalries among themselves while dividing Africa',
            'The United States opposed imperialism in Africa',
            'Africa had already been fully colonized by 1885'
          ],
          correct: 1,
          skill: 'sourcing',
          explanation: 'No African states attended; the rules were designed to prevent war among Europeans competing for African land.'
        },
        {
          question: 'Which of the following made the European expansion described in the source possible?',
          options: [
            'Quinine, steamships, and machine guns',
            'The Columbian Exchange',
            'The decline of European industry',
            'Alliances with the Ottoman Empire that let Europeans move armies across North Africa into the interior'
          ],
          correct: 0,
          skill: 'context',
          explanation: 'Industrial technologies such as quinine against malaria, river steamers, and the Maxim gun made conquest of the African interior possible.'
        }
      ]
    },
    {
      unit: 6,
      questions: [
        {
          question: 'Which of the following was a direct result of the Sepoy Rebellion (1857) in India?',
          options: [
            'Indian independence',
            'Direct rule by the British Crown',
            'The Mughal Empire was restored',
            'France took control of India'
          ],
          correct: 1,
          skill: 'causation',
          explanation: 'After 1858 the British Crown governed India directly (the Raj), and the last Mughal emperor was exiled.'
        }
      ]
    },

    // Unit 7
    {
      unit: 7,
      source: {
        title: 'Benito Mussolini, "The Doctrine of Fascism," 1932 (adapted)',
        attribution: 'Article in the Italian Encyclopedia',
        text:
          'The foundation of Fascism is the conception of the State. Fascism conceives of the State as an absolute, in comparison with which all individuals or groups are relative. The Fascist State is a will to power and to empire. For Fascism, the growth of empire, that is to say the expansion of the nation, is an essential sign of vitality. Fascism rejects pacifism. War alone brings all human energy to its highest tension.'
      },
      questions: [
        {
          question: 'The ideas in the passage are best understood in the context of:',
          options: [
            'Economic crisis and political instability in Europe after World War I',
            'The Enlightenment\'s emphasis on individual rights, reason, and limits on the power of governments',
            'The decolonization of Africa',
            'The collapse of the Soviet Union'
          ],
          correct: 0,
          skill: 'context',
          explanation: 'Postwar disillusionment, economic troubles, and fear of communism helped fascist movements gain support.'
        },
        {
          question: 'Mussolini\'s ideas about empire most directly led to which action?',
          options: [
            'Italy\'s invasion of Ethiopia in 1935',
            'Italy\'s membership in NATO',
            'The partition of India',
            'The Berlin Conference'
          ],
          correct: 0,
          skill: 'causation',
          explanation: 'Mussolini sought a new Roman empire and invaded Ethiopia in 1935, defying the League of Nations.'
        },
        {
          question: 'Fascism as described in the passage most directly contradicts which earlier set of ideas?',
          options: [
            'Social Darwinism',
            'Classical liberalism',
            'Nationalism',
            'Militarism'
          ],
          correct: 1,
          skill: 'comparison',
          explanation: 'Fascism subordinated the individual entirely to the state, rejecting liberal ideas of natural rights and limited government.'
        }
      ]
    },
    {
      unit: 7,
      questions: [
        {
          question: 'Stalin\'s Five-Year Plans in the Soviet Union were primarily intended to:',
          options: [
            'Rapidly industrialize the country under state control',
            'Restore private ownership of land',
            'Reduce the size of the Soviet military',
            'Open the Soviet economy to foreign investment'
          ],
          correct: 0,
          skill: 'context',
          explanation: 'The plans set production targets for heavy industry, paired with forced collectivization of agriculture.'
        },
        {
          question: 'Which of the following best explains why World War I is called a "total war"?',
          options: [
            'It was fought only by professional armies',
            'Whole societies were mobilized for war',
            'It involved every country in the world',
            'It ended with total victory for one side within months, after which the losing countries were completely occupied'
          ],
          correct: 1,
          skill: 'claims',
          explanation: 'States directed industry, rationed goods, used propaganda, and brought women into the workforce to support the war.'
        }
      ]
    },

    // Unit 8
    {
      unit: 8,
      source: {
        title: 'Kwame Nkrumah, speech on Ghana\'s independence, Accra, March 6, 1957 (adapted)',
        attribution: 'Address by Ghana\'s first prime minister',
        text:
          'At long last the battle has ended! And thus Ghana, your beloved country, is free forever. We have won the battle and we again rededicate ourselves to the struggle to emancipate other countries in Africa, for our independence is meaningless unless it is linked up with the total liberation of the African continent. We are going to see that we create our own African personality and identity.'
      },
      questions: [
        {
          question: 'Ghana\'s independence was achieved primarily through:',
          options: [
            'A long guerrilla war against French settlers that ended with a UN-supervised ceasefire',
            'Mass political organizing, strikes, and negotiation with Britain',
            'Soviet military intervention',
            'A UN mandate after World War II'
          ],
          correct: 1,
          skill: 'context',
          explanation: 'Nkrumah\'s Convention People\'s Party used mass mobilization and "positive action" (strikes, boycotts) and won elections leading to negotiated independence.'
        },
        {
          question: 'Nkrumah\'s statement about the "total liberation of the African continent" most directly reflects:',
          options: [
            'Pan-Africanism',
            'Social Darwinism',
            'Mercantilism',
            'Neo-Confucianism'
          ],
          correct: 0,
          skill: 'claims',
          explanation: 'Pan-Africanism called for unity and liberation across Africa; Nkrumah later helped found the Organization of African Unity.'
        },
        {
          question: 'Ghana\'s path to independence differed most from that of Algeria in that Ghana\'s:',
          options: [
            'Was achieved largely without a war of independence',
            'Involved a large European settler population that resisted independence',
            'Was led by communist guerrillas',
            'Occurred before World War I'
          ],
          correct: 0,
          skill: 'comparison',
          explanation: 'Algeria, with a large French settler population, won independence only after a brutal war (1954–1962).'
        }
      ]
    },
    {
      unit: 8,
      questions: [
        {
          question: 'The Cuban Missile Crisis (1962) is best understood as an example of:',
          options: [
            'Cold War tensions that brought the superpowers close to nuclear war',
            'Decolonization in Africa',
            'The Non-Aligned Movement, as Cuba declared that it would not take sides between the U.S. and the USSR',
            'The collapse of the Soviet Union'
          ],
          correct: 0,
          skill: 'context',
          explanation: 'Soviet missiles placed in Cuba led to a tense standoff with the United States that ended in their removal.'
        },
        {
          question: 'Which of the following was a major goal of the Chinese Communist Party\'s land reform after 1949?',
          options: [
            'Returning land to the Qing nobility',
            'Redistributing land from landlords to peasants',
            'Selling farmland to foreign corporations',
            'Ending all agriculture in favor of industry'
          ],
          correct: 1,
          skill: 'context',
          explanation: 'Land was seized from landlords and given to peasants, often violently, before later collectivization.'
        }
      ]
    },

    // Unit 9
    {
      unit: 9,
      source: {
        title: 'Rachel Carson, American biologist, Silent Spring, 1962 (adapted)',
        attribution: 'Book on the effects of pesticides',
        text:
          'For the first time in the history of the world, every human being is now subjected to contact with dangerous chemicals, from the moment of conception until death. In less than two decades of their use, synthetic pesticides have been so thoroughly distributed throughout the animate and inanimate world that they occur virtually everywhere. They have been found in fish in remote mountain lakes, in earthworms burrowing in soil, in the eggs of birds, and in man himself.'
      },
      questions: [
        {
          question: 'Carson\'s book most directly contributed to:',
          options: [
            'The growth of the modern environmental movement',
            'The start of the Green Revolution, which aimed to reduce farmers\' use of chemical pesticides',
            'The spread of the Spanish flu',
            'Decolonization in Asia'
          ],
          correct: 0,
          skill: 'causation',
          explanation: 'Silent Spring helped launch modern environmentalism and led to restrictions on DDT.'
        },
        {
          question: 'The "synthetic pesticides" Carson describes were also a key part of which development?',
          options: [
            'The Industrial Revolution of the 1700s',
            'The Green Revolution in agriculture',
            'The Columbian Exchange',
            'The Neolithic Revolution'
          ],
          correct: 1,
          skill: 'context',
          explanation: 'The Green Revolution combined high-yield seeds with chemical fertilizers and pesticides to raise harvests.'
        },
        {
          question: 'Carson\'s concerns are most similar to which later global environmental issue?',
          options: [
            'Debates over climate change',
            'The spread of smallpox in the Americas',
            'The development of the steam engine',
            'The construction of the Suez Canal, which linked the Mediterranean and Red Seas and changed marine life'
          ],
          correct: 0,
          skill: 'comparison',
          explanation: 'Both concern human-made pollutants spreading worldwide and harming ecosystems and health.'
        }
      ]
    },
    {
      unit: 9,
      questions: [
        {
          question: 'Which of the following most contributed to economic globalization after 1970?',
          options: [
            'Containerized shipping, the internet, and the reduction of trade barriers',
            'The revival of mercantilism',
            'The collapse of world trade',
            'The spread of feudalism'
          ],
          correct: 0,
          skill: 'causation',
          explanation: 'Cheaper shipping, faster communication, and free-trade agreements linked economies more closely than ever.'
        },
        {
          question: 'The anti-apartheid movement in South Africa is best understood as part of a broader post-1945 trend of:',
          options: [
            'Movements demanding equal rights and an end to racial discrimination',
            'Expansion of European colonial empires in southern Africa after the end of the Second World War',
            'Revival of absolute monarchy',
            'Growth of Social Darwinism'
          ],
          correct: 0,
          skill: 'context',
          explanation: 'Like the U.S. civil rights movement, it challenged legal racial discrimination and succeeded in ending apartheid by 1994.'
        }
      ]
    }
  ],

  saqs: [
    {
      id: 't1-saq1',
      unit: 2,
      type: 'SAQ',
      stimulus: {
        title: 'Practice passage on Indian Ocean merchant communities',
        attribution: 'Secondary source written for practice, in the style of a modern historian',
        text:
          'No single empire controlled the Indian Ocean before 1500. Instead, its trade was carried by merchant communities who settled in each other\'s ports: Gujarati and Tamil traders in Malacca, Arab and Persian merchants on the Swahili coast, Chinese families in Java. These diasporic communities married locally, learned local languages, and built mosques and temples, becoming cultural go-betweens. The monsoon winds, which forced sailors to wait months in foreign ports for the wind to change, made such settlement almost unavoidable.'
      },
      prompt:
        '(a) Identify ONE claim the author makes about Indian Ocean trade before 1500. (b) Explain ONE way the monsoon winds affected Indian Ocean trade, as described in the passage. (c) Explain ONE way diasporic merchant communities contributed to cultural exchange in the period 1200–1450.',
      guidance:
        'Strong answers quote or paraphrase a specific claim (no single empire controlled the trade; merchant communities carried it), connect the monsoons to long stays in port, and give a concrete example of cultural exchange, such as the spread of Islam to Southeast Asia (Malacca, Indonesia) or the Swahili language and culture.',
      rubric: [
        { description: 'Identify a claim from the passage (no single empire; merchant communities)', keywords: [['empire', 'merchant', 'communit', 'diaspor', 'settled']] },
        { description: 'Explain the monsoon\'s effect (seasonal winds, waiting in port)', keywords: [['monsoon', 'wind', 'season'], ['wait', 'month', 'settle', 'stay', 'predict', 'schedul']] },
        { description: 'Give a specific example of cultural exchange', keywords: [['islam', 'swahili', 'malacca', 'hindu', 'buddhis', 'mosque', 'temple', 'language', 'indonesia', 'java']] },
        { description: 'Connect merchants to spreading culture', keywords: [['spread', 'marri', 'convert', 'diffus', 'blend', 'exchange', 'syncret']] }
      ]
    },
    {
      id: 't1-saq2',
      unit: 6,
      type: 'SAQ',
      stimulus: {
        title: 'Dadabhai Naoroji, Indian economist and politician, Poverty and Un-British Rule in India, 1901 (adapted)',
        attribution: 'Book by an early leader of the Indian National Congress',
        text:
          'The British rule in India is a continuous and ever-increasing drain on India\'s wealth. Every year, millions of pounds flow from India to England in the salaries and pensions of British officials, in profits sent home, and in charges for the army and the debt. India is thus bled while England grows rich. The British nation, which claims to rule in justice, must see that this is un-British, and that India must have a fair share in her own government.'
      },
      prompt:
        '(a) Identify ONE argument Naoroji makes about British rule in India. (b) Explain ONE way the historical situation in which Naoroji wrote shaped his argument. (c) Explain ONE way Indian nationalism developed in the period 1900–1947.',
      guidance:
        'Strong answers name the "drain theory" (wealth flowing from India to Britain), place Naoroji in context (the Indian National Congress, famines, British economic policies such as de-industrialization of Indian textiles), and trace later nationalism with specifics: Gandhi, non-cooperation, the Salt March, Quit India, or the Muslim League.',
      rubric: [
        { description: 'Identify the drain-of-wealth argument', keywords: [['drain', 'wealth', 'money', 'pounds', 'bled', 'profit', 'econom']] },
        { description: 'Use historical situation (Congress, famine, colonial economy)', keywords: [['congress', 'famine', 'textile', 'cotton', 'raj', 'east india', 'tax', 'colonial']] },
        { description: 'Name a later nationalist leader or movement', keywords: [['gandhi', 'nehru', 'salt march', 'non-cooperation', 'quit india', 'muslim league', 'jinnah', 'civil disobedience', 'swadeshi']] },
        { description: 'Explain how nationalism developed (mass movement, nonviolence)', keywords: [['nonviolen', 'mass', 'boycott', 'protest', 'independence', 'self-rule', 'swaraj']] }
      ]
    },
    {
      id: 't1-saq3',
      unit: 4,
      type: 'SAQ',
      prompt:
        '(a) Identify ONE way Portugal built its empire in the period 1450–1750. (b) Explain ONE difference between the Portuguese and Spanish empires in the period 1450–1750. (c) Explain ONE way Indigenous or African peoples resisted European expansion in the period 1450–1750.',
      guidance:
        'Strong answers describe Portugal\'s trading-post empire (Goa, Malacca, Hormuz, cartaz passes) or Brazil\'s sugar plantations, contrast it with Spain\'s large territorial conquests and silver mining in the Americas, and give a specific act of resistance: the Pueblo Revolt (1680), maroon communities in Brazil (Palmares), or Queen Nzinga of Ndongo.',
      rubric: [
        { description: 'Identify a Portuguese method (trading posts, naval power, Brazil)', keywords: [['trading post', 'goa', 'malacca', 'hormuz', 'fort', 'navy', 'naval', 'cartaz', 'brazil', 'caravel']] },
        { description: 'Contrast with Spain (territorial conquest, silver, Americas)', keywords: [['spain', 'spanish'], ['silver', 'conquer', 'conquest', 'territor', 'aztec', 'inca', 'potosi', 'land']] },
        { description: 'Name a specific act of resistance', keywords: [['pueblo', 'palmares', 'maroon', 'nzinga', 'tupac amaru', 'revolt', 'rebellion']] },
        { description: 'Explain the resistance\'s cause or effect', keywords: [['because', 'resist', 'forced', 'religio', 'labor', 'result', 'led to']] }
      ]
    },
    {
      id: 't1-saq4',
      unit: 7,
      type: 'SAQ',
      prompt:
        '(a) Identify ONE way European colonies contributed to World War I. (b) Explain ONE way World War I affected nationalist movements in colonized regions. (c) Explain ONE way the peace settlements after World War I redrew political boundaries outside Europe.',
      guidance:
        'Strong answers give specifics: Indian and African soldiers and laborers, raw materials from colonies; broken promises of self-rule fueling nationalism (India, Egypt\'s 1919 revolution, China\'s May Fourth Movement after Shandong went to Japan); and the mandate system that divided Ottoman lands among Britain and France (Syria, Iraq, Palestine).',
      rubric: [
        { description: 'Identify a colonial contribution (soldiers, laborers, resources)', keywords: [['soldier', 'troops', 'sepoy', 'labor', 'raw material', 'resource', 'army']] },
        { description: 'Explain growing nationalism after the war', keywords: [['nationalis', 'self-determination', 'promise', 'independence', 'may fourth', 'wilson', 'gandhi', 'egypt']] },
        { description: 'Identify the mandate system or new boundaries', keywords: [['mandate', 'ottoman', 'syria', 'iraq', 'palestine', 'lebanon', 'jordan', 'sykes-picot', 'shandong']] },
        { description: 'Connect to Britain/France control or League of Nations', keywords: [['britain', 'british', 'france', 'french', 'league of nations']] }
      ]
    }
  ],

  dbq: {
    id: 't1-dbq',
    unit: 4,
    title: 'The Columbian Exchange',
    prompt:
      'Evaluate the extent to which the Columbian Exchange transformed societies in the Americas and Afro-Eurasia in the period 1492–1750.',
    contextHint:
      'Possible context: before 1492 the Eastern and Western Hemispheres had developed separately, with different crops, animals, and diseases; Iberian states sought new routes to Asian trade, and the Reconquista had just ended in 1492.',
    outsideEvidence: [
      'Spanish silver flowing to Ming China, which required taxes paid in silver',
      'The Pueblo Revolt (1680) against Spanish rule',
      'Maize and cassava becoming staple crops in parts of Africa',
      'The encomienda system',
      'Sugar plantations in Brazil and the Caribbean'
    ],
    documents: [
      {
        source: 'Christopher Columbus, journal of his first voyage, October 1492 (adapted)',
        text:
          'They are very gentle and do not know what evil is; they do not kill or steal. They have no iron, and they bear no arms, nor know them. They would make fine servants. With fifty men they could all be subjected and made to do whatever one wishes. I shall take six of them to Your Highnesses so that they may learn to speak.',
        sourcing: 'Purpose: Columbus wrote for the Spanish monarchs who funded him, so he stressed how easily the land and people could be controlled and exploited.'
      },
      {
        source: 'Nahua (Aztec) account of the smallpox epidemic of 1520, recorded in the Florentine Codex compiled by Bernardino de Sahagún, c. 1570s (adapted)',
        text:
          'Before the Spaniards appeared to us, first an epidemic broke out, a sickness of pustules. It spread over the people as great destruction. Some it quite covered; on all parts of the face, head, and chest. Many died of it. They could not walk; they lay in their homes. And very many starved; there was no one to care for anyone.',
        sourcing: 'Point of view: an Indigenous account of the disaster, recorded decades later with a Spanish friar, showing how disease devastated Nahua society.'
      },
      {
        source: 'Estimated population of central Mexico, by historians Sherburne Cook and Woodrow Borah, 1960s (rounded)',
        text: '1518: about 25 million\n1548: about 6 million\n1568: about 2.6 million\n1605: about 1 million',
        sourcing: 'Historical situation: modern estimates based on Spanish tribute records; exact numbers are debated, but every estimate shows a catastrophic decline.'
      },
      {
        source: 'Antonio Vázquez de Espinosa, Spanish friar, describing the silver mines of Potosí, c. 1620 (adapted)',
        text:
          'By order of the King, the mine owners on this great mountain have the right to the mita of 13,300 Indians, who are sent from the provinces to work in the mines. Many of the Indians bring their wives and children, and it takes them two months to make the journey. The work is hard; inside the mines it is completely dark, and the air is foul. Each year the silver mined here is carried in great quantities to Spain.',
        sourcing: 'Point of view: a Spanish priest who traveled widely in the Americas and was troubled by the treatment of Indigenous workers.'
      },
      {
        source: 'José de Acosta, Spanish Jesuit missionary, Natural and Moral History of the Indies, 1590 (adapted)',
        text:
          'Cattle have multiplied so greatly in New Spain and in Peru that there are men who own forty or fifty thousand head. Horses too have multiplied, and wild herds roam the plains. Wheat, grapes, and oranges from Spain now grow in many places. In exchange, the maize and potatoes of the Indies are carried to Spain and beyond.',
        sourcing: 'Purpose: written to inform European readers about the natural world of the Americas, showing exchange in both directions.'
      },
      {
        source: 'Xu Guangqi, Chinese scholar-official, Complete Treatise on Agriculture, 1639 (adapted)',
        text:
          'The sweet potato, brought from overseas, yields many times more than grain on the same land. It grows on sandy soil and hillsides where rice will not grow, and it is not easily harmed by drought or locusts. In years of famine it can save the lives of the people. Every district should plant it.',
        sourcing: 'Purpose: a Ming official promoting American crops to prevent famine, showing how the exchange reached East Asia and supported population growth.'
      },
      {
        source: 'King Afonso I of Kongo, letter to King João III of Portugal, 1526 (adapted)',
        text:
          'Each day the traders are kidnapping our people, children of this country, sons of our nobles and vassals, even people of our own family. So great is this corruption that our country is being completely depopulated. We need from your kingdom only priests and people to teach in schools, and no other goods. It is our will that in these kingdoms there should not be any trade in slaves.',
        sourcing: 'Point of view: a Christian African king allied with Portugal, protesting the slave trade that supplied labor for Atlantic plantations.'
      }
    ]
  },

  leqs: [
    {
      id: 't1-leq2',
      unit: 2,
      type: 'LEQ',
      prompt:
        'Develop an argument that evaluates the extent to which trade networks led to cultural diffusion in Afro-Eurasia in the period 1200–1450.',
      guidance:
        'Strong essays use evidence from more than one network: the Silk Roads (Mongol-era exchange of technology and ideas), the Indian Ocean (Islam spreading to Southeast Asia and the Swahili coast), and the trans-Saharan routes (Islam in Mali, Timbuktu\'s scholarship). Complexity can come from showing limits: local cultures adapted rather than replaced (syncretism), or the Black Death spread along the same routes.',
      rubric: [
        { description: 'Thesis that evaluates extent', keywords: [['extent', 'largely', 'significantly', 'limited', 'although', 'while', 'partially']] },
        { description: 'Evidence from the Silk Roads or Mongols', keywords: [['silk road', 'mongol', 'pax mongolica', 'marco polo', 'gunpowder', 'paper', 'printing']] },
        { description: 'Evidence from the Indian Ocean', keywords: [['indian ocean', 'swahili', 'malacca', 'monsoon', 'zheng he', 'dhow', 'gujarat']] },
        { description: 'Evidence from trans-Saharan trade', keywords: [['sahara', 'mali', 'mansa musa', 'timbuktu', 'caravan', 'camel']] },
        { description: 'Complexity: syncretism, limits, or disease', keywords: [['syncret', 'blend', 'adapt', 'black death', 'plague', 'however', 'limit']] }
      ]
    },
    {
      id: 't1-leq3',
      unit: 4,
      type: 'LEQ',
      prompt:
        'Develop an argument that evaluates the extent to which the Atlantic slave trade transformed West and Central African societies in the period 1450–1850.',
      guidance:
        'Strong essays show both change and continuity: depopulation and gender imbalance; the rise of states that profited from the trade (Dahomey, Asante) and the destabilization of others (Kongo); the spread of firearms; the African diaspora in the Americas. Continuity: many inland societies kept their political and religious traditions, and trans-Saharan trade continued.',
      rubric: [
        { description: 'Thesis that evaluates extent', keywords: [['extent', 'largely', 'significantly', 'limited', 'although', 'while', 'partially']] },
        { description: 'Name a state affected by the trade', keywords: [['dahomey', 'asante', 'ashanti', 'kongo', 'oyo', 'benin', 'ndongo']] },
        { description: 'Explain demographic or social effects', keywords: [['depopulat', 'population', 'gender', 'women', 'men', 'labor']] },
        { description: 'Explain political or economic effects (guns, wealth, warfare)', keywords: [['gun', 'firearm', 'weapon', 'war', 'wealth', 'elite', 'trade goods']] },
        { description: 'Complexity: continuity or variation across regions', keywords: [['continu', 'however', 'not all', 'interior', 'trans-saharan', 'tradition', 'varied']] }
      ]
    },
    {
      id: 't1-leq4',
      unit: 7,
      type: 'LEQ',
      prompt:
        'Develop an argument that evaluates the extent to which nationalism caused the collapse of empires in the period 1900–1950.',
      guidance:
        'Strong essays weigh nationalism against other causes: World War I (collapse of the Ottoman, Austro-Hungarian, and Russian empires), economic strain, and World War II\'s exhaustion of Britain and France. Evidence might include Serbian and Arab nationalism, the Young Turks, the Chinese Revolution of 1911, and the Indian independence movement.',
      rubric: [
        { description: 'Thesis that evaluates extent', keywords: [['extent', 'largely', 'significantly', 'limited', 'although', 'while', 'partially']] },
        { description: 'Evidence of nationalism (specific movement)', keywords: [['serbia', 'arab', 'young turk', 'gandhi', 'indian national congress', 'sun yat-sen', '1911', 'kemal', 'ataturk']] },
        { description: 'Name a collapsed empire', keywords: [['ottoman', 'austro', 'austria-hungary', 'russian empire', 'qing', 'british empire', 'romanov']] },
        { description: 'Weigh another cause (war, economics)', keywords: [['world war', 'war', 'depression', 'debt', 'econom', 'revolution']] },
        { description: 'Complexity: multiple causes or continuity', keywords: [['however', 'also', 'combin', 'multiple', 'continu', 'mandate']] }
      ]
    }
  ]
};

export default test1;
