export function FormField({ label, htmlFor, error, hint, required = false, icon: Icon, children }) {
  return (
    <div className="space-y-1.5">
      {label && (
        <label htmlFor={htmlFor} className="flex items-center gap-2 text-sm font-medium text-slate-200">
          {Icon && <Icon className="h-4 w-4 text-slate-400 shrink-0" />}
          <span>
            {label}
            {required && <span className="text-rose-400 ml-0.5">*</span>}
          </span>
        </label>
      )}
      {children}
      {hint && !error && <p className="text-xs text-slate-400">{hint}</p>}
      {error && <p className="text-xs text-rose-400">{error}</p>}
    </div>
  );
}
