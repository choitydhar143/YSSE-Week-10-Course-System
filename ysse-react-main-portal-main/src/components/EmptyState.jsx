export default function EmptyState({ title = 'Nothing to show yet', message = 'Please check back later.', action, onAction }) {
  return <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 px-6 py-14 text-center">
    <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-100 text-xl text-emerald-800">○</div>
    <h2 className="mt-4 font-display text-xl font-extrabold text-slate-900">{title}</h2>
    <p className="mt-2 text-sm text-slate-600">{message}</p>
    {action && <button type="button" onClick={onAction} className="mt-5 rounded-full border border-emerald-800 px-5 py-2.5 text-sm font-bold text-emerald-900 hover:bg-emerald-50">{action}</button>}
  </div>;
}
