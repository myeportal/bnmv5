export function AccessStatePanel({
  state,
  title,
  summary,
}: {
  state: 'visitor' | 'signed_up' | 'wallet_connected' | 'premium_active';
  title: string;
  summary: string;
}) {
  const tone = {
    visitor: 'border-white/10 bg-white/[0.04] text-slate-200',
    signed_up: 'border-cyan-400/20 bg-cyan-400/10 text-cyan-50',
    wallet_connected: 'border-violet-400/20 bg-violet-400/10 text-violet-50',
    premium_active: 'border-emerald-400/20 bg-emerald-400/10 text-emerald-50',
  }[state];

  return (
    <div className={`rounded-[1.5rem] border p-5 ${tone}`}>
      <p className="text-xs uppercase tracking-[0.22em] opacity-80">Access state</p>
      <h3 className="mt-2 text-lg font-semibold">{title}</h3>
      <p className="mt-3 text-sm leading-7 opacity-90">{summary}</p>
    </div>
  );
}
