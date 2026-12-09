import { useMemo, useState } from 'react';
import PageHeader from '../components/PageHeader';
import CourseCard from '../components/CourseCard';
import { courses } from '../data/courses';

export default function Courses() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const [level, setLevel] = useState('All');
  const categories = ['All', ...new Set(courses.map(c => c.category))];
  const visible = useMemo(() => courses.filter(course => {
    const q = query.trim().toLowerCase();
    return (!q || `${course.title} ${course.description}`.toLowerCase().includes(q))
      && (category === 'All' || course.category === category)
      && (level === 'All' || course.level === level);
  }), [query, category, level]);
  const reset = () => { setQuery(''); setCategory('All'); setLevel('All'); };
  return <>
    <PageHeader eyebrow="YSSE Learning • Sample catalogue" title={<>Explore courses. <span className="text-emerald-700">Build what’s next.</span></>} description="Discover practical sample learning experiences in leadership, entrepreneurship, communication, technology and community innovation."/>
    <section className="py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
          <div className="grid gap-4 md:grid-cols-[1.5fr_1fr_1fr_auto] md:items-end">
            <label className="block"><span className="mb-2 block text-xs font-extrabold uppercase tracking-wider text-slate-600">Search courses</span><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search by title or description" className="min-h-12 w-full rounded-xl border border-slate-200 px-4 text-sm outline-none transition focus:border-emerald-600 focus:ring-4 focus:ring-emerald-100"/></label>
            <label className="block"><span className="mb-2 block text-xs font-extrabold uppercase tracking-wider text-slate-600">Category</span><select value={category} onChange={e=>setCategory(e.target.value)} className="min-h-12 w-full rounded-xl border border-slate-200 bg-white px-4 text-sm outline-none focus:border-emerald-600">{categories.map(c=><option key={c}>{c}</option>)}</select></label>
            <label className="block"><span className="mb-2 block text-xs font-extrabold uppercase tracking-wider text-slate-600">Difficulty</span><select value={level} onChange={e=>setLevel(e.target.value)} className="min-h-12 w-full rounded-xl border border-slate-200 bg-white px-4 text-sm outline-none focus:border-emerald-600">{['All','Beginner','Intermediate','Advanced'].map(l=><option key={l}>{l}</option>)}</select></label>
            <button type="button" onClick={reset} className="min-h-12 rounded-xl border border-slate-200 px-5 text-sm font-bold text-slate-700 transition hover:border-emerald-700 hover:text-emerald-800">Reset filters</button>
          </div>
        </div>
        <div className="mb-6 flex flex-wrap items-end justify-between gap-3"><div><p className="text-xs font-extrabold uppercase tracking-[.18em] text-emerald-700">Learning pathways</p><h2 className="mt-2 font-display text-2xl font-extrabold text-slate-950 sm:text-3xl">Find your next skill</h2></div><p className="text-sm font-semibold text-slate-500">{visible.length} of {courses.length} courses</p></div>
        {visible.length ? <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{visible.map(course=><CourseCard key={course.id} course={course}/>)}</div> : <div className="rounded-3xl border border-dashed border-slate-300 bg-slate-50 px-6 py-16 text-center"><h3 className="font-display text-xl font-extrabold text-slate-900">No matching courses found</h3><p className="mt-2 text-sm text-slate-600">Try another keyword or change your filters.</p><button onClick={reset} className="mt-5 rounded-xl bg-emerald-900 px-5 py-3 text-sm font-bold text-white">Clear filters</button></div>}
        <p className="mt-8 rounded-2xl bg-amber-50 p-4 text-xs leading-6 text-amber-900">Content notice: Courses, durations and enrollment statuses on this page are illustrative sample data for a student assignment. They are not confirmed official YSSE programmes or real enrollment opportunities.</p>
      </div>
    </section>
  </>;
}
