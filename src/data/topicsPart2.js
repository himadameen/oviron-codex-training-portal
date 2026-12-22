/** Part 2 — Real-World Applications (revision modules) */
export const part2Topics = [
  {
    part: 2,
    id: 'lists-keys-rendering',
    title: 'Lists, Keys, and Rendering Collections',
    shortTitle: 'Lists & Keys',
    icon: 'layers',
    minutes: 5,
    summary: 'Revise mapping arrays to UI and choosing stable keys.',
    objective: 'Render a list from state and explain why keys help React reconcile items correctly.',
    explanation: [
      'Use array.map() to transform data into elements. Each top-level element in the list needs a key prop on the stable identifier (usually id), not the array index when items can reorder.',
      'Keys tell React which item is which across renders. Wrong or missing keys cause bugs when editing, deleting, or sorting lists.',
      'Keep list item components focused; pass one record as props rather than reaching into global variables.',
    ],
    examples: [{
      name: 'TopicList.jsx',
      code: `function TopicRow({ topic }) {
  return <li>{topic.title}</li>;
}

export default function TopicList({ topics }) {
  return (
    <ul>
      {topics.map(topic => (
        <TopicRow key={topic.id} topic={topic} />
      ))}
    </ul>
  );
}`,
    }],
    behavior: 'Each topic renders as one list item; keys stay tied to topic.id when the array order changes.',
    mistakes: ['Using index as key when items can be inserted or removed in the middle.', 'Missing key on the outermost element returned from map.'],
    useCase: 'Quiz question navigator, shopping cart lines, and leaderboard rows.',
    check: {
      prompt: 'When is index as key most risky?',
      options: ['When the list can reorder or delete items', 'When the list is static and never changes'],
      correct: 0,
      explanation: 'Index keys confuse identity when order or membership changes.',
    },
  },
  {
    part: 2,
    id: 'conditional-rendering',
    title: 'Conditional Rendering',
    shortTitle: 'Conditional Rendering',
    icon: 'compare',
    minutes: 4,
    summary: 'Revise patterns for showing UI based on state or props.',
    objective: 'Use if/else, ternary, and && to render the right UI for loading, empty, and error states.',
    explanation: [
      'Return different JSX branches based on booleans or comparisons. Early return keeps the main render path readable.',
      'Ternary works inline for small alternates; && is for “show when true” but beware falsy numbers (use explicit comparisons).',
      'Combine with Part 1 fetching: loading → skeleton, error → message, data → list.',
    ],
    examples: [{
      name: 'StatusPanel.jsx',
      code: `export default function StatusPanel({ status, message }) {
  if (status === "loading") return <p className="muted">Loading…</p>;
  if (status === "error") return <p className="error">{message}</p>;
  return <p>{message}</p>;
}`,
    }],
    behavior: 'One of three messages renders depending on status.',
    mistakes: ['Rendering {count && <Badge />} when count can be 0.', 'Nesting ternaries until they are unreadable.'],
    useCase: 'Empty leaderboard, quiz submit overlay, and module complete badges.',
    check: {
      prompt: 'Which pattern fits “show banner only when hasError is true”?',
      options: ['hasError ? <Banner /> : null', 'hasError || <Banner />'],
      correct: 0,
      explanation: 'Ternary (or && with boolean) avoids accidental rendering of falsy values.',
    },
  },
  {
    part: 2,
    id: 'forms-controlled-inputs',
    title: 'Forms and Controlled Inputs',
    shortTitle: 'Forms',
    icon: 'function',
    minutes: 5,
    summary: 'Revise tying input values to React state.',
    objective: 'Build a controlled text input and submit handler that reads from state, not the DOM.',
    explanation: [
      'A controlled input’s value comes from state; onChange updates state so React remains the source of truth.',
      'On submit, preventDefault and read from state (or gather fields) instead of querying the document.',
      'Validation and disabling the submit button can be derived from the same state object.',
    ],
    examples: [{
      name: 'NameForm.jsx',
      code: `import { useState } from "react";

export default function NameForm({ onSave }) {
  const [name, setName] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    onSave(name.trim());
  }

  return (
    <form onSubmit={handleSubmit}>
      <label>
        Name
        <input value={name} onChange={e => setName(e.target.value)} />
      </label>
      <button type="submit" disabled={!name.trim()}>Save</button>
    </form>
  );
}`,
    }],
    behavior: 'Submit stays disabled for empty input; valid name calls onSave once per submit.',
    mistakes: ['Uncontrolled inputs when the form must sync with React state.', 'Forgetting preventDefault on submit.'],
    useCase: 'Quiz participant name, search filters, and demo configuration forms.',
    check: {
      prompt: 'Where does a controlled input read its displayed value?',
      options: ['From React state', 'Directly from the DOM node each render'],
      correct: 0,
      explanation: 'value={state} binds the input to React state.',
    },
  },
  {
    part: 2,
    id: 'lifting-state-revision',
    title: 'Lifting State Up (Revision)',
    shortTitle: 'Lifting State Up',
    icon: 'branch',
    minutes: 5,
    summary: 'Revise sharing one source of truth between sibling components.',
    objective: 'Identify the closest common parent and pass value plus callback props to siblings.',
    explanation: [
      'When two areas must stay in sync, store data once in their parent. Siblings receive value and onChange-style callbacks.',
      'Part 3 goes deeper on carts and immutable updates; here focus on the pattern: single owner, props down, events up.',
      'Avoid copying the same state into two children — one update will desync the UI.',
    ],
    examples: [{
      name: 'FilterAndList.jsx',
      code: `import { useState } from "react";

function SearchBox({ value, onChange }) {
  return <input value={value} onChange={e => onChange(e.target.value)} />;
}

function Results({ items }) {
  return <ul>{items.map(i => <li key={i.id}>{i.name}</li>)}</ul>;
}

export default function Page({ data }) {
  const [query, setQuery] = useState("");
  const filtered = data.filter(item =>
    item.name.toLowerCase().includes(query.toLowerCase())
  );
  return (
    <>
      <SearchBox value={query} onChange={setQuery} />
      <Results items={filtered} />
    </>
  );
}`,
    }],
    behavior: 'Typing in SearchBox filters Results because Page owns query and derives filtered.',
    mistakes: ['Separate query state in SearchBox and Results.', 'Mutating data arrays in place when filtering.'],
    useCase: 'Topic search, cart summary next to product list, quiz filters.',
    check: {
      prompt: 'In the example, who owns the search query state?',
      options: ['Page', 'SearchBox'],
      correct: 0,
      explanation: 'Page is the common parent of SearchBox and Results.',
    },
  },
  {
    part: 2,
    id: 'api-integration-patterns',
    title: 'API Integration Patterns',
    shortTitle: 'API Integration',
    icon: 'workflow',
    minutes: 6,
    summary: 'Revise POST/PUT flows and syncing server responses with UI state.',
    objective: 'Describe submit → request → update UI from response, including optimistic vs wait-for-server approaches.',
    explanation: [
      'Beyond GET: mutations change server data. Disable buttons while submitting; surface errors without losing the form.',
      'On success, update local state from the response or refetch — Part 3 carts often merge server ids with local drafts.',
      'This portal’s quiz submit saves to Firestore then navigates to results; same idea at revision level.',
    ],
    examples: [{
      name: 'saveScore.js',
      code: `async function submitScore(payload) {
  const response = await fetch("/api/scores", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  if (!response.ok) throw new Error("Save failed");
  return response.json();
}`,
    }],
    behavior: 'Successful POST returns parsed JSON; failures throw so the UI can show an error state.',
    mistakes: ['Ignoring non-OK HTTP status.', 'Leaving the UI in “submitting” forever after failure.'],
    useCase: 'Quiz attempt upload, leaderboard updates, and progress sync.',
    check: {
      prompt: 'Why check response.ok after fetch?',
      options: ['HTTP 4xx/5xx still resolve fetch; ok is false', 'fetch throws on 404 automatically'],
      correct: 0,
      explanation: 'fetch only rejects on network errors; status codes need explicit handling.',
    },
  },
];