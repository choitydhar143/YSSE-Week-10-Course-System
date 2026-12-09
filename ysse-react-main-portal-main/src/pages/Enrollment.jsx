import { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { courses } from '../data/courses';

const initial = { fullName:'', email:'', phone:'', institution:'', education:'', courseId:'', motivation:'', experience:'' };
function validate(values) {
  const errors = {};
  if (values.fullName.trim().length < 3) errors.fullName = 'Please enter your full name (at least 3 characters).';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.email.trim())) errors.email = 'Please enter a valid email address.';
  if (!/^\+?[0-9\s()-]{10,16}$/.test(values.phone.trim()) || values.phone.replace(/\D/g,'').length < 10 || values.phone.replace(/\D/g,'').length > 15) errors.phone = 'Enter a valid phone number with 10–15 digits.';
  if (values.institution.trim().length < 2) errors.institution = 'Please enter your institution or university.';
  if (!values.education) errors.education = 'Please select your current education level.';
  if (!values.courseId) errors.courseId = 'Please select a course.';
  if (values.motivation.trim().length < 20) errors.motivation = 'Please write at least 20 characters about your motivation.';
  return errors;
}
function Field({label,error,children,required=true}) { return <div><label className="mb-2 block text-sm font-bold text-slate-800">{label}{required&&<span className="text-rose-600"> *</span>}</label>{children}{error&&<p className="mt-1.5 text-xs font-semibold text-rose-600" role="alert">{error}</p>}</div> }
const control = 'min-h-12 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-emerald-600 focus:ring-4 focus:ring-emerald-100';
export default function Enrollment() {
  const { id } = useParams();
  const selected = courses.find(c=>c.id===id);
  const [values,setValues] = useState({...initial,courseId:selected?.id || ''});
  const [errors,setErrors] = useState({});
  const [submitted,setSubmitted] = useState(null);
  const chosen = useMemo(()=>courses.find(c=>c.id===values.courseId),[values.courseId]);
  const change = e => { const {name,value}=e.target; setValues(v=>({...v,[name]:value})); setErrors(v=>({...v,[name]:''})); };
  const reset = () => {setValues({...initial,courseId:selected?.id || ''});setErrors({});setSubmitted(null);};
  const submit = e => {e.preventDefault();const next=validate(values);setErrors(next);if(Object.keys(next).length===0)setSubmitted({...values,courseTitle:chosen.title});};
  if (!selected) return <section className="bg-slate-50 px-4 py-24"><div className="mx-auto max-w-2xl rounded-3xl bg-white p-10 text-center"><h1 className="font-display text-3xl font-extrabold">Course not found</h1><Link to="/courses" className="mt-6 inline-flex rounded-xl bg-emerald-900 px-5 py-3 text-white">Back to courses</Link></div></section>;
  if (submitted) return <section className="bg-slate-50 px-4 py-16 sm:py-24"><div className="mx-auto max-w-2xl rounded-3xl border border-emerald-100 bg-white p-7 shadow-xl sm:p-10"><div className="flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-2xl font-black text-emerald-800">✓</div><p className="mt-6 text-xs font-extrabold uppercase tracking-[.2em] text-emerald-700">Demonstration complete</p><h1 className="mt-2 font-display text-3xl font-extrabold text-slate-950">Your form passed validation!</h1><p className="mt-3 text-sm leading-7 text-slate-600">This is a frontend demonstration. Your information has not been sent to YSSE or stored on a server.</p><div className="mt-7 rounded-2xl bg-slate-50 p-5"><h2 className="font-extrabold text-slate-900">Enrollment summary</h2><dl className="mt-3 grid gap-3 text-sm sm:grid-cols-2">{[['Applicant',submitted.fullName],['Email',submitted.email],['Phone',submitted.phone],['Institution',submitted.institution],['Education level',submitted.education],['Selected course',submitted.courseTitle]].map(([k,v])=><div key={k}><dt className="text-xs font-bold uppercase tracking-wide text-slate-500">{k}</dt><dd className="mt-1 font-semibold text-slate-800">{v}</dd></div>)}</dl><div className="mt-4 border-t border-slate-200 pt-4"><p className="text-xs font-bold uppercase text-slate-500">Motivation</p><p className="mt-1 text-sm leading-6 text-slate-700">{submitted.motivation}</p></div></div><Link to="/courses" className="mt-7 inline-flex rounded-xl bg-emerald-900 px-6 py-3.5 text-sm font-bold text-white">Return to courses</Link></div></section>;
  return <>
    <section className="bg-gradient-to-br from-[#f0f7f1] via-white to-[#f6f8f1] py-12 sm:py-16"><div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8"><Link to={`/courses/${selected.id}`} className="text-sm font-bold text-emerald-800 hover:text-emerald-600">← Back to course details</Link><p className="mt-7 text-xs font-extrabold uppercase tracking-[.2em] text-emerald-700">Course application • Demo form</p><h1 className="mt-3 font-display text-4xl font-extrabold tracking-tight text-slate-950 sm:text-5xl">Start your learning journey.</h1><p className="mt-4 max-w-2xl text-base leading-8 text-slate-600">Complete the form below. Fields marked with an asterisk are required.</p></div></section>
    <section className="px-4 py-12 sm:py-16"><div className="mx-auto max-w-4xl overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl shadow-slate-900/5"><div className="bg-[#103a33] p-6 text-white sm:p-8"><p className="text-xs font-extrabold uppercase tracking-widest text-lime-200">Selected course</p><h2 className="mt-2 font-display text-2xl font-extrabold">{selected.title}</h2><p className="mt-2 text-sm text-emerald-50/80">{selected.category} · {selected.duration} · {selected.level}</p></div>
      <form onSubmit={submit} noValidate className="grid gap-6 p-6 sm:grid-cols-2 sm:p-8">
        <Field label="Full name" error={errors.fullName}><input className={control} name="fullName" value={values.fullName} onChange={change} placeholder="Enter your full name" autoComplete="name"/></Field>
        <Field label="Email address" error={errors.email}><input className={control} type="email" name="email" value={values.email} onChange={change} placeholder="name@example.com" autoComplete="email"/></Field>
        <Field label="Phone number" error={errors.phone}><input className={control} type="tel" name="phone" value={values.phone} onChange={change} placeholder="+880 1XXXXXXXXX" autoComplete="tel"/></Field>
        <Field label="Institution / University" error={errors.institution}><input className={control} name="institution" value={values.institution} onChange={change} placeholder="Your institution"/></Field>
        <Field label="Current education level" error={errors.education}><select className={control} name="education" value={values.education} onChange={change}><option value="">Select education level</option>{['Higher Secondary','Diploma','Undergraduate','Postgraduate','Graduate','Other'].map(x=><option key={x}>{x}</option>)}</select></Field>
        <Field label="Course selection" error={errors.courseId}><select className={control} name="courseId" value={values.courseId} onChange={change}><option value="">Select a course</option>{courses.map(c=><option key={c.id} value={c.id}>{c.title}</option>)}</select></Field>
        <div className="sm:col-span-2"><Field label="Why do you want to join this course?" error={errors.motivation}><textarea className={`${control} min-h-32 resize-y`} name="motivation" value={values.motivation} onChange={change} placeholder="Tell us what you hope to learn (minimum 20 characters)"/></Field><p className="mt-1 text-right text-xs text-slate-400">{values.motivation.length} characters</p></div>
        <div className="sm:col-span-2"><Field label="Relevant experience" required={false} error={errors.experience}><textarea className={`${control} min-h-24 resize-y`} name="experience" value={values.experience} onChange={change} placeholder="Share any relevant experience (optional)"/></Field></div>
        <div className="sm:col-span-2 rounded-xl bg-amber-50 p-4 text-xs leading-6 text-amber-900">Demo notice: This assignment does not require a backend. The form will only validate your entries in the browser and show a sample confirmation. Do not enter sensitive personal information.</div>
        <div className="flex flex-col-reverse gap-3 sm:col-span-2 sm:flex-row sm:justify-end"><button type="button" onClick={reset} className="min-h-12 rounded-xl border border-slate-200 px-6 text-sm font-bold text-slate-700 hover:bg-slate-50">Reset form</button><button type="submit" className="min-h-12 rounded-xl bg-emerald-900 px-7 text-sm font-extrabold text-white hover:bg-emerald-800">Submit demonstration form →</button></div>
      </form>
    </div></section>
  </>;
}
