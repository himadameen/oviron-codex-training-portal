export default function ResultCard({ label, value, Icon, tone }) {
  return (
    <div className="card metric result-metric">
      <span className={`icon-well well-${tone}`}><Icon size={21} /></span>
      <div><span className="metric-label">{label}</span><strong>{value}</strong></div>
    </div>
  );
}