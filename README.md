# AP World History: Modern Study App

A React + Vite study app covering all 9 units of the AP World History: Modern course
(c. 1200–present): practice quizzes, flashcards, study guides, and FRQ-style written
prompts with keyword-rubric feedback. Progress, XP, streaks and achievements are saved
in `localStorage`.

```sh
npm install
npm run dev     # http://localhost:6768
npm run build
```

Content lives in `src/data/`:
- `units.js` — unit metadata, key topics, vocabulary, study tips
- `questions.js` — multiple-choice questions by unit
- `writtenPrompts.js` — SAQ/LEQ-style prompts with keyword rubrics
- `stimulusSets.js` — exam-style source-based MCQ sets, tagged by historical thinking skill
- `dbqs.js` — document-based questions (7 documents each) and the 7-point DBQ rubric
- `checkIn.js` — daily check-in question selection
- `practiceExam.js` — full-length practice exam assembly (55 MCQ, 3 SAQ, DBQ, LEQ), timing, and AP score estimate
- `exams/` — Practice Tests 1–6, fixed full-length exams with their own sources, SAQs, DBQ, and LEQs
