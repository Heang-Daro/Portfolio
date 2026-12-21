export function EmptyState({ icon: Icon, title, description, action = null }) {
  return (
    <div className="rounded-2xl border border-dashed border-slate-800 bg-slate-900/30 px-6 py-12 text-center">
      {Icon && (
        <div className="mx-auto mb-3 h-11 w-11 rounded-xl bg-slate-800/80 border border-slate-700/70 flex items-center justify-center text-slate-400">
          <Icon className="h-5 w-5" />
        </div>
      )}
      {title && <h2 className="text-sm font-semibold text-white">{title}</h2>}
      {description && <p className="mt-1 text-sm text-slate-400 max-w-md mx-auto">{description}</p>}
      {action && <div className="mt-5 flex justify-center">{action}</div>}
    </div>
  );
}
