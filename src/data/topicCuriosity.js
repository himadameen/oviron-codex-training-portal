/** Reflection hooks — guess first, then read; tease what the next module unlocks. */
export const topicCuriosity = {
  'components-and-jsx': {
    think: 'If HTML is already familiar, why does React want components with capital-letter names instead of plain tags?',
    nextTease: 'Once UI is split into pieces, how does data get from a parent into each child?',
  },
  'props-data-flow': {
    think: 'Who should be allowed to change a value—the parent that owns it, or any child that displays it?',
    nextTease: 'Props are read-only—where does mutable data live when a button needs to react?',
  },
  'state-events-basics': {
    think: 'When the user clicks, what actually causes the screen to show a new number or label?',
    nextTease: 'Local state is fine in one component—what happens when data must come from a server?',
  },
  'fetching-data-basics': {
    think: 'Should fetch logic run on every render, or only at certain moments—and why?',
    nextTease: 'Rendering lists sounds simple until items get added, removed, or reordered—what could go wrong?',
  },
  'lists-keys-rendering': {
    think: 'Why might React ask for a key on each row—and what breaks if you use the array index for a sortable list?',
    nextTease: 'Same data, different UI—when should a component show one thing versus another?',
  },
  'conditional-rendering': {
    think: 'Is it clearer to hide UI with CSS, or not render it at all—and when does each approach hurt?',
    nextTease: 'Inputs that mirror state feel predictable—what is a “controlled” input really controlling?',
  },
  'forms-controlled-inputs': {
    think: 'If state holds the input value, who updates state on each keystroke—and why is that useful?',
    nextTease: 'Two components share one filter string—should both keep a copy of state?',
  },
  'lifting-state-revision': {
    think: 'When two siblings need the same selected item, where is the single source of truth?',
    nextTease: 'Patterns you use for local APIs often echo how larger apps load and show remote data.',
  },
  'api-integration-patterns': {
    think: 'While data is loading, empty, or failed—how should the UI guide the user instead of freezing?',
    nextTease: 'Part 3 zooms in: when state changes, how does React decide to re-render?',
  },
  'react-state-and-rendering': {
    think: 'If you change a normal variable inside a component, should the UI update? What makes React different?',
    nextTease: 'You can store a number in state—but what happens when state is an array or object?',
  },
  'updating-arrays-and-objects': {
    think: 'Why might pushing into an existing array in state cause bugs, even if the screen “looks” fine at first?',
    nextTease: 'What if three button clicks each try to add 1 to the same counter in one event?',
  },
  'functional-updates': {
    think: 'In one click handler, you call setCount(count + 1) three times. What count do you expect—and why?',
    nextTease: 'Two child components need the same selected tab—who should own that state?',
  },
  'sharing-state': {
    think: 'Component A and B both need the same value. Should you duplicate state, or lift it? Where would you put it?',
    nextTease: 'React batches updates—but does your code always “see” the newest state inside the same handler?',
  },
  'snapshots-and-batching': {
    think: 'Right after setState, is the variable you read always the value you just set? What is a “snapshot”?',
    nextTease: 'If total price can be calculated from cart items, should total live in its own state?',
  },
  'derived-state': {
    think: 'When two pieces of state could be computed from one source, what breaks if you store both separately?',
    nextTease: 'Many actions on one object—could a reducer make updates clearer than many useStates?',
  },
  'intro-to-usereducer': {
    think: 'What is an “action”? How is dispatch different from calling setState with a new object every time?',
    nextTease: 'When is useReducer worth it—and when is useState still the better fit?',
  },
  'compare-hooks': {
    think: 'For a simple toggle, would you pick useState or useReducer? What changes your mind for a cart?',
    nextTease: 'Wire it together in the shopping cart demo—what would you refactor first?',
  },
};

export function getTopicCuriosity(topicId) {
  return topicCuriosity[topicId] ?? null;
}

/** Teaser after Part 3 revision — hooks & what’s ahead in the series (not a training module yet). */
export const revisionHorizon = {
  title: 'What might Part 4 unlock?',
  body: 'Hooks like useEffect, useRef, and useMemo answer questions this revision barely touches: syncing with the outside world, values that should not re-render the tree, and when to memoize on purpose.',
  wonder: 'Before those sessions land—when would you reach for an effect instead of stuffing more logic into an event handler?',
};