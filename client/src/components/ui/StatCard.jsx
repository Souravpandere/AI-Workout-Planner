export default function StatCard({ icon: Icon, label, value, unit, accent = "cyan" }) {
  const accentClass = accent === "cyan" ? "text-accent-cyan" : "text-accent-lilac";
  return (
    <div className="card p-5 flex flex-col gap-2">
      <div className="flex items-center gap-2 text-text-secondary text-xs font-semibold uppercase tracking-wide">
        {Icon && <Icon size={14} />}
        {label}
      </div>
      <div className={`text-2xl font-extrabold ${accentClass}`}>
        {value}
        {unit && <span className="text-sm font-semibold text-text-muted ml-1">{unit}</span>}
      </div>
    </div>
  );
}
