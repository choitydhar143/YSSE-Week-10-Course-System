export default function ErrorState({ message, onRetry }) {
  return <div role="alert" className="rounded-2xl border border-red-200 bg-red-50 px-6 py-12 text-center">
    <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-red-100 text-xl text-red-700">!</div>
    <h2 className="mt-4 font-display text-xl font-extrabold text-slate-900">We couldn't load the content</h2>
    <p className="mx-auto mt-2 max-w-lg text-sm leading-6 text-slate-600">{message || 'Please check your connection and try again.'}</p>
    <button type="button" onClick={onRetry} className="mt-5 rounded-full bg-emerald-900 px-6 py-3 text-sm font-bold text-white transition hover:bg-emerald-800 focus:outline-none focus:ring-2 focus:ring-emerald-600 focus:ring-offset-2">Try again</button>
  </div>;
}
