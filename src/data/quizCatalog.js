/** Training-series assessments — list grows as new parts ship. */
export const quizCatalog = [
  {
    id: 'quiz-1',
    listLabel: 'QUIZ 1',
    partsLabel: 'Part 1, 2 & 3',
    title: 'React Training — Parts 1 through 3',
    subtitle:
      'Everything covered so far: fundamentals and real-world React (Parts 1–2), plus state management (Part 3).',
    topicHighlights: [
      'Components, props & state',
      'Events, forms & lists',
      'Lifting state & APIs',
      'Immutable updates',
      'Derived state & useReducer',
    ],
    unlock: 'always',
    order: 1,
  },
  {
    id: 'quiz-2',
    listLabel: 'QUIZ 2',
    partsLabel: 'Part 4',
    title: 'React Hooks in Depth',
    subtitle: 'useEffect, useRef, useMemo, and useCallback — opens when Part 4 training completes.',
    topicHighlights: ['useEffect', 'useRef', 'useMemo', 'useCallback'],
    unlock: 'part-in-progress',
    order: 2,
  },
  {
    id: 'quiz-3',
    listLabel: 'QUIZ 3',
    partsLabel: 'Next parts',
    title: 'Upcoming in the series',
    subtitle: 'More parts mean more quizzes — each new training chapter gets a slot in this list.',
    topicHighlights: ['Routing', 'Patterns', 'Testing', 'Performance', 'More to come'],
    unlock: 'future',
    order: 3,
  },
];

export function getQuizCatalogItem(quizId) {
  return quizCatalog.find(q => q.id === quizId);
}