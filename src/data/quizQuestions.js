export const quizQuestions = [
  {
    id: 1, marks: 2, title: 'React State', topic: 'react-state-and-rendering', correct: 1,
    prompt: 'Which React Hook is used to manage local component state?',
    options: ['useEffect', 'useState', 'useRef', 'useMemo'],
    explanation: 'useState allows a functional component to store and update state.',
  },
  {
    id: 2, marks: 2, title: 'Re-rendering', topic: 'react-state-and-rendering', correct: 1,
    prompt: "What generally happens when a component's state is updated to a different value?",
    options: ['The component is deleted.', 'The component re-renders.', 'The browser restarts.', 'The component becomes static.'],
    explanation: 'React schedules a render to reflect the updated state.',
  },
  {
    id: 3, marks: 2, title: 'Array Methods', topic: 'updating-arrays-and-objects', correct: 2,
    prompt: 'Which JavaScript method creates a new array containing only items that satisfy a condition?',
    options: ['map()', 'reduce()', 'filter()', 'forEach()'],
    explanation: 'filter() returns a new array containing elements that pass the supplied condition.',
  },
  {
    id: 4, marks: 2, title: 'Functional Updates', topic: 'functional-updates', correct: 2,
    prompt: 'Which is the correct functional state update syntax?',
    options: ['setCount(count++)', 'setCount = count + 1', 'setCount(previous => previous + 1)', 'count.setValue(1)'],
    codeOptions: true,
    explanation: 'The updater receives the previous state and returns the next state.',
  },
  {
    id: 5, marks: 2, title: 'Lifting State Up', topic: 'sharing-state', correct: 1,
    prompt: 'Where should shared state generally be placed when two sibling components need to access and update it?',
    options: ['Inside both child components separately.', 'In the closest common parent component.', 'Inside index.html.', 'Inside a CSS file.'],
    explanation: 'Lifting state to the closest common parent allows both children to access shared data through props and callbacks.',
  },
  {
    id: 6, marks: 4, title: 'Immutable Updates', topic: 'updating-arrays-and-objects', correct: 2,
    context: 'Given the following cart:',
    code: `const cart = [
  { id: 5, name: "Laptop", quantity: 1 },
  { id: 6, name: "Mouse", quantity: 2 }
];`,
    prompt: 'Which code correctly increases the quantity of the product with ID 5 without mutating the original array?',
    options: [
      'cart[0].quantity++;',
      'cart.push({ id: 5, quantity: 2 });',
      `cart.map(item =>
  item.id === 5
    ? { ...item, quantity: item.quantity + 1 }
    : item
);`,
      'cart.filter(item => item.id !== 5);',
    ],
    codeOptions: true,
    explanation: 'map() creates a new array, and the spread operator creates a new object for the updated product.',
  },
  {
    id: 7, marks: 4, title: 'State Snapshots', topic: 'snapshots-and-batching', correct: 0,
    context: 'Consider this code inside one React event handler:',
    code: `const [count, setCount] = useState(0);

function handleClick() {
  setCount(count + 1);
  setCount(count + 1);
  setCount(count + 1);
}`,
    prompt: 'What will the count become after clicking once?',
    options: ['1', '2', '3', '0'],
    explanation: "All three expressions use the same count value from the current render's state snapshot. Each requests the same next value.",
  },
  {
    id: 8, marks: 4, title: 'Derived State', topic: 'derived-state', correct: 1,
    context: 'Given:',
    code: `const cart = [
  { price: 100, quantity: 2 },
  { price: 50, quantity: 3 }
];`,
    prompt: 'How should the total price be calculated?',
    options: [
      'const total = cart.length;',
      `const total = cart.reduce(
  (sum, item) => sum + item.price * item.quantity,
  0
);`,
      'const total = cart.map(item => item.price);',
      'const total = cart.filter(item => item.quantity);',
    ],
    codeOptions: true,
    answerNote: 'Total price is 350.',
    explanation: "reduce() accumulates each product's price multiplied by its quantity.",
  },
  {
    id: 9, marks: 4, title: 'useReducer', topic: 'intro-to-usereducer', correct: 1,
    prompt: 'Which three concepts are central to the useReducer pattern?',
    options: ['Props, CSS, and HTML.', 'State, action, and reducer.', 'Component, browser, and server.', 'API, database, and route.'],
    explanation: 'State stores the current data, actions describe requested changes, and the reducer calculates the next state.',
  },
  {
    id: 10, marks: 4, title: 'Dispatch', topic: 'intro-to-usereducer', correct: 2,
    prompt: 'What does the following statement do?',
    code: 'dispatch({ type: "ADD_ITEM" });',
    options: ['Directly changes the DOM.', 'Calls an API automatically.', 'Sends an action to the reducer to calculate the next state.', 'Deletes the component.'],
    explanation: 'dispatch sends an action to the reducer, which returns the next state.',
  },
];

export const totalMarks = quizQuestions.reduce((total, question) => total + question.marks, 0);
export const optionLetters = ['A', 'B', 'C', 'D'];
export const quizTitle = 'React State Management — Knowledge Assessment';