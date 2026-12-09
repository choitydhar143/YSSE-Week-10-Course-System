function formatDate(value) {
  const date = new Date(`${value}T00:00:00`);
  return Number.isNaN(date.getTime()) ? value : new Intl.DateTimeFormat('en', { day: 'numeric', month: 'short', year: 'numeric' }).format(date);
}
export default function EventCard({ event }) {
  const isPast = new Date(`${event.date}T23:59:59`) < new Date();
  return <article className="flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
    <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
      <span className="rounded-full bg-emerald-50 px-3 py-1.5 text-[11px] font-extrabold uppercase tracking-wide text-emerald-800">{event.category}</span>
      <span className={`rounded-full px-3 py-1.5 text-[11px] font-bold ${isPast ? 'bg-slate-100 text-slate-600' : 'bg-lime-100 text-emerald-900'}`}>{isPast ? 'Past event' : 'Upcoming'}</span>
    </div>
    <h3 className="font-display text-lg font-extrabold leading-snug text-slate-900">{event.title}</h3>
    <p className="mt-3 flex-1 text-sm leading-7 text-slate-600">{event.description}</p>
    <div className="mt-5 space-y-2 border-t border-slate-100 pt-4 text-sm text-slate-600">
      <p><span className="mr-2 text-emerald-800">▦</span><time dateTime={event.date}>{formatDate(event.date)}</time></p>
      <p><span className="mr-2 text-emerald-800">◷</span>{event.time}</p>
      <p><span className="mr-2 text-emerald-800">⌖</span>{event.location}</p>
    </div>
  </article>;
}
