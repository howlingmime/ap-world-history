// Daily check-in: a short mixed quiz drawn from units the student has studied,
// weighted toward the units where their accuracy is lowest.

import { questions } from './questions';
import { units } from './units';

export const CHECK_IN_LENGTH = 5;

function unitWeight(data) {
  if (data.total > 0) {
    // 0.25 floor keeps strong units in the rotation for review
    return 1 - data.correct / data.total + 0.25;
  }
  // Studied with flashcards but never quizzed
  return 0.75;
}

export function pickCheckInQuestions(unitProgress, count = CHECK_IN_LENGTH) {
  let pool = units
    .map(u => ({ unitId: u.id, data: unitProgress[u.id] }))
    .filter(({ data }) => data && (data.total > 0 || data.flashcardsStudied > 0))
    .map(({ unitId, data }) => ({ unitId, weight: unitWeight(data) }));

  // Nothing studied yet: sample evenly from the whole course
  if (pool.length === 0) {
    pool = units.map(u => ({ unitId: u.id, weight: 1 }));
  }

  const remaining = new Map(
    pool.map(({ unitId }) => [
      unitId,
      questions.filter(q => q.unit === unitId).sort(() => Math.random() - 0.5)
    ])
  );

  const picked = [];
  while (picked.length < count) {
    const available = pool.filter(({ unitId }) => remaining.get(unitId).length > 0);
    if (available.length === 0) break;

    const totalWeight = available.reduce((sum, { weight }) => sum + weight, 0);
    let roll = Math.random() * totalWeight;
    const choice = available.find(({ weight }) => (roll -= weight) <= 0) || available[available.length - 1];

    picked.push(remaining.get(choice.unitId).pop());
  }

  return picked;
}

export function isToday(isoDate) {
  return !!isoDate && new Date(isoDate).toDateString() === new Date().toDateString();
}

export default pickCheckInQuestions;
