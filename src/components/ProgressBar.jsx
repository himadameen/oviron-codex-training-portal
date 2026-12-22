export default function ProgressBar({ value, max = 100, label, tone = 'blue' }) {
  return <progress className={`progress-bar progress-${tone}`} aria-label={label} value={value} max={max}>{value} / {max}</progress>;
}