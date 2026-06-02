export function StatCard({ label, value, hint }: { label: string; value: string; hint: string }) {
  return (
    <div className="card">
      <div className="statLabel">{label}</div>
      <div className="statValue">{value}</div>
      <div className="statHint">{hint}</div>
    </div>
  );
}
