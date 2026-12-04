// AP World History: Modern - Document-Based Questions.
// Each DBQ has 7 documents (excerpted and adapted) and is scored with the
// AP 7-point DBQ rubric via student self-assessment.

export const DBQ_RUBRIC = [
  {
    id: "thesis",
    label: "A. Thesis / Claim",
    max: 1,
    levels: [
      "No defensible thesis, or it only restates the prompt.",
      "Makes a historically defensible claim that establishes a line of reasoning (in the intro or conclusion)."
    ]
  },
  {
    id: "context",
    label: "B. Contextualization",
    max: 1,
    levels: [
      "No context, or only a phrase or reference.",
      "Describes a broader historical context relevant to the prompt (events before, during, or continuing after the period)."
    ]
  },
  {
    id: "docs",
    label: "C. Evidence from the Documents",
    max: 2,
    levels: [
      "Uses the content of fewer than three documents.",
      "Accurately describes the content of at least THREE documents to address the topic.",
      "Uses the content of at least FOUR documents to SUPPORT an argument in response to the prompt."
    ]
  },
  {
    id: "outside",
    label: "C. Evidence Beyond the Documents",
    max: 1,
    levels: [
      "No specific outside evidence.",
      "Uses at least one additional, specific piece of evidence not found in the documents that is relevant to the argument."
    ]
  },
  {
    id: "sourcing",
    label: "D. Sourcing (HIPP)",
    max: 1,
    levels: [
      "Little or no sourcing.",
      "For at least TWO documents, explains how or why the Historical situation, Intended audience, Purpose, or Point of view is relevant to the argument."
    ]
  },
  {
    id: "complexity",
    label: "D. Complexity",
    max: 1,
    levels: [
      "Argument does not show complex understanding.",
      "Demonstrates a complex understanding, such as explaining nuance, multiple perspectives, both similarity and difference, or connections across periods, using evidence throughout."
    ]
  }
];

export const DBQ_MAX = DBQ_RUBRIC.reduce((sum, r) => sum + r.max, 0);

export const dbqs = [
  {
    id: "dbq-revolutions",
    unit: 5,
    title: "Enlightenment and the Atlantic Revolutions",
    prompt:
      "Evaluate the extent to which Enlightenment ideas shaped revolutionary movements in the Atlantic world in the period 1750–1830.",
    contextHint:
      "Possible context: the Scientific Revolution and Enlightenment thinkers (Locke, Rousseau, Montesquieu), absolutist monarchy, mercantilist colonial systems, and the Seven Years' War's debts that led to new taxes.",
    outsideEvidence: [
      "Locke's Two Treatises of Government (natural rights, consent)",
      "The Reign of Terror and Napoleon's rise",
      "Mary Wollstonecraft's A Vindication of the Rights of Woman (1792)",
      "Creole resentment of peninsulare privilege under the Bourbon Reforms",
      "Napoleon's 1808 invasion of Spain weakening royal authority in the Americas"
    ],
    documents: [
      {
        source: "Declaration of Independence, Continental Congress, British North America, 1776",
        text:
          "We hold these truths to be self-evident, that all men are created equal, that they are endowed by their Creator with certain unalienable Rights, that among these are Life, Liberty and the pursuit of Happiness. That to secure these rights, Governments are instituted among Men, deriving their just powers from the consent of the governed.",
        sourcing: "Purpose: justify rebellion to colonists and to potential foreign allies such as France, framing it in universal Enlightenment terms."
      },
      {
        source: "Abbé Emmanuel-Joseph Sieyès, French clergyman, pamphlet \"What Is the Third Estate?\", January 1789",
        text:
          "What is the Third Estate? Everything. What has it been until now in the political order? Nothing. What does it ask? To become something.",
        sourcing: "Historical situation: written as Louis XVI called the Estates-General to address France's debt crisis."
      },
      {
        source: "Declaration of the Rights of Man and of the Citizen, National Assembly of France, 1789",
        text:
          "Article 1. Men are born and remain free and equal in rights. Article 6. Law is the expression of the general will. Every citizen has a right to participate personally, or through his representative, in its formation.",
        sourcing: "Point of view: written by Third Estate deputies, many of them propertied men, and its 'men' did not, in practice, include women."
      },
      {
        source: "Olympe de Gouges, French playwright, Declaration of the Rights of Woman and of the Female Citizen, 1791",
        text:
          "Article 1. Woman is born free and lives equal to man in her rights. ... Woman, wake up; the tocsin of reason is being heard throughout the whole universe; discover your rights.",
        sourcing: "Purpose: mirrors Doc 3 to expose its exclusion of women. De Gouges was executed during the Terror in 1793."
      },
      {
        source: "Constitution of Saint-Domingue, issued under Toussaint L'Ouverture, 1801",
        text:
          "Article 3. There can be no slaves on this territory; servitude is therein forever abolished. All men are born, live and die free and French.",
        sourcing: "Historical situation: issued after a decade of revolt by enslaved people. Note the claim to remain 'French' while governing autonomously."
      },
      {
        source: "Simón Bolívar, Creole revolutionary leader, \"Jamaica Letter,\" 1815 (adapted)",
        text:
          "We are neither Indian nor European, but a species midway between the legitimate proprietors of this country and the Spanish usurpers. ... We were deprived even of an active tyranny, since we were not permitted to exercise its functions; we were never viceroys or governors, except in the rarest of instances.",
        sourcing: "Point of view: a Creole elite angry at exclusion from colonial office, so his grievance is about political power as much as universal rights."
      },
      {
        source: "Miguel Hidalgo, Creole priest, call to revolt in Dolores, New Spain, 1810, as recalled by witnesses (versions vary)",
        text:
          "Long live religion! Long live our most holy Mother of Guadalupe! Long live Ferdinand VII! Death to bad government!",
        sourcing: "Point of view: appeals to Catholic faith and loyalty to the Spanish king rather than Enlightenment ideas, which complicates the argument."
      }
    ]
  },
  {
    id: "dbq-industrial-workers",
    unit: 5,
    title: "Industrialization and Workers",
    prompt:
      "Evaluate the extent to which industrialization improved the lives of workers in the period 1750–1900.",
    contextHint:
      "Possible context: the Agricultural Revolution and enclosure pushing rural laborers into cities, Britain's coal and capital advantages, and the spread of factories from textiles to iron and railroads.",
    outsideEvidence: [
      "The Chartist movement and expansion of male suffrage in Britain",
      "Growth of labor unions and strikes",
      "Rising real wages and cheaper consumer goods in late-1800s Britain",
      "Urban cholera epidemics and public sanitation reforms",
      "Meiji Japan's silk mills relying on young female workers"
    ],
    documents: [
      {
        source: "Andrew Ure, Scottish chemist and economist, The Philosophy of Manufactures, 1835 (adapted)",
        text:
          "I have visited many factories, both in Manchester and the surrounding districts, and I never saw a single instance of corporal punishment inflicted on a child. The children seemed to be always cheerful and alert, taking pleasure in the light play of their muscles.",
        sourcing: "Point of view: a defender of factory owners writing against reformers, so he has a reason to present conditions favorably."
      },
      {
        source: "Elizabeth Bentley, textile mill worker, testimony to the Sadler Committee, British Parliament, 1832 (adapted)",
        text:
          "Q: What age were you when you began to work in a mill? A: I was six years old. Q: What were your hours of labor? A: From five in the morning till nine at night, when they were busy. Q: What happened if you were late? A: We were beaten with a strap. Q: Are you deformed now as a result of this labor? A: Yes, I am.",
        sourcing: "Purpose: gathered by a reformer to win support for limiting child labor, so the witnesses chosen likely show the worst conditions."
      },
      {
        source: "Friedrich Engels, German industrialist's son, The Condition of the Working Class in England, 1845 (adapted)",
        text:
          "The cottages are old, dirty, and of the smallest sort, the streets uneven, fallen into ruts and in part without drains or pavement. Masses of refuse, offal, and sickening filth lie among standing pools in all directions; the atmosphere is poisoned by the effluvia from these.",
        sourcing: "Point of view: a socialist critic of capitalism who later co-wrote The Communist Manifesto."
      },
      {
        source: "Summary of the Factory Act, British Parliament, 1833",
        text:
          "No child under nine years of age may be employed in textile mills. Children aged nine to thirteen may not work more than nine hours a day. Children must receive two hours of schooling each day. Government inspectors are appointed to enforce the act.",
        sourcing: "Historical situation: passed after the Sadler Committee. It shows government reform responding to industrial abuses."
      },
      {
        source: "Karl Marx and Friedrich Engels, The Communist Manifesto, 1848",
        text:
          "The history of all hitherto existing society is the history of class struggles. ... The proletarians have nothing to lose but their chains. They have a world to win. Working men of all countries, unite!",
        sourcing: "Purpose: a political call to revolution, published in a year of revolutions across Europe."
      },
      {
        source: "Samuel Smiles, Scottish writer, Self-Help, 1859",
        text:
          "Heaven helps those who help themselves is a well-tried maxim. ... The spirit of self-help is the root of all genuine growth in the individual; and, exhibited in the lives of many, it constitutes the true source of national vigour and strength.",
        sourcing: "Point of view: a middle-class liberal who saw individual effort, not collective action, as the path to improvement."
      },
      {
        source: "Pope Leo XIII, encyclical Rerum Novarum (\"On the Condition of Labor\"), 1891 (adapted)",
        text:
          "Let the working man and the employer make free agreements. Yet there underlies a dictate of natural justice more ancient than any bargain: that wages ought not to be insufficient to support a frugal and well-behaved wage-earner. ... Workers' associations should be formed to help each member better his condition.",
        sourcing: "Purpose: the Catholic Church offering a middle path between laissez-faire capitalism and socialism."
      }
    ]
  },
  {
    id: "dbq-decolonization",
    unit: 8,
    title: "Causes of Decolonization",
    prompt:
      "Evaluate the relative importance of different factors that led to decolonization in the period 1900–1975.",
    contextHint:
      "Possible context: the late-1800s Scramble for Africa and colonial rule in Asia, colonial soldiers' service in two world wars, and the economic exhaustion of Britain and France after 1945.",
    outsideEvidence: [
      "Gandhi's Salt March (1930)",
      "The Algerian War of Independence (1954–1962)",
      "The Mau Mau uprising in Kenya",
      "The Suez Crisis (1956) revealing British and French weakness",
      "U.S. and Soviet pressure against European empires during the Cold War"
    ],
    documents: [
      {
        source: "Mohandas Gandhi, Indian nationalist leader, Hind Swaraj (Indian Home Rule), 1909",
        text:
          "Passive resistance is a method of securing rights by personal suffering; it is the reverse of resistance by arms. When I refuse to do a thing that is repugnant to my conscience, I use soul-force.",
        sourcing: "Point of view: written while Gandhi was organizing Indians against discriminatory laws in South Africa."
      },
      {
        source: "Atlantic Charter, joint declaration of U.S. President Franklin Roosevelt and British Prime Minister Winston Churchill, 1941",
        text:
          "They respect the right of all peoples to choose the form of government under which they will live; and they wish to see sovereign rights and self-government restored to those who have been forcibly deprived of them.",
        sourcing: "Historical situation: issued during WWII. Churchill later insisted it applied to Nazi-occupied Europe, not to the British Empire."
      },
      {
        source: "Ho Chi Minh, Vietnamese communist and nationalist leader, Declaration of Independence of the Democratic Republic of Vietnam, 1945",
        text:
          "\"All men are created equal. They are endowed by their Creator with certain unalienable rights.\" This immortal statement was made in the Declaration of Independence of the United States in 1776. ... Nevertheless, for more than eighty years, the French imperialists, abusing the standard of Liberty, Equality, and Fraternity, have violated our Fatherland and oppressed our fellow citizens.",
        sourcing: "Intended audience: the United States and the world. Quoting the U.S. Declaration was meant to win American support against France's return."
      },
      {
        source: "Final Communiqué of the Asian-African Conference, Bandung, Indonesia, 1955 (adapted)",
        text:
          "Colonialism in all its manifestations is an evil which should speedily be brought to an end. The subjection of peoples to alien subjugation, domination and exploitation constitutes a denial of fundamental human rights.",
        sourcing: "Historical situation: newly independent Asian and African states acting together, a forerunner of the Non-Aligned Movement."
      },
      {
        source: "Kwame Nkrumah, first prime minister of Ghana, independence speech, 1957",
        text:
          "At long last, the battle has ended! And thus Ghana, your beloved country, is free forever! ... Our independence is meaningless unless it is linked up with the total liberation of the African continent.",
        sourcing: "Purpose: celebrate the first sub-Saharan colony to win independence and inspire Pan-African movements elsewhere."
      },
      {
        source: "United Nations General Assembly, Resolution 1514, Declaration on the Granting of Independence to Colonial Countries and Peoples, 1960",
        text:
          "All peoples have the right to self-determination. ... Inadequacy of political, economic, social or educational preparedness should never serve as a pretext for delaying independence.",
        sourcing: "Historical situation: passed as newly independent states joined the UN, in the year 17 African countries became independent."
      },
      {
        source: "Frantz Fanon, Martinique-born psychiatrist who joined the Algerian independence movement, The Wretched of the Earth, 1961",
        text:
          "National liberation, national renaissance, the restoration of nationhood to the people, commonwealth: whatever may be the headings used or the new formulas introduced, decolonization is always a violent phenomenon.",
        sourcing: "Point of view: shaped by the brutal Algerian War. It contrasts sharply with Gandhi in Doc 1."
      }
    ]
  }
];

// Count distinct documents a response cites as "Doc 3", "Document 3", "(D3)", etc.
export function countCitedDocuments(text, docCount = 7) {
  const cited = new Set();
  const pattern = /\b(?:doc(?:ument)?s?\.?|d)\s*#?\s*(\d)\b/gi;
  let match;
  while ((match = pattern.exec(text)) !== null) {
    const n = parseInt(match[1], 10);
    if (n >= 1 && n <= docCount) cited.add(n);
  }
  return cited.size;
}

export function getDbq(id) {
  return dbqs.find(d => d.id === id) || null;
}

export default dbqs;
