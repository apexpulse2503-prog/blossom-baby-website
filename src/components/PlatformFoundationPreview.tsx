import { useMemo, useState } from 'react';
import { Apple, BarChart3, Building2, Chrome, LayoutDashboard, Mail, ShieldCheck, Sparkles, Users } from 'lucide-react';
import {
  adInventorySlots,
  advertiserRegistrationFlow,
  internalCrmMockSnapshot,
  internalCrmScreens,
  userRegistrationFlow,
  type AdInventorySlotId,
  type RegistrationFlow,
} from '../platform/frontendFoundation';

const inputClass = 'min-h-12 w-full rounded-2xl border border-primary/15 bg-white/85 px-4 text-sm text-text-primary shadow-soft outline-none transition focus:border-primary/40 focus:ring-4 focus:ring-primary/10';

export function RegistrationFoundationPreview({ kind = 'family' }: { kind?: 'family' | 'advertiser' }) {
  const flow: RegistrationFlow = kind === 'family' ? userRegistrationFlow : advertiserRegistrationFlow;
  const [prepared, setPrepared] = useState(false);

  return (
    <section className="card-base mx-auto max-w-3xl p-6 sm:p-8" aria-label={flow.title}>
      <div className="mb-8 flex items-start gap-4">
        <div className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-primary/10 text-primary"><Sparkles size={21} /></div>
        <div><p className="mb-1 text-xs font-bold uppercase tracking-[.18em] text-primary">Frontend preview</p><h2 className="font-serif text-3xl font-bold text-text-primary">{flow.title}</h2><p className="mt-2 text-sm leading-relaxed text-text-secondary">{flow.description}</p></div>
      </div>

      {kind === 'family' && <div className="mb-6 grid gap-3 sm:grid-cols-3">
        {flow.providers.map((provider) => <button key={provider} type="button" className="btn-secondary justify-center" onClick={() => setPrepared(true)}>{provider === 'google' ? <Chrome size={17} /> : provider === 'apple' ? <Apple size={17} /> : <Mail size={17} />}<span className="capitalize">{provider}</span></button>)}
      </div>}

      <form className="grid gap-4 sm:grid-cols-2" onSubmit={(event) => { event.preventDefault(); setPrepared(true); }}>
        {flow.fields.map((field) => <label key={field.id} className="grid gap-2 text-sm font-semibold text-text-primary"><span>{field.label}{field.required && <span className="text-primary"> *</span>}</span>{field.type === 'select' ? <select className={inputClass} required={field.required} defaultValue=""><option value="" disabled>Select</option>{field.options?.map((option) => <option key={option}>{option}</option>)}</select> : <input className={inputClass} type={field.type} required={field.required} placeholder={field.placeholder} />}</label>)}
        <div className="sm:col-span-2 mt-2 flex flex-wrap items-center justify-between gap-4"><p className="flex items-center gap-2 text-xs text-text-secondary"><ShieldCheck size={15} className="text-accent-dark" />Preview only. No data is transmitted or stored.</p><button className="btn-primary" type="submit">Prepare registration</button></div>
      </form>
      {prepared && <p role="status" className="mt-5 rounded-2xl border border-accent/40 bg-accent/15 p-4 text-sm font-medium text-text-primary">The frontend state is ready for a future consented integration.</p>}
    </section>
  );
}

export function AdInventoryPlaceholder({ slotId }: { slotId: AdInventorySlotId }) {
  const slot = useMemo(() => adInventorySlots.find(({ id }) => id === slotId)!, [slotId]);
  return <aside className="planned-state card-base flex min-h-32 items-center gap-4 p-5" aria-label={slot.label}><div className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-gold/15 text-gold-dark"><Building2 size={20} /></div><div><span className="section-tag mb-2">Reserved placement</span><h3 className="font-semibold text-text-primary">{slot.label}</h3><p className="mt-1 text-xs text-text-secondary">{slot.format} · family-safe review required · no ad network connected</p></div></aside>;
}

export function InternalCrmFoundationPreview() {
  const icons = [LayoutDashboard, Users, Building2, BarChart3, Sparkles, ShieldCheck, Mail, ShieldCheck];
  return <section className="overflow-hidden rounded-4xl border border-white/80 bg-white/80 shadow-float backdrop-blur-xl"><header className="flex flex-wrap items-center justify-between gap-4 border-b border-primary/10 p-6"><div><p className="text-xs font-bold uppercase tracking-[.18em] text-primary">Internal CRM foundation</p><h2 className="mt-1 font-serif text-3xl font-bold text-text-primary">Blossom Baby workspace</h2></div><span className="section-tag">{internalCrmMockSnapshot.label}</span></header><div className="grid lg:grid-cols-[15rem_1fr]"><nav className="grid content-start gap-1 border-r border-primary/10 bg-bg/70 p-4" aria-label="CRM sections">{internalCrmScreens.map((screen, index) => { const Icon = icons[index]; return <button key={screen} type="button" className="flex min-h-11 items-center gap-3 rounded-xl px-3 text-left text-sm font-semibold text-text-secondary transition hover:bg-white hover:text-primary"><Icon size={17} />{screen}</button>; })}</nav><div className="p-6"><div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">{internalCrmMockSnapshot.metrics.map(({ id, status }) => <article key={id} className="card-base p-5"><p className="text-xs font-bold uppercase tracking-wider text-text-secondary">{id.replace('-', ' ')}</p><p className="mt-3 font-serif text-2xl font-bold text-text-primary">—</p><p className="mt-1 text-xs text-text-secondary">{status.split('-').join(' ')}</p></article>)}</div></div></div></section>;
}
