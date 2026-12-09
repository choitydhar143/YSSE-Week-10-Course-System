import { useState } from 'react';
function formatDate(value) {
  const date = new Date(`${value}T00:00:00`);
  return Number.isNaN(date.getTime()) ? value : new Intl.DateTimeFormat('en', { day: 'numeric', month: 'short', year: 'numeric' }).format(date);
}
export default function NoticeCard({ notice }) {
  const [expanded, setExpanded] = useState(false);
  return <article className="flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
    <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
      <span className="rounded-full bg-emerald-50 px-3 py-1.5 text-[11px] font-extrabold uppercase tracking-wide text-emerald-800">{notice.category}</span>
      <time dateTime={notice.date} className="text-xs font-medium text-slate-500">{formatDate(notice.date)}</time>
    </div>
    <h3 className="font-display text-lg font-extrabold leading-snug text-slate-900">{notice.title}</h3>
    <p className="mt-3 flex-1 text-sm leading-7 text-slate-600">{notice.description}</p>
    <div className="mt-5 flex items-center justify-between gap-3 border-t border-slate-100 pt-4">
      <span className="text-xs font-semibold text-emerald-800">{notice.status || 'Published'}</span>
      <button type="button" aria-expanded={expanded} onClick={() => setExpanded(v => !v)} className="text-sm font-extrabold text-emerald-800 hover:text-emerald-600">{expanded ? 'Show less ↑' : 'Read more →'}</button>
    </div>
    {expanded && <div className="mt-3 rounded-xl bg-slate-50 p-4 text-sm leading-6 text-slate-600"><strong className="text-slate-800">Notice details</strong><p className="mt-1">{notice.description}</p><p className="mt-2 text-xs text-slate-500">Demonstration content only — not an official YSSE announcement.</p></div>}
  </article>;
}
