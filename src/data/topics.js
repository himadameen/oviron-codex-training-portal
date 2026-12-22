import { part1Topics } from './topicsPart1.js';
import { part2Topics } from './topicsPart2.js';
import { part3Topics } from './topicsPart3.js';

export const TOPIC_PARTS = [
  {
    number: 1,
    title: 'React Fundamentals',
    subtitle: 'Part 1 revision',
    summary: 'Components, JSX, props, state, events, and fetching data.',
    topicCount: part1Topics.length,
  },
  {
    number: 2,
    title: 'Real-World Applications',
    subtitle: 'Part 2 revision',
    summary: 'Lists, conditionals, forms, lifting state, and API integration.',
    topicCount: part2Topics.length,
  },
  {
    number: 3,
    title: 'React State Management',
    subtitle: 'Part 3 revision',
    summary: 'Immutable updates, batching, derived state, and useReducer.',
    topicCount: part3Topics.length,
  },
];

export const topics = [...part1Topics, ...part2Topics, ...part3Topics];

export function topicsForPart(partNumber) {
  return topics.filter(topic => topic.part === partNumber);
}

export function globalModuleIndex(topicId) {
  return topics.findIndex(topic => topic.id === topicId);
}