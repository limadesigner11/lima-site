import { useState } from 'react'
import { useI18n } from '../i18n/I18nProvider'
import { budgets, companySizes, contact, projectTypes } from '../data/content'
import { asset } from '../lib/asset'
import Badge from './Badge'
import Select from './Select'
import SplitText from './SplitText'
import Magnetic from './Magnetic'
import { ArrowUpRight, Mail } from './Icons'

type Form = { name: string; email: string; type: string; message: string; size: string; budget: string }
const empty: Form = { name: '', email: '', type: '', message: '', size: '', budget: '' }

/**
 * Sem backend: ao enviar, monta a mensagem e abre o e-mail já preenchido.
 * Para receber direto na caixa de entrada, troque o submit por Formspree/Resend (ver README).
 */
export default function Contact() {
  const { t, l, lang } = useI18n()
  const [form, setForm] = useState<Form>(empty)
  const [error, setError] = useState(false)
  const [ready, setReady] = useState(false)

  const set = (k: keyof Form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((f) => ({ ...f, [k]: e.target.value }))
    setError(false)
  }
  const pick = (k: keyof Form) => (v: string) => { setForm((f) => ({ ...f, [k]: v })); setError(false) }

  const message = [
    lang === 'pt' ? `Olá, Matheus! Sou ${form.name}.` : `Hi Matheus! I'm ${form.name}.`,
    form.type ? `${t('fType')}: ${form.type}` : null,
    form.size ? `${t('fSize')}: ${form.size}` : null,
    form.budget ? `${t('fBudget')}: ${form.budget}` : null,
    '',
    form.message,
    '',
    `${t('fEmail')}: ${form.email}`,
  ].filter((x): x is string => typeof x === 'string').join('\n')

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    const okEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)
    if (!form.name.trim() || !okEmail || !form.message.trim()) { setError(true); return }
    setReady(true)
  }

  const mailto = `mailto:${contact.email}?subject=${encodeURIComponent(`${t('navCta')} — ${form.name}`)}&body=${encodeURIComponent(message)}`

  return (
    <section className="contact" id="contato">
      <img className="contact__bg" src={asset('images/hero.webp')} alt="" loading="lazy" />
      <div className="contact__shade" aria-hidden />
      <div className="container contact__grid">
        <div className="contact__text">
          <div data-reveal><Badge>{t('contactEyebrow')}</Badge></div>
          <SplitText text={t('contactTitle')} key={t('contactTitle')} />
          <p data-reveal>{t('contactText')}</p>
        </div>

        <div className="contact__card" data-reveal>
          {!ready ? (
            <form onSubmit={submit} noValidate>
              <input className="input" name="name" autoComplete="name" maxLength={80} placeholder={t('fName')} aria-label={t('fName')} value={form.name} onChange={set('name')} />
              <input className="input" name="email" type="email" autoComplete="email" maxLength={120} placeholder={t('fEmail')} aria-label={t('fEmail')} value={form.email} onChange={set('email')} />
              <Select name="type" value={form.type} onChange={pick('type')} placeholder={t('fType')} options={projectTypes.map(l)} />
              <div className="area"><textarea className="input input--area" name="message" rows={4} maxLength={1000} placeholder={t('fMessage')} aria-label={t('fMessage')} value={form.message} onChange={set('message')} /><span className={`area__count ${form.message.length >= 950 ? 'is-near' : ''}`} aria-live="polite">{form.message.length}/1000</span></div>
              <div className="field-row">
                <Select name="size" value={form.size} onChange={pick('size')} placeholder={t('fSize')} options={companySizes.map(l)} />
                <Select name="budget" value={form.budget} onChange={pick('budget')} placeholder={t('fBudget')} options={budgets.map(l)} />
              </div>
              {error && <p className="form__error" role="alert">{t('fRequired')}</p>}
              <Magnetic strength={0.12}><button type="submit" className="btn btn--red btn--block btn--form"><span className="roll"><span className="roll__in" data-text={t('fSubmit')}>{t('fSubmit')}</span></span> <ArrowUpRight size={16} className="btn__arrow" /></button></Magnetic>
            </form>
          ) : (
            <div className="form__ready" role="status">
              <h3>{t('fReadyTitle')}</h3>
              <p>{t('fReadyText')}</p>
              <a className="btn btn--red btn--block" href={mailto}><Mail size={17} /> {t('fMail')}</a>
              <small>{contact.email}</small>
              <button type="button" className="link-btn" onClick={() => setReady(false)}>{t('fBack')}</button>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
