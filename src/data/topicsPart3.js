export const part3Topics = [
  {
    part: 3,
    id: 'react-state-and-rendering', title: 'Understanding React State and Re-rendering', shortTitle: 'React State & Re-rendering', icon: 'atom', minutes: 5,
    summary: 'Learn what state is, how useState works, and why React renders again.',
    objective: 'Build a counter and explain why updating React state changes the screen but updating a normal variable does not.',
    explanation: [
      'State is a component’s memory: data that React keeps between renders, such as a counter, a selected tab, or text in a form. useState returns the current value and a setter. Pass the initial value on the first render.',
      'A setter requests another render; it does not replace the value inside code already running. React calls the component again with the next state, then commits the necessary DOM changes. A render is a calculation, not a page reload, and it does not necessarily change the DOM.',
      'A regular local variable is recreated whenever React calls the component. Changing it neither asks React to render nor gives React a value to remember. If the next state is identical to the current one, React can skip an update.',
    ],
    examples: [{ name: 'Counter.jsx', code: `import { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <h2>Count: {count}</h2>
      <button onClick={() => setCount(count + 1)}>
        Increment
      </button>
    </div>
  );
}

export default Counter;` }],
    behavior: 'The heading starts at Count: 0. Each separate click increments the displayed count by one.',
    mistakes: ['Incrementing a plain let variable and expecting the UI to update.', 'Passing setCount(count + 1) directly to onClick, which runs it during rendering. Pass a function instead.'],
    useCase: 'A notifications button renders the unread count from state and updates it when the trainee marks notifications as read.',
    check: { prompt: 'If a component’s plain local variable changes, does React schedule a render because of that assignment?', options: ['Yes, any variable assignment triggers React.', 'No, a local assignment does not request a render.'], correct: 1, explanation: 'React tracks state updates, not assignments to ordinary local variables.' },
  },
  {
    part: 3,
    id: 'updating-arrays-and-objects', title: 'Updating Arrays and Objects in State', shortTitle: 'Updating Arrays & Objects', icon: 'layers', minutes: 6,
    summary: 'Add, edit, and remove items without mutating existing state.',
    objective: 'Use spread, map(), and filter() to produce new arrays and objects while leaving earlier snapshots intact.',
    explanation: [
      'Treat arrays and objects in state as read-only. Mutating an existing array and passing it back can make React see the same reference. It can also change data that earlier snapshots or other components still refer to.',
      'Spread an array to append a new item. Use map() to produce a new array and spread the matching object to copy its properties before changing one. Use filter() to keep every item except the one being removed.',
      'Spread is shallow: when an object contains nested objects, copy each level you change. Unchanged objects can keep their original references.',
    ],
    examples: [{ name: 'cartUpdates.js', code: `function addProduct(newProduct) {
  setCart(previousCart => [...previousCart, newProduct]);
}

function increaseQuantity(productId) {
  setCart(previousCart =>
    previousCart.map(item =>
      item.id === productId
        ? { ...item, quantity: item.quantity + 1 }
        : item
    )
  );
}

function removeProduct(productId) {
  setCart(previousCart =>
    previousCart.filter(item => item.id !== productId)
  );
}` }],
    behavior: 'In a component with [cart, setCart], these handlers append a product, increment only the matching row, or remove that row. The previous cart is not changed.',
    mistakes: ['Calling cart.push() or assigning item.quantity directly.', 'Copying the array but mutating an item shared with the previous array.', 'Using map() when the intent is to remove an entry.'],
    useCase: 'A shopping cart edits the quantity of one item without modifying the product catalog or a prior cart snapshot.',
    check: { prompt: 'You copy an array with [...cart] but then mutate copy[0].quantity. Is the original first item safe?', options: ['Yes, all nested objects were copied too.', 'No, both arrays still reference the same first object.'], correct: 1, explanation: 'Array spread is shallow. Create a new object for the changed item as well.' },
  },
  {
    part: 3,
    id: 'functional-updates', title: 'Functional State Updates', shortTitle: 'Functional State Updates', icon: 'function', minutes: 5,
    summary: 'Use updater functions when the next value depends on the previous one.',
    objective: 'Predict the result of multiple state updates inside one event and use updater functions to compose changes.',
    explanation: [
      'A functional state update passes a function to the setter rather than a replacement value. React supplies the pending state and uses the function’s return value as the next state.',
      'In one event handler, three setCount(count + 1) calls all read the same count snapshot. Starting at 0, they each request a replacement with 1, so the final count is 1.',
      'Three updater functions are processed in order. Starting at 0, the first returns 1, the second receives 1 and returns 2, and the third returns 3. Use replacement values when they are independent of the previous state, such as resetting to zero.',
    ],
    examples: [{ name: 'updaters.js', code: `function incrementOnce() {
  setCount(count + 1);
  setCount(count + 1);
  setCount(count + 1);
}

function incrementThreeTimes() {
  setCount(previousCount => previousCount + 1);
  setCount(previousCount => previousCount + 1);
  setCount(previousCount => previousCount + 1);
}` }],
    behavior: 'With count at 0, running the first handler yields 1. Reset to 0, run the second handler, and the displayed count becomes 3.',
    mistakes: ['Assuming the setter changes count immediately in the handler.', 'Performing side effects inside an updater function. Updaters should be pure.'],
    useCase: 'A bulk-add action applies several increments to the same quantity without overwriting the earlier increments.',
    check: { prompt: 'Starting at 2, what do two queued previous => previous * 2 updates produce?', options: ['4', '8'], correct: 1, explanation: 'The first updater returns 4; the second receives 4 and returns 8.' },
  },
  {
    part: 3,
    id: 'sharing-state', title: 'Sharing State Between Components', shortTitle: 'Sharing State Between Components', icon: 'branch', minutes: 6,
    summary: 'Lift state to a common parent and connect children through props.',
    objective: 'Find the closest common parent and use props and callbacks to keep sibling components in sync.',
    explanation: [
      'When two components need to read or update the same data, give that data one owner. Lifting state up means moving it to the closest parent that has both components as descendants.',
      'The parent sends values down as props. It also passes callback functions so children can request changes. A ProductCard does not need to know how cart state is stored; it calls onAdd with its product.',
      'In this example Shop owns the cart, ProductList passes onAdd through to ProductCard, and ShoppingCart receives the updated entries. Both sides stay in sync without keeping duplicate copies.',
    ],
    examples: [{ name: 'Shop.jsx', code: `import { useState } from "react";

function ProductCard({ product, onAdd }) {
  return <button onClick={() => onAdd(product)}>Add {product.name}</button>;
}

function ProductList({ products, onAdd }) {
  return products.map(product => (
    <ProductCard key={product.id} product={product} onAdd={onAdd} />
  ));
}

function ShoppingCart({ items }) {
  const quantity = items.reduce((total, item) => total + item.quantity, 0);
  return <p>Items in cart: {quantity}</p>;
}

export default function Shop({ products }) {
  const [cart, setCart] = useState([]);

  function addProduct(product) {
    setCart(previousCart => previousCart.some(item => item.id === product.id)
      ? previousCart.map(item => item.id === product.id
        ? { ...item, quantity: item.quantity + 1 }
        : item)
      : [...previousCart, { ...product, quantity: 1 }]
    );
  }

  return (
    <>
      <ProductList products={products} onAdd={addProduct} />
      <ShoppingCart items={cart} />
    </>
  );
}` }],
    behavior: 'Render Shop with a list of products. Clicking any Add button updates the cart count in the sibling component.',
    mistakes: ['Keeping a separate cart in each child.', 'Changing a prop directly instead of calling the parent’s callback.', 'Lifting state higher than needed, which makes its ownership harder to follow.'],
    useCase: 'A search input and a results list share a query held by their common page component.',
    check: { prompt: 'In the example, who owns the only cart state?', options: ['Shop', 'ProductCard and ShoppingCart each own a copy.'], correct: 0, explanation: 'Shop is the closest common parent of ProductList and ShoppingCart, so it holds the shared data.' },
  },
  {
    part: 3,
    id: 'snapshots-and-batching', title: 'State Snapshots and Batched Updates', shortTitle: 'State Snapshots & Batching', icon: 'clock', minutes: 5,
    summary: 'See what event handlers read and when React processes queued updates.',
    objective: 'Distinguish the snapshot an event handler reads from the pending values React processes for the next render.',
    explanation: [
      'Rendering creates a snapshot of state and the event handlers that use it. Inside one handler, setCount() queues an update, but count still refers to the value from the render that created the handler.',
      'Batching lets React process multiple queued updates together after the event handler completes, instead of rendering after each call. Separate intentional clicks are handled independently.',
      'A replacement queued before an updater becomes the value that updater receives. In the example, “Replace then add” queues the current count plus five and then adds one to that pending value.',
    ],
    examples: [{ name: 'SnapshotCounter.jsx', code: `import { useState } from "react";

export default function SnapshotCounter() {
  const [count, setCount] = useState(0);

  function increment() {
    setCount(count + 1);
    console.log(count);
  }

  function replaceThenAdd() {
    setCount(count + 5);
    setCount(previousCount => previousCount + 1);
  }

  return (
    <>
      <p>{count}</p>
      <button onClick={increment}>Increment and log</button>
      <button onClick={replaceThenAdd}>Replace then add</button>
    </>
  );
}` }],
    behavior: 'From 0, “Increment and log” prints 0 and renders 1. Clicking “Replace then add” next queues 6 and then 7, so the UI displays 7.',
    mistakes: ['Expecting console.log immediately after a setter to print the next state.', 'Assuming React renders between setter calls in one handler.', 'Calculating from a stale snapshot when an updater should receive pending state.'],
    useCase: 'A form’s submit handler can update a pending flag and clear an error in one event without showing a half-updated screen between them.',
    check: { prompt: 'A click queues a replacement with 10, then an updater that subtracts 2. What value is rendered?', options: ['10', '8'], correct: 1, explanation: 'React processes the replacement first, then passes 10 to the updater.' },
  },
  {
    part: 3,
    id: 'derived-state', title: 'Derived State', shortTitle: 'Derived State', icon: 'calc', minutes: 4,
    summary: 'Compute cart totals from one source of truth instead of duplicating state.',
    objective: 'Distinguish values that need storage from values that can be computed from current state or props.',
    explanation: [
      'A derived value can be calculated from data the component already has. Cart entries need state because users can edit them. Total quantity and total price need no separate state because the entries determine both values.',
      'Duplicating totals creates an extra synchronization problem. If a “remove” handler changes the cart but forgets to change the total, the UI contradicts itself. Calculate values during rendering so they always match the current cart.',
      'reduce() walks over the items and accumulates a number, starting with 0. This also gives empty carts a sensible total. Start with a direct calculation; consider memoization only if the calculation is measurably expensive.',
    ],
    examples: [{ name: 'cartTotals.js', code: `const totalQuantity = cart.reduce(
  (total, item) => total + item.quantity,
  0
);

const totalPrice = cart.reduce(
  (total, item) => total + item.price * item.quantity,
  0
);` }],
    behavior: 'Two items at $100 each and three items at $50 each give a quantity of 5 and a price of $350. An empty cart yields zero for both.',
    mistakes: ['Using cart.length to count units. It counts rows, not quantities.', 'Using separate useState and useEffect calls for totals that can be calculated in render.'],
    useCase: 'A checkout summary derives quantity and subtotal each time a shopper changes the cart.',
    check: { prompt: 'What is the total quantity if two different cart rows have quantities of 2 and 4?', options: ['2', '6'], correct: 1, explanation: 'Total quantity is the sum of the quantities, not the number of distinct rows.' },
  },
  {
    part: 3,
    id: 'intro-to-usereducer', title: 'Introduction to useReducer', shortTitle: 'Introduction to useReducer', icon: 'workflow', minutes: 6,
    summary: 'Describe interactions as actions and centralize transitions in a reducer.',
    objective: 'Connect state, actions, the reducer, and dispatch in a working counter.',
    explanation: [
      'useReducer is a Hook for local state. It returns the current state and a dispatch function. Instead of calculating new state in each handler, describe what happened by dispatching an action.',
      'State is the current data. An action usually has a type and any data needed for the change. The reducer receives the current state and the action, then returns the next state. Dispatch queues the action for React to process.',
      'Reducers should be pure: given the same inputs, return the same output without mutating state or performing side effects. useState usually takes less code for independent values; useReducer earns its extra structure when a feature has several related transitions.',
    ],
    examples: [{ name: 'ReducerCounter.jsx', code: `import { useReducer } from "react";

const initialState = { count: 0 };

function reducer(state, action) {
  switch (action.type) {
    case "INCREMENT":
      return { ...state, count: state.count + 1 };
    case "DECREMENT":
      return { ...state, count: state.count - 1 };
    default:
      return state;
  }
}

export default function ReducerCounter() {
  const [state, dispatch] = useReducer(reducer, initialState);

  return (
    <>
      <p>{state.count}</p>
      <button onClick={() => dispatch({ type: "INCREMENT" })}>Add one</button>
      <button onClick={() => dispatch({ type: "DECREMENT" })}>Remove one</button>
    </>
  );
}` }],
    behavior: 'The count starts at 0. “Add one” dispatches INCREMENT and displays 1; “Remove one” dispatches DECREMENT and returns the display to 0.',
    mistakes: ['Assigning directly to state.count inside the reducer.', 'Putting network requests or random values in the reducer.', 'Calling dispatch during render instead of in an event handler.'],
    useCase: 'A shopping cart reducer organizes add, increase, decrease, remove, and clear operations in one function.',
    check: { prompt: 'Where should a rule such as “quantity cannot drop below one” go in a reducer-based cart?', options: ['Inside the reducer transition that decreases quantity.', 'Only in the CSS for the minus button.'], correct: 0, explanation: 'The reducer enforces the rule regardless of which UI sends the action.' },
  },
  {
    part: 3,
    id: 'compare-hooks', title: 'Comparing useState and useReducer', shortTitle: 'useState vs. useReducer', icon: 'compare', minutes: 4,
    summary: 'Choose the simpler Hook for the job and recognize when a reducer helps.',
    objective: 'Compare both Hooks and explain your choice based on the number and complexity of state transitions.',
    explanation: [
      'Both Hooks manage local React state and can store primitives, arrays, or objects. The difference is where you express what changes. useState uses a setter and optional updater; useReducer describes an action and delegates the calculation to a reducer.',
      'Prefer useState when a value is straightforward to replace or update. Consider useReducer when many interactions update related data, or when invariants are getting repeated across several handlers.',
      'Choose based on the clarity of the code, not the size of the component alone. A reducer is not global state, and switching Hooks does not automatically improve rendering performance.',
    ],
    comparison: [
      ['Complexity', 'Less setup; easy for a few transitions.', 'More setup; useful as transitions multiply.'],
      ['State structure', 'Often independent values; can also hold objects and arrays.', 'Often related data grouped together; can also hold simple values.'],
      ['Update logic', 'Set a value or pass a functional updater.', 'Dispatch an action; the reducer calculates the next value.'],
      ['Code organization', 'Keep straightforward updates near event handlers.', 'Centralize transitions in one pure function.'],
      ['Best use cases', 'Input values, toggles, and small counters.', 'Carts, multi-step forms, and related workflow transitions.'],
      ['Maintainability', 'Readable when updates are small and independent.', 'Easier to review and test when many actions share rules.'],
    ],
    examples: [{ name: 'hookChoices.js', code: `const [isOpen, setIsOpen] = useState(false);
const toggle = () => setIsOpen(previousOpen => !previousOpen);

const [cart, dispatch] = useReducer(cartReducer, []);
const remove = productId => dispatch({ type: "REMOVE_ITEM", productId });` }],
    behavior: 'The toggle flips a single boolean with a setter. The cart sends a named action so cartReducer can handle removing an item alongside its other transitions.',
    mistakes: ['Choosing a reducer solely because state is an object.', 'Moving logic to a reducer while still mutating state.', 'Expecting a reducer to share state between components automatically.'],
    useCase: 'Use useState for whether a cart drawer is open, and useReducer for the cart’s add, remove, and quantity rules.',
    check: { prompt: 'Which is usually the clearest choice for a tooltip’s single open/closed flag?', options: ['useState', 'A reducer with several actions'], correct: 0, explanation: 'A setter is enough for a standalone boolean; useReducer is helpful when transitions need more structure.' },
  },
];