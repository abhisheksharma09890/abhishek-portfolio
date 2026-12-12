'use client';
import { useState, type FormEvent } from 'react';
import { ArrowRight } from 'lucide-react';
import { cue } from '@/components/sound/cue';
import { flight } from '@/content/flight';
import s from './contact.module.css';

const FORM_ID = process.env.NEXT_PUBLIC_FORMSPREE_ID;
const CHECK_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;
const { pass } = flight;

type Turnstile = { reset: () => void };

export function BoardingPass() {
  const [state, setState] = useState<'idle' | 'sending' | 'sent'>('idle');
  const [error, setError] = useState<keyof typeof pass.errors | null>(null);

  /** The human check is only fetched once someone starts filling in the form. */
  const loadCheck = () => {
    if (!CHECK_KEY || document.getElementById('turnstile')) return;
    const js = document.createElement('script');
    js.id = 'turnstile';
    js.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js';
    js.async = true;
    document.head.append(js);
  };

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const email = form.elements.namedItem('email') as HTMLInputElement;
    if (!email.value.trim() || !email.validity.valid) {
      setError('email');
      email.focus();
      return;
    }
    if (!FORM_ID) return setError('offline');
    if (CHECK_KEY && !data.get('cf-turnstile-response')) return setError('check');
    setError(null);
    setState('sending');
    try {
      const res = await fetch(`https://formspree.io/f/${FORM_ID}`, {
        method: 'POST',
        body: data,
        headers: { Accept: 'application/json' },
      });
      if (!res.ok) throw new Error(String(res.status));
      setState('sent');
      cue('chime');
    } catch {
      setState('idle');
      setError('failed');
      (window as { turnstile?: Turnstile }).turnstile?.reset();
    }
  }

  const label = (k: keyof typeof pass.fields) => (
    <span>
      {pass.fields[k].label}
      <span className="sr"> ({pass.fields[k].hint})</span>
    </span>
  );
  const sent = state === 'sent';

  return (
    <div className={`rise ${s.passWrap}`}>
      <form
        className={`holo ${s.pass}`}
        aria-label="Contact form"
        noValidate
        onSubmit={submit}
        onFocus={loadCheck}
      >
        <span className={s.shine} aria-hidden="true" />
        <div className={s.main}>
          <div className="flex flex-wrap justify-between gap-x-4 font-mono text-[10px] tracking-[.08em] text-muted-2">
            <span>{pass.title}</span>
            <span>{pass.flight}</span>
          </div>
          <div className={s.fields}>
            <label>
              {label('name')}
              <input
                name="name"
                type="text"
                autoComplete="name"
                placeholder={pass.fields.name.placeholder}
                readOnly={sent}
              />
            </label>
            <label>
              {label('company')}
              <input
                name="company"
                type="text"
                autoComplete="organization"
                placeholder={pass.fields.company.placeholder}
                readOnly={sent}
              />
            </label>
            <label className={s.full}>
              {label('email')}
              <input
                name="email"
                type="email"
                required
                autoComplete="email"
                placeholder={pass.fields.email.placeholder}
                aria-invalid={error === 'email' || undefined}
                aria-describedby={error === 'email' ? 'pass-error' : undefined}
                onChange={() => error === 'email' && setError(null)}
                readOnly={sent}
              />
            </label>
            <label className={s.full}>
              {label('message')}
              <textarea
                name="message"
                rows={2}
                placeholder={pass.fields.message.placeholder}
                readOnly={sent}
              />
            </label>
          </div>
          {/* Honeypot: people never see it, bots fill it and Formspree drops the message. */}
          <div className={s.trap} aria-hidden="true">
            <input name="_gotcha" type="text" tabIndex={-1} autoComplete="off" />
          </div>
          {CHECK_KEY && !sent && (
            <div className="cf-turnstile" data-sitekey={CHECK_KEY} data-size="flexible" />
          )}
          <p id="pass-error" role="alert" className={s.error}>
            {error && pass.errors[error]}
          </p>
          <p className="text-[11px] text-muted-2">{pass.note}</p>
        </div>
        <div className={s.stub}>
          <p className="font-mono text-[9.5px] leading-[1.7] text-muted-2">
            TO
            <br />
            <b className="font-serif text-[26px] leading-tight font-normal text-ink">{pass.to}</b>
            <br />
            {pass.gate}
          </p>
          <div role="status">
            {sent && (
              <div className={s.stamp} data-testid="stamp">
                {pass.done}
                <small>{pass.doneSub}</small>
              </div>
            )}
          </div>
          {!sent && (
            <button type="submit" className="pill pill-dark" disabled={state === 'sending'}>
              {state === 'sending' ? pass.sending : pass.submit}
              <ArrowRight size={14} aria-hidden="true" />
            </button>
          )}
        </div>
      </form>
    </div>
  );
}
