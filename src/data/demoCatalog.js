/** Interactive demos — add entries here as new labs ship. */
export const demoCatalog = [
  {
    id: 'shopping-cart',
    slug: 'shopping-cart',
    listLabel: 'DEMO 01',
    title: 'Shopping Cart',
    subtitle: 'Compare useState and useReducer on the same cart — add, quantity, remove, and totals.',
    topicHighlights: ['useState', 'useReducer', 'Immutable updates', 'Lifted state'],
    status: 'live',
    order: 1,
  },
  {
    id: 'coming-soon',
    listLabel: 'NEXT',
    title: 'More demos on the way',
    subtitle: 'New hands-on labs will be listed here as the training series grows.',
    topicHighlights: ['Hooks', 'Effects', 'Patterns'],
    status: 'upcoming',
    order: 2,
  },
];

export function getDemoCatalogItem(demoId) {
  return demoCatalog.find(d => d.id === demoId || d.slug === demoId);
}

export function sortedDemoCatalog() {
  return [...demoCatalog].sort((a, b) => a.order - b.order);
}