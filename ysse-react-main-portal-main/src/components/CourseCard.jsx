import { Link } from 'react-router-dom';

export default function CourseCard({ course }) {
  return <article className="group overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-emerald-950/10">
    <Link to={`/courses/${course.id}`} className="relative block h-52 overflow-hidden bg-emerald-50">
      <img src={course.image} alt={course.title} loading="lazy" className="h-full w-full object-cover transition duration-500 group-hover:scale-105"/>
      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent"/>
      <span className="absolute bottom-4 left-4 rounded-full bg-white/95 px-3 py-1.5 text-xs font-bold text-emerald-900">{course.category}</span>
      <span className="absolute right-4 top-4 rounded-full bg-emerald-100 px-3 py-1.5 text-xs font-extrabold text-emerald-900">{course.enrollmentStatus}</span>
    </Link>
    <div className="p-6">
      <div className="flex flex-wrap items-center gap-2 text-xs font-bold text-slate-500"><span className="rounded-full bg-slate-100 px-3 py-1.5">{course.duration}</span><span className="rounded-full bg-slate-100 px-3 py-1.5">{course.level}</span></div>
      <h2 className="mt-4 font-display text-xl font-extrabold leading-snug text-slate-900">{course.title}</h2>
      <p className="mt-3 min-h-[68px] text-sm leading-7 text-slate-600">{course.description}</p>
      <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
        <span className="text-xs font-semibold text-slate-500">{course.hours} learning hours</span>
        <Link to={`/courses/${course.id}`} className="inline-flex items-center gap-2 rounded-xl bg-emerald-900 px-4 py-3 text-sm font-bold text-white transition hover:bg-emerald-800">View details <span aria-hidden="true">→</span></Link>
      </div>
    </div>
  </article>;
}
