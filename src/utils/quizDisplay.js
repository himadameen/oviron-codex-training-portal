/** Training-module rows on the results page */
export const RESULT_MODULE_ROWS = [
  { title: "React State & Re-rendering", questionIds: ["q1", "q2"] },
  { title: "Updating Arrays & Objects", questionIds: ["q3", "q6"] },
  { title: "Functional State Updates", questionIds: ["q4"] },
  { title: "Sharing State Between Components", questionIds: ["q5"] },
  { title: "State Snapshots & Batching", questionIds: ["q7"] },
  { title: "Derived State", questionIds: ["q8"] },
  { title: "Introduction to useReducer", questionIds: ["q9"] },
  { title: "useState vs useReducer", questionIds: ["q10"] },
];

export const REVIEW_SHORT_TITLE = {
  q1: "React State",
  q2: "Re-rendering",
  q3: "Array Methods",
  q4: "Functional Updates",
  q5: "Lifting State Up",
  q6: "Immutable Updates",
  q7: "State Snapshots",
  q8: "Derived State",
  q9: "useReducer",
  q10: "Dispatch",
};

export function getModulePerformance(details) {
  const byId = Object.fromEntries(details.map((d) => [d.questionId, d]));
  return RESULT_MODULE_ROWS.map((row) => {
    let earned = 0;
    let possible = 0;
    row.questionIds.forEach((id) => {
      const d = byId[id];
      if (d) {
        earned += d.earned;
        possible += d.marks;
      }
    });
    return { ...row, earned, possible };
  });
}

export function getCategoryHint(label) {
  switch (label) {
    case "Excellent":
      return "Outstanding work. Keep building on this foundation with the cart lab.";
    case "Good":
      return "Solid understanding. Review missed topics, then try the assessment again.";
    case "Needs Improvement":
      return "Review the training modules, then retake the quiz when you're ready.";
    default:
      return "Work through the training modules and try the cart lab before your next attempt.";
  }
}

export function optionLabelForQuestion(quizQuestions, questionId, key) {
  if (!key) return null;
  const q = quizQuestions.find((item) => item.id === questionId);
  const opt = q?.options.find((o) => o.key === key);
  if (!opt) return key;
  const line = opt.label.split("\n")[0];
  return line.length > 80 ? `${line.slice(0, 77)}…` : line;
}