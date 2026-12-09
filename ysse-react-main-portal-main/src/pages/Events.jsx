import { useMemo, useState } from 'react';
import PageHeader from '../components/PageHeader';
import EventCard from '../components/EventCard';
import LoadingState from '../components/LoadingState';
import ErrorState from '../components/ErrorState';
import EmptyState from '../components/EmptyState';
import useEvents from '../hooks/useEvents';

export default function Events() {
  const { events, loading, error, retry } = useEvents();
  const [category, setCategory] = useState('All');
  const [period, setPeriod] = useState('All');
  const categories = useMemo(() => ['All', ...new Set(events.map(e => e.category))], [events]);
  const filtered = useMemo(() => events.filter(event => {
    const past = new Date(`${event.date}T23:59:59`) < new Date();
    return (category === 'All' || event.category === category) &&
      (period === 'All' || (period === 'Past' ? past : !past));
  }), [events, category, period]);
  const reset = () => { setCategory('All'); setPeriod('All'); };
  const upcomingCount = events.filter(e => new Date(`${e.date}T23:59:59`) >= new Date()).length;

  return <>
    <PageHeader eyebrow="What's happening" title="Events" description="Explore upcoming and past learning, community and leadership events. All listings are fictional sample content."/>
    <section className="py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {!loading && !error && events.length > 0 && <div className="mb-8 flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:flex-row sm:items-center">
          <div className="flex-1"><p className="text-sm font-bold text-slate-800">{events.length} sample events</p><p className="mt-1 text-xs text-slate-500">{upcomingCount} upcoming · {events.length - upcomingCount} past</p></div>
          <label className="flex flex-col gap-1 text-xs font-bold text-slate-600">Category
            <select className="min-h-11 min-w-44 rounded-xl border border-slate-200 bg-white px-3 text-sm font-normal text-slate-700" value={category} onChange={e => setCategory(e.target.value)}>{categories.map(c => <option key={c} value={c}>{c}</option>)}</select>
          </label>
          <label className="flex flex-col gap-1 text-xs font-bold text-slate-600">Event status
            <select className="min-h-11 min-w-40 rounded-xl border border-slate-200 bg-white px-3 text-sm font-normal text-slate-700" value={period} onChange={e => setPeriod(e.target.value)}><option value="All">All events</option><option value="Upcoming">Upcoming</option><option value="Past">Past</option></select>
          </label>
          <button type="button" onClick={reset} className="self-end rounded-xl border border-slate-200 px-4 py-3 text-sm font-bold text-slate-700 hover:bg-slate-50">Reset filters</button>
        </div>}
        {loading ? <LoadingState label="Loading events"/> : error ? <ErrorState message={error} onRetry={retry}/> :
          events.length === 0 ? <EmptyState title="No events available" message="There are currently no sample events to display."/> :
          filtered.length ? <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">{filtered.map(event => <EventCard key={event.id} event={event}/>)}</div> :
          <EmptyState title={period === 'Upcoming' ? 'No upcoming events found' : 'No matching events'} message="No event matches the selected category and status. Reset the filters to see all events." action="Reset filters" onAction={reset}/>
        }
        <p className="mt-7 text-xs text-slate-500">Demonstration content only — event dates, times and locations are fictional sample data, not verified YSSE events.</p>
      </div>
    </section>
  </>;
}
