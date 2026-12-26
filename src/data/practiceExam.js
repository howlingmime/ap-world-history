// Full-length practice exam modeled on the AP World History: Modern exam format:
//   Section I, Part A: 55 multiple-choice questions, 55 minutes (40% of score)
//   Section I, Part B: 3 short-answer questions, 40 minutes (20%)
//   Section II: 1 document-based question, 60 minutes (25%)
//   Section II: 1 long essay question, 40 minutes (15%)
// "Random Mix" exams are assembled from the app's question banks, so every attempt
// differs. Practice Tests 1-6 (src/data/exams/) are fixed exams with their own content.

import { questions } from './questions';
import { stimulusSets, shuffleOptions } from './stimulusSets';
import { writtenPrompts } from './writtenPrompts';
import { dbqs, DBQ_MAX } from './dbqs';
import { practiceTests } from './exams';

export { practiceTests };
export const RANDOM_TEST_ID = 'random';

export const SECTIONS = [
  {
    id: 'mcq',
    label: 'Section I, Part A: Multiple Choice',
    short: 'Multiple Choice',
    minutes: 55,
    weight: 40,
    directions:
      'Answer all 55 questions. Many questions are grouped with a source; read the source before answering. You can skip questions, flag them, and come back before you finish the section. Answers are not revealed until the end of the exam.'
  },
  {
    id: 'saq',
    label: 'Section I, Part B: Short Answer',
    short: 'Short Answer',
    minutes: 40,
    weight: 20,
    directions:
      'Answer Question 1 and Question 2. Then answer EITHER Question 3 or Question 4. Answer every part (a, b, c) in complete sentences with specific historical evidence. A thesis is not required.'
  },
  {
    id: 'dbq',
    label: 'Section II: Document-Based Question',
    short: 'DBQ',
    minutes: 60,
    weight: 25,
    directions:
      'Includes a suggested 15-minute reading period. Make a thesis, give context, use at least four documents to support your argument, add evidence beyond the documents, and explain the sourcing of at least two documents. Cite documents as "Doc 1", "Doc 2", etc.'
  },
  {
    id: 'leq',
    label: 'Section II: Long Essay',
    short: 'Long Essay',
    minutes: 40,
    weight: 15,
    directions:
      'Choose ONE of the three questions. Make a thesis that establishes a line of reasoning, give context, support your argument with specific evidence, and use historical reasoning (causation, comparison, or continuity and change).'
  }
];

// Questions per unit, following the College Board unit weightings (total 55)
export const MCQ_TARGETS = { 1: 5, 2: 5, 3: 7, 4: 8, 5: 8, 6: 7, 7: 5, 8: 5, 9: 5 };
export const MCQ_TOTAL = Object.values(MCQ_TARGETS).reduce((a, b) => a + b, 0);

export const SAQ_PARTS = ['a', 'b', 'c'];
export const SAQ_ANSWERED = 3;
export const SAQ_MAX = SAQ_ANSWERED * SAQ_PARTS.length;

export const LEQ_RUBRIC = [
  {
    id: 'thesis',
    label: 'A. Thesis / Claim',
    max: 1,
    levels: [
      'No defensible thesis, or it only restates the prompt.',
      'Makes a historically defensible claim that establishes a line of reasoning.'
    ]
  },
  {
    id: 'context',
    label: 'B. Contextualization',
    max: 1,
    levels: [
      'No context, or only a phrase or reference.',
      'Describes a broader historical context relevant to the prompt.'
    ]
  },
  {
    id: 'evidence',
    label: 'C. Evidence',
    max: 2,
    levels: [
      'No specific examples relevant to the topic.',
      'Gives at least TWO specific, relevant examples of historical evidence.',
      'Uses specific, relevant evidence to SUPPORT an argument in response to the prompt.'
    ]
  },
  {
    id: 'reasoning',
    label: 'D. Analysis and Reasoning',
    max: 2,
    levels: [
      'No historical reasoning used to frame the argument.',
      'Uses historical reasoning (causation, comparison, or continuity and change) to frame or structure the argument.',
      'Demonstrates a complex understanding, such as nuance, multiple perspectives, or both change and continuity, using evidence throughout.'
    ]
  }
];
export const LEQ_MAX = LEQ_RUBRIC.reduce((sum, r) => sum + r.max, 0);

const shuffle = (arr) => {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};

// Pick whole source sets first (they keep their questions together), then fill
// each unit's quota with standalone questions. Units stay in chronological order;
// within a unit, sets and standalone questions are mixed.
function buildMcq() {
  const items = [];
  Object.entries(MCQ_TARGETS).forEach(([unitKey, target]) => {
    const unit = Number(unitKey);
    const groups = [];
    let count = 0;

    shuffle(stimulusSets.filter(s => s.unit === unit)).forEach(set => {
      if (count + set.questions.length > target) return;
      count += set.questions.length;
      groups.push(
        set.questions.map((q, i) => ({
          ...shuffleOptions(q),
          key: `${set.id}-${i}`,
          unit,
          stimulus: set.source,
          setIndex: i,
          setSize: set.questions.length
        }))
      );
    });

    shuffle(questions.filter(q => q.unit === unit))
      .slice(0, target - count)
      .forEach(q => groups.push([{ ...shuffleOptions(q), key: `q-${q.id}`, unit }]));

    shuffle(groups).forEach(group => items.push(...group));
  });
  return items;
}

// Pick one LEQ from each period band, like the real exam's three options
function buildLeqOptions() {
  const leqs = writtenPrompts.filter(p => p.type === 'LEQ');
  const bands = [[1, 4], [3, 6], [5, 9]];
  const chosen = [];
  bands.forEach(([lo, hi]) => {
    const pick = shuffle(leqs.filter(p => p.unit >= lo && p.unit <= hi && !chosen.includes(p)))[0];
    if (pick) chosen.push(pick);
  });
  return chosen.sort((a, b) => a.unit - b.unit);
}

// The exam carries its own prompt and DBQ objects, so saved exams stay
// self-contained and fixed tests can use content outside the shared banks.
function packExam({ testId, title, mcq, saqs, dbq, leqs }) {
  return {
    testId,
    title,
    mcq,
    saqIds: saqs.map(p => p.id), // answer the first two, then the third OR fourth
    leqIds: leqs.map(p => p.id),
    dbqId: dbq.id,
    dbq,
    prompts: Object.fromEntries([...saqs, ...leqs].map(p => [p.id, p]))
  };
}

function buildFixedExam(test) {
  const mcq = [];
  test.mcq.forEach((group, g) => {
    group.questions.forEach((q, i) => {
      const item = { ...shuffleOptions(q), key: `${test.id}-${g}-${i}`, unit: group.unit };
      if (group.source) {
        Object.assign(item, { stimulus: group.source, setIndex: i, setSize: group.questions.length });
      }
      mcq.push(item);
    });
  });
  return packExam({ testId: test.id, title: test.title, mcq, saqs: test.saqs, dbq: test.dbq, leqs: test.leqs });
}

export function buildExam(testId = RANDOM_TEST_ID) {
  const test = practiceTests.find(t => t.id === testId);
  if (test) return buildFixedExam(test);

  return packExam({
    testId: RANDOM_TEST_ID,
    title: 'Random Mix',
    mcq: buildMcq(),
    saqs: shuffle(writtenPrompts.filter(p => p.type === 'SAQ')).slice(0, 4).sort((a, b) => a.unit - b.unit),
    dbq: shuffle(dbqs)[0],
    leqs: buildLeqOptions()
  });
}

export function getPrompt(exam, id) {
  return exam.prompts[id] || null;
}

// "(a) Identify... (b) Explain... (c) Explain..." -> { a: "Identify...", ... }
export function splitSaqParts(promptText) {
  const parts = {};
  const pieces = promptText.split(/\(([abc])\)\s*/);
  for (let i = 1; i < pieces.length; i += 2) {
    parts[pieces[i]] = pieces[i + 1].trim();
  }
  return parts;
}

// The SAQs the student actually answered: Q1, Q2, and their choice of Q3 or Q4
export function answeredSaqIds(exam, saqChoice) {
  return [exam.saqIds[0], exam.saqIds[1], exam.saqIds[saqChoice]];
}

// Approximate composite-to-AP cut scores. The College Board does not publish
// exact cuts and they shift each year, so this is an estimate.
const AP_CUTS = [
  { score: 5, min: 70 },
  { score: 4, min: 56 },
  { score: 3, min: 42 },
  { score: 2, min: 28 }
];

export function computeResults({ mcqCorrect, saqPoints, dbqPoints, leqPoints }) {
  const sections = [
    { id: 'mcq', raw: mcqCorrect, max: MCQ_TOTAL },
    { id: 'saq', raw: saqPoints, max: SAQ_MAX },
    { id: 'dbq', raw: dbqPoints, max: DBQ_MAX },
    { id: 'leq', raw: leqPoints, max: LEQ_MAX }
  ].map(s => {
    const meta = SECTIONS.find(m => m.id === s.id);
    return { ...s, label: meta.short, weight: meta.weight, weighted: (s.raw / s.max) * meta.weight };
  });

  const composite = Math.round(sections.reduce((sum, s) => sum + s.weighted, 0));
  const apScore = (AP_CUTS.find(c => composite >= c.min) || { score: 1 }).score;
  return { sections, composite, apScore };
}

// Saved in-progress exam, so a 3-hour exam survives closing the tab
export const EXAM_STORAGE_KEY = 'ap-world-exam-in-progress';

export function loadSavedExam() {
  try {
    const raw = localStorage.getItem(EXAM_STORAGE_KEY);
    const saved = raw ? JSON.parse(raw) : null;
    // Ignore exams saved in an older format
    return saved?.exam?.prompts ? saved : null;
  } catch {
    return null;
  }
}

export function saveExam(state) {
  try {
    localStorage.setItem(EXAM_STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Saving is a convenience; the exam still works without it
  }
}

export function clearSavedExam() {
  try {
    localStorage.removeItem(EXAM_STORAGE_KEY);
  } catch {
    // ignore
  }
}
