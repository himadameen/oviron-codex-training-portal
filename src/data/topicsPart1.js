/** Part 1 — React Fundamentals (revision modules) */
export const part1Topics = [
  {
    part: 1,
    id: 'components-and-jsx',
    title: 'Components and JSX',
    shortTitle: 'Components & JSX',
    icon: 'layers',
    minutes: 5,
    summary: 'Revise how UI is built from reusable components and JSX syntax.',
    objective: 'Explain what a React component is and how JSX relates to the element tree React renders.',
    explanation: [
      'A component is a function (or class) that returns UI. You name it with a capital letter and compose small pieces into pages and features.',
      'JSX looks like HTML but is syntax sugar for React.createElement. You can embed JavaScript expressions in curly braces, and you must return one parent element or a Fragment.',
      'Props and state come later; for revision, focus on one component = one clear responsibility and predictable render output from props.',
    ],
    examples: [{
      name: 'Welcome.jsx',
      code: `function Welcome({ name }) {
  return <h1>Hello, {name}</h1>;
}

export default function App() {
  return (
    <>
      <Welcome name="Trainer" />
      <Welcome name="Team" />
    </>
  );
}`,
    }],
    behavior: 'Two headings render: Hello, Trainer and Hello, Team from the same component with different props.',
    mistakes: ['Using lowercase names for components.', 'Forgetting to close self-closing tags in JSX.', 'Putting multiple adjacent roots without a Fragment.'],
    useCase: 'A card, badge, and button are separate components reused across dashboards and forms.',
    check: {
      prompt: 'Can the same component function be rendered multiple times with different props?',
      options: ['Yes — each instance is independent.', 'No — React allows only one instance per component.'],
      correct: 0,
      explanation: 'Components are reusable; props customize each instance.',
    },
  },
  {
    part: 1,
    id: 'props-data-flow',
    title: 'Props and One-Way Data Flow',
    shortTitle: 'Props',
    icon: 'branch',
    minutes: 4,
    summary: 'Revise how parents pass read-only data down to children.',
    objective: 'Trace props from parent to child and state why children should not mutate props directly.',
    explanation: [
      'Props are inputs to a component, like function arguments. The parent owns the values; the child reads them to render.',
      'Data flows one way: down the tree through props. When the parent’s state changes, children re-render with new props.',
      'Callbacks can be passed as props so a child can notify the parent without owning shared data (lifting comes in Part 2 and 3).',
    ],
    examples: [{
      name: 'ProductPrice.jsx',
      code: `function ProductPrice({ label, amount, currency }) {
  return (
    <p>
      {label}: {currency}{amount.toFixed(2)}
    </p>
  );
}

export default function ProductRow({ product }) {
  return (
    <ProductPrice
      label={product.name}
      amount={product.price}
      currency="₹"
    />
  );
}`,
    }],
    behavior: 'ProductRow passes name and price into ProductPrice; the child only displays what it receives.',
    mistakes: ['Trying to assign to props inside the child.', 'Duplicating parent data in child state without a reason.'],
    useCase: 'A table row component receives a record object and renders cells from its fields.',
    check: {
      prompt: 'Who is responsible for updating a value passed as a prop?',
      options: ['The parent that owns the state', 'The child that receives the prop'],
      correct: 0,
      explanation: 'Props are read-only in the child; the source of truth stays in the parent.',
    },
  },
  {
    part: 1,
    id: 'state-events-basics',
    title: 'State and Events (Fundamentals)',
    shortTitle: 'State & Events',
    icon: 'atom',
    minutes: 5,
    summary: 'Revise useState and event handlers for interactive UI.',
    objective: 'Connect user events to state updates and describe why React re-renders after setState.',
    explanation: [
      'useState gives a value and a setter. Event handlers call the setter when the user clicks, types, or submits.',
      'Handlers are functions passed to onClick, onChange, etc. Avoid calling the setter during render unless you intend to.',
      'This module sets the foundation Part 3 expands: local state, renders, and the difference between state and plain variables.',
    ],
    examples: [{
      name: 'LikeButton.jsx',
      code: `import { useState } from "react";

export default function LikeButton() {
  const [liked, setLiked] = useState(false);

  return (
    <button type="button" onClick={() => setLiked(!liked)}>
      {liked ? "Liked ❤" : "Like"}
    </button>
  );
}`,
    }],
    behavior: 'Each click toggles the label between Like and Liked.',
    mistakes: ['Calling setLiked(!liked) during render.', 'Expecting liked to update synchronously on the next line after setLiked.'],
    useCase: 'Expand/collapse panels, like buttons, and simple toggles in training UI.',
    check: {
      prompt: 'What Hook stores data that should change over time inside one component?',
      options: ['useState', 'useRef only'],
      correct: 0,
      explanation: 'useState is the primary Hook for local interactive state.',
    },
  },
  {
    part: 1,
    id: 'fetching-data-basics',
    title: 'Fetching Data in Components',
    shortTitle: 'API Fetching',
    icon: 'clock',
    minutes: 6,
    summary: 'Revise loading remote data and reflecting it in UI state.',
    objective: 'Outline a fetch flow: loading flag, data state, and error handling after a request completes.',
    explanation: [
      'Typical pattern: useState for data, loading, and error; useEffect (introduced fully in Part 4) or an event to trigger fetch.',
      'For revision, remember: never assume fetch finished before render — show loading, then data or an error message.',
      'Keep fetch logic in one place; map the response into state shape your components expect.',
    ],
    examples: [{
      name: 'UserListFetch.jsx',
      code: `import { useEffect, useState } from "react";

export default function UserList() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch("/api/users")
      .then(res => res.json())
      .then(data => { setUsers(data); setLoading(false); })
      .catch(err => { setError(err.message); setLoading(false); });
  }, []);

  if (loading) return <p>Loading…</p>;
  if (error) return <p>Error: {error}</p>;
  return <ul>{users.map(u => <li key={u.id}>{u.name}</li>)}</ul>;
}`,
    }],
    behavior: 'Shows Loading…, then a list or an error depending on the API outcome.',
    mistakes: ['Rendering users before the request completes.', 'Missing keys on list items.', 'Ignoring error paths.'],
    useCase: 'Leaderboards, topic catalogs, and quiz metadata loaded from an API or Firestore.',
    check: {
      prompt: 'Why show a loading state while fetch is in flight?',
      options: ['So users know data is not ready yet.', 'Because React requires loading text.'],
      correct: 0,
      explanation: 'Async data arrives later; UI should reflect pending vs ready states.',
    },
  },
];