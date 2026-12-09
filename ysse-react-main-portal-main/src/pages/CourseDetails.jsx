import { Link, useParams } from 'react-router-dom';
import { courses } from '../data/courses';

export default function CourseDetails() {
  const { id } = useParams();
  const course = courses.find(item => item.id === id);
  if (!course) return <section className="bg-slate-50 px-4 py-24"><div className="mx-auto max-w-2xl rounded-3xl bg-white p-10 text-center shadow-sm"><p className="text-xs font-extrabold uppercase tracking-widest text-rose-600">404 • Course not found</p><h1 className="mt-4 font-display text-3xl font-extrabold text-slate-950">We couldn’t find this course.</h1><p className="mt-3 text-slate-600">The course link may be incorrect or the course may not exist.</p><Link to="/courses" className="mt-7 inline-flex rounded-xl bg-emerald-900 px-5 py-3 text-sm font-bold text-white">← Back to courses</Link></div></section>;
  return <>
    <section className="bg-[#103a33] py-10 text-white sm:py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Link to="/courses" className="inline-flex text-sm font-semibold text-emerald-100 hover:text-white">← Back to courses</Link>
        <div className="mt-8 grid items-center gap-9 lg:grid-cols-[1.1fr_.9fr]">
          <div><div className="flex flex-wrap gap-2"><span className="rounded-full bg-white/10 px-3 py-1.5 text-xs font-bold">{course.category}</span><span className="rounded-full bg-lime-200 px-3 py-1.5 text-xs font-bold text-emerald-950">{course.enrollmentStatus}</span></div><h1 className="mt-5 max-w-3xl font-display text-4xl font-extrabold tracking-tight sm:text-5xl">{course.title}</h1><p className="mt-5 max-w-2xl text-base leading-8 text-emerald-50/80">{course.description}</p><div className="mt-7 flex flex-wrap gap-3 text-sm font-bold"><span className="rounded-xl bg-white/10 px-4 py-3">{course.duration}</span><span className="rounded-xl bg-white/10 px-4 py-3">{course.level}</span><span className="rounded-xl bg-white/10 px-4 py-3">{course.hours} learning hours</span></div><Link to={`/courses/${course.id}/enroll`} className="mt-8 inline-flex rounded-xl bg-lime-300 px-6 py-4 text-sm font-extrabold text-emerald-950 shadow-lg transition hover:bg-lime-200">Enroll now <span className="ml-2">→</span></Link></div>
          <div className="h-64 overflow-hidden rounded-3xl border border-white/15 shadow-2xl sm:h-80"><img src={course.image} alt={course.title} className="h-full w-full object-cover"/></div>
        </div>
      </div>
    </section>
    <section className="py-14 sm:py-20"><div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[1.45fr_.75fr] lg:px-8">
      <div><p className="text-xs font-extrabold uppercase tracking-[.2em] text-emerald-700">Course overview</p><h2 className="mt-3 font-display text-3xl font-extrabold text-slate-950">Learn with purpose.<br/><span className="text-emerald-700">Apply with confidence.</span></h2><p className="mt-5 text-base leading-8 text-slate-600">{course.overview}</p>
        <h3 className="mt-10 font-display text-xl font-extrabold text-slate-900">Learning objectives</h3><ul className="mt-4 space-y-3">{course.objectives.map(item=><li key={item} className="flex gap-3 text-sm leading-7 text-slate-700"><span className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-xs font-black text-emerald-800">✓</span>{item}</li>)}</ul>
        <h3 className="mt-10 font-display text-xl font-extrabold text-slate-900">Course content / curriculum</h3><ol className="mt-4 space-y-3">{course.curriculum.map((item,i)=><li key={item} className="flex items-center gap-4 rounded-xl border border-slate-200 p-4"><span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-slate-100 text-sm font-extrabold text-slate-600">{String(i+1).padStart(2,'0')}</span><span className="text-sm font-semibold text-slate-700">{item}</span></li>)}</ol>
      </div>
      <aside className="h-fit rounded-3xl border border-slate-200 bg-slate-50 p-7"><h3 className="font-display text-xl font-extrabold text-slate-900">Course information</h3>{[['Category',course.category],['Duration',course.duration],['Difficulty',course.level],['Estimated hours',`${course.hours} hours`],['Enrollment status',course.enrollmentStatus]].map(([k,v])=><div key={k} className="border-b border-slate-200 py-4"><span className="block text-[10px] font-extrabold uppercase tracking-widest text-slate-500">{k}</span><strong className="mt-1 block text-sm text-slate-800">{v}</strong></div>)}<h4 className="mt-6 text-sm font-extrabold text-slate-900">Prerequisites</h4><p className="mt-2 text-sm leading-7 text-slate-600">{course.prerequisites}</p><div className="mt-5 rounded-xl bg-amber-50 p-4 text-xs leading-6 text-amber-900">{course.enrollmentInfo}</div><Link to={`/courses/${course.id}/enroll`} className="mt-6 flex min-h-12 items-center justify-center rounded-xl bg-emerald-900 px-5 text-sm font-extrabold text-white hover:bg-emerald-800">Continue to enrollment →</Link></aside>
    </div></section>
  </>;
}
