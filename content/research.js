/* EXORA — research and validation. Owner: Team 3 (Usability).
   Do not enter results, participant numbers or quotes until they are approved.
   null shows a placeholder; arrays can be empty. */
window.EXORA = window.EXORA || {};

EXORA.research = {
  objectives: null,      // array of strings
  questions: null,       // array of strings
  methodology: null,     // string
  studies: [
    { title: 'Study B', status: 'tbc', summary: null, note: 'Study notes list a different plant set (Peppermint, Lavender, Rosemary). See the conflict in the Content status panel.' }
  ],
  findings: [],          // { title, text, chart: null }
  charts: [
    { title: 'Perceived scent intensity by plant', team: 3 },
    { title: 'Usability score', team: 3 }
  ],
  feedback: [],          // approved participant quotes only
  documents: [],         // { title, href }
  references: []         // full citations as strings
};
