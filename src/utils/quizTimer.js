/** Per-question countdown: 30s for 2-mark items, 40s for 4-mark (and other weights). */
export function timeLimitForQuestion(marks) {
  return marks >= 4 ? 40 : 30;
}