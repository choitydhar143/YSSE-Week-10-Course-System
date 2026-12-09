import { useMemo, useState } from 'react';
import PageHeader from '../components/PageHeader';
import NoticeCard from '../components/NoticeCard';
import LoadingState from '../components/LoadingState';
import ErrorState from '../components/ErrorState';
import EmptyState from '../components/EmptyState';
import useNotices from '../hooks/useNotices';

export default function Notices() {
  const { notices, loading, error, retry } = useNotices();
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const categories = useMemo(() => ['All', ...new Set(notices.map(n => n.category))], [notices]);
  const filtered = useMemo(() => notices.filter(n =>
    (category === 'All' || n.category === category) &&
    `${n.title} ${n.description}`.toLowerCase().includes(query.trim().toLowerCase())
  ), [notices, query, category]);
  const clearFilters = () => { setQuery(''); setCategory('All'); };

  return <>
    <PageHeader eyebrow="Updates & announcements" title="Notices" description="Browse announcements and updates. All entries are illustrative sample content for this portal assignment."/>
    <section className="py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {!loading && !error && notices.length > 0 && <div className="mb-8 flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:flex-row">
          <label className="flex min-h-12 flex-1 items-center gap-3 rounded-xl bg-slate-50 px-4">
            <span className="text-xl text-slate-400" aria-hidden="true">⌕</span>
            <input className="w-full bg-transparent text-sm outline-none placeholder:text-slate-400" value={query} onChange={e => setQuery(e.target.value)} placeholder="Search by notice title or description..." aria-label="Search notices"/>
          </label>
          <select className="min-h-12 rounded-xl border border-slate-200 bg-white px-4 text-sm text-slate-700 outline-none focus:border-emerald-600" value={category} onChange={e => setCategory(e.target.value)} aria-label="Filter notices by category">
            {categories.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
          <button onClick={clearFilters} type="button" className="rounded-xl border border-slate-200 px-4 py-3 text-sm font-bold text-slate-700 hover:bg-slate-50">Reset</button>
        </div>}
        {loading ? <LoadingState label="Loading notices"/> : error ? <ErrorState message={error} onRetry={retry}/> :
          notices.length === 0 ? <EmptyState title="No notices available" message="There are currently no published sample notices. Please check again later."/> :
          <>
            <div className="mb-6 text-sm text-slate-500">Showing <strong className="text-slate-800">{filtered.length}</strong> of {notices.length} notices</div>
            {filtered.length ? <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">{filtered.map(n => <NoticeCard key={n.id} notice={n}/>)}</div> :
              <EmptyState title="No matching notices" message="No notice matches your search and selected category. Try a different keyword or reset the filters." action="Clear filters" onAction={clearFilters}/>}
          </>
        }
        <p className="mt-7 text-xs text-slate-500">Demonstration content only — these notices are fictional examples, not official YSSE announcements.</p>
      </div>
    </section>
  </>;
}
