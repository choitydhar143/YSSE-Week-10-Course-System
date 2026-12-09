export default function LoadingState({ label = 'Loading content...' }) {
  return <div role="status" aria-live="polite" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
    {[1,2,3].map(item => <div key={item} className="animate-pulse rounded-2xl border border-slate-200 bg-white p-6">
      <div className="h-4 w-28 rounded bg-slate-200"/><div className="mt-5 h-6 w-4/5 rounded bg-slate-200"/>
      <div className="mt-4 h-3 w-full rounded bg-slate-100"/><div className="mt-2 h-3 w-5/6 rounded bg-slate-100"/>
      <span className="sr-only">{label}</span>
    </div>)}
  </div>;
}
