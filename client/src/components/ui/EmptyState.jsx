export default function EmptyState({ icon: Icon, title, description, action }) {
  return (
    <div className="card flex flex-col items-center justify-center text-center gap-3 py-16 px-6">
      {Icon && (
        <div className="h-14 w-14 rounded-2xl bg-bg-elevated border border-border flex items-center justify-center text-accent-cyan mb-1">
          <Icon size={24} />
        </div>
      )}
      <h3 className="text-lg font-bold text-text-primary">{title}</h3>
      {description && <p className="text-sm text-text-secondary max-w-sm">{description}</p>}
      {action && <div className="mt-2">{action}</div>}
    </div>
  );
}
