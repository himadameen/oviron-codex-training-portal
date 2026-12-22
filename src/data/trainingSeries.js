/** React JS Training Series — extensible; more parts & quizzes are added over time. */
export const trainingSeriesParts = [
  {
    number: 1,
    shortTitle: 'React Fundamentals',
    status: 'completed',
    summary: 'Components, Props, State, Events, and API Fetching.',
    quizLabel: 'Quiz 1 — Part 1',
  },
  {
    number: 2,
    shortTitle: 'Real-World Applications',
    status: 'completed',
    summary: 'Lists, Conditional Rendering, Forms, Lifting State Up, and API Integration.',
    quizLabel: 'Quiz 1 — Part 2',
  },
  {
    number: 3,
    shortTitle: 'React State Management',
    status: 'completed',
    summary: 'State Updates, Re-rendering, Immutable Updates, Derived State, and useReducer.',
    quizLabel: 'Quiz 1 — Part 3',
  },
  {
    number: 4,
    shortTitle: 'React Hooks in Depth',
    status: 'in-progress',
    summary: 'useEffect, useRef, useMemo, and useCallback.',
    quizLabel: 'Quiz 2 — Part 4',
  },
  {
    isMeta: true,
    shortTitle: 'More parts & topics',
    status: 'upcoming',
    summary:
      'The series continues with routing, architecture, testing, performance, and more — each part adds training topics and another quiz here.',
    quizLabel: 'Quiz 3 and beyond',
  },
];

export const part4Curiosity = {
  title: 'Part 4 — React Hooks in Depth',
  hook: 'Side effects, refs, and memoization — the hooks that power production React.',
  bullets: [
    'useEffect for data fetching, subscriptions, and syncing with the outside world',
    'useRef for values that persist without triggering re-renders',
    'useMemo & useCallback for intentional performance tuning',
  ],
};

export function seriesPartsCompleted() {
  return trainingSeriesParts.filter(p => !p.isMeta && p.status === 'completed').length;
}

export function seriesHasMorePlanned() {
  return trainingSeriesParts.some(p => p.isMeta || p.status === 'upcoming');
}