# computers-mcq

Revision quiz for **Scientific Applications of Computers (CSE012)** at King Salman International University.

238 multiple-choice questions across five lectures:

| Section | Questions |
| --- | --- |
| L1 — Scientific Applications of Computers | 22 |
| L2-3 — Microsoft Word | 67 |
| L4 — Number Systems | 32 |
| L5 — Microsoft PowerPoint | 47 |
| L7 — Microsoft Excel | 70 |

- Home screen listing the five lectures with how many questions each has, how far you have got, and a start / resume button.
- One question per screen: the question, then its options in the original order and lettering.
- A right answer turns green; a wrong one turns red and the correct answer is shown.
- Next / previous buttons and a visible count of where you are.
- Progress, answers and colours are saved in `localStorage` per lecture, so a reload or a return to the page lands on the same question with the same colours.
- Mistakes section: every question answered wrong, with the question, the option chosen and the right answer, and a jump back to it. Per lecture and one list across all five.
- Clear-data button with a confirmation step.
- Arabic interface labels, English question and option text. Phone first, RTL, no build step.

Static site: `index.html`, `styles.css`, `app.js`, `data.js` and one image.

## Sources

Built from six lecture PDFs. Number Systems (L4) ships without answers, so its separate "Model answer" key is merged in by question number; the numbering in both files skips the same numbers (19-20, 28-30, 38-40), and every answer was matched to its option text. L1 has no answer key anywhere in its file, so those answers are worked out from each question's own text and are marked as derived inside the app.

Answer keys are reproduced as the course material gives them, including one place where the L4 key's letter disagrees with its own answer text (Q32), which the app notes on the question.
