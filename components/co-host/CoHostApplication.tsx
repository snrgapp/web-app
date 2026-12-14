'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { submitCoHostAction } from '@/app/actions/co-host'
import { cn } from '@/lib/utils'

const STEPS = [
  { key: 'welcome', label: 'Paso 0 · Bienvenida' },
  { key: 'basics', label: 'Paso 1 · Datos básicos', title: 'Información personal' },
  { key: 'profile', label: 'Paso 2 · Perfil y trayectoria', title: 'Tu experiencia' },
  { key: 'network', label: 'Paso 3 · Red y alcance', title: 'Comunidad y espacios' },
  { key: 'motivation', label: 'Paso 4 · Motivación y valores', title: 'Propósito' },
  { key: 'commitment', label: 'Paso 5 · Compromiso y disponibilidad', title: 'Dedicación y rol' },
  { key: 'model', label: 'Paso 6 · Modelo y expectativas', title: 'Alineación' },
  { key: 'close', label: 'Paso 7 · Cierre', title: 'Últimos detalles' },
] as const

type FormState = {
  full_name: string
  email: string
  whatsapp: string
  city_live: string
  city_host: string
  social_link: string
  current_role: string
  years_experience: string
  past_events: string
  invite_reach: string
  know_venues: string
  venues_list: string
  why_cohost: string
  meaning_connect: string
  hours_month: string
  quarterly_commitment: string
  follow_methodology: string
  comfort_scale: string
  expectations: string[]
  revenue_model: string
  conflict_interest: string
  conflict_detail: string
  referral_source: string
  referral_detail: string
  consent: boolean
}

const emptyForm: FormState = {
  full_name: '',
  email: '',
  whatsapp: '',
  city_live: '',
  city_host: '',
  social_link: '',
  current_role: '',
  years_experience: '',
  past_events: '',
  invite_reach: '',
  know_venues: '',
  venues_list: '',
  why_cohost: '',
  meaning_connect: '',
  hours_month: '',
  quarterly_commitment: '',
  follow_methodology: '',
  comfort_scale: '',
  expectations: [],
  revenue_model: '',
  conflict_interest: '',
  conflict_detail: '',
  referral_source: '',
  referral_detail: '',
  consent: false,
}

const inputClass =
  'form-input-custom w-full bg-white border border-[#c5c6cd] rounded-lg px-3 py-2.5 text-sm text-[#191c1f] placeholder:text-[#75777d] transition-colors'

const YEARS = ['Menos de 1', 'De 1 a 3', 'De 3 a 5', 'Más de 5']
const REACH = ['Menos de 10', 'De 10 a 20', 'De 20 a 40', 'Más de 40']
const HOURS = ['Menos de 5', 'De 5 a 10', 'Más de 10']
const QUARTERLY = ['Sí', 'No', 'Necesito conversarlo']
const YES_NO = ['Sí', 'No']
const EXPECTATIONS = ['Ingresos', 'Red de contactos', 'Posicionamiento', 'Aprendizaje', 'Otro']
const REVENUE = ['Sí, lo entiendo', 'Quiero más información']
const REFERRAL = ['Instagram', 'LinkedIn', 'Un amigo o miembro', 'Un evento Synergy', 'Otro']

function FieldLabel({
  htmlFor,
  children,
  required,
}: {
  htmlFor?: string
  children: React.ReactNode
  required?: boolean
}) {
  return (
    <label htmlFor={htmlFor} className="mb-2 block text-sm font-medium text-[#191c1f]">
      {children}
      {required ? <span className="text-[#ba1a1a]"> *</span> : null}
    </label>
  )
}

function Choice({
  name,
  value,
  checked,
  onChange,
  children,
}: {
  name: string
  value: string
  checked: boolean
  onChange: (value: string) => void
  children: React.ReactNode
}) {
  return (
    <label
      className={cn(
        'flex cursor-pointer items-center gap-3 rounded-lg border p-3 transition-colors',
        checked
          ? 'border-[#101f33] bg-[#101f33]/[0.04]'
          : 'border-[#c5c6cd] hover:bg-[#f2f4f8]'
      )}
    >
      <input
        type="radio"
        name={name}
        value={value}
        checked={checked}
        onChange={() => onChange(value)}
        className="h-4 w-4 border-[#75777d] text-[#101f33] focus:ring-[#101f33]/20"
      />
      <span className="text-sm text-[#191c1f]">{children}</span>
    </label>
  )
}

const WELCOME_SHOTS = [
  {
    src: '/images/galeria/mt-1.jpeg',
    rotate: '-rotate-[8deg]',
    className:
      'z-20 -ml-3 first:ml-0 w-[4.4rem] sm:w-[5.5rem] md:absolute md:ml-0 md:-left-[5.5rem] md:top-0 md:w-[7.25rem] lg:-left-[8.25rem] lg:w-36',
  },
  {
    src: '/images/galeria/mt-3.jpeg',
    rotate: 'rotate-[7deg]',
    className:
      'z-20 -ml-3 w-[4.4rem] sm:w-[5.5rem] md:absolute md:ml-0 md:-right-[5.25rem] md:top-8 md:w-[7.25rem] lg:-right-32 lg:top-10 lg:w-36',
  },
  {
    src: '/images/co-host/grupo.jpg',
    rotate: 'rotate-[6deg]',
    className:
      'z-10 -ml-3 w-[4.4rem] sm:w-[5.5rem] md:absolute md:ml-0 md:-left-[10.25rem] md:top-[8.5rem] md:w-[6.25rem] lg:-left-[14.25rem] lg:top-36 lg:w-[7.5rem]',
  },
  {
    src: '/images/co-host/conversacion.jpg',
    rotate: '-rotate-[7deg]',
    className:
      'z-10 -ml-3 w-[4.4rem] sm:w-[5.5rem] md:absolute md:ml-0 md:-right-[9.75rem] md:top-[10.5rem] md:w-[6.25rem] lg:-right-[13.5rem] lg:top-44 lg:w-[7.5rem]',
  },
  {
    src: '/images/co-host/mesa.jpg',
    rotate: '-rotate-[11deg]',
    className:
      'z-[5] -ml-3 w-[4.4rem] sm:w-[5.5rem] md:absolute md:ml-0 md:-left-[6.75rem] md:top-[17rem] md:w-[5.5rem] lg:-left-[10.5rem] lg:top-[19.5rem] lg:w-28',
  },
  {
    src: '/images/co-host/sonrisa.jpg',
    rotate: 'rotate-[10deg]',
    className:
      'z-[5] -ml-3 w-[4.4rem] sm:w-[5.5rem] md:absolute md:ml-0 md:-right-[6.5rem] md:top-[18rem] md:w-[5.5rem] lg:-right-[10rem] lg:top-[21rem] lg:w-28',
  },
] as const

function Polaroid({
  src,
  rotate,
  className,
}: {
  src: string
  rotate: string
  className?: string
}) {
  return (
    <div
      aria-hidden
      className={cn(
        'bg-white p-[5px] pb-5 shadow-[0_10px_28px_rgba(16,31,51,0.10)] ring-1 ring-black/[0.04]',
        rotate,
        className
      )}
    >
      <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#eceef2]">
        <Image src={src} alt="" fill className="object-cover" sizes="180px" />
      </div>
    </div>
  )
}

function CheckChoice({
  name,
  value,
  checked,
  onChange,
}: {
  name: string
  value: string
  checked: boolean
  onChange: (value: string, next: boolean) => void
}) {
  return (
    <label
      className={cn(
        'flex cursor-pointer items-center gap-3 rounded-lg border p-3 transition-colors',
        checked
          ? 'border-[#101f33] bg-[#101f33]/[0.04]'
          : 'border-[#c5c6cd] hover:bg-[#f2f4f8]'
      )}
    >
      <input
        type="checkbox"
        name={name}
        value={value}
        checked={checked}
        onChange={(e) => onChange(value, e.target.checked)}
        className="h-4 w-4 rounded border-[#75777d] text-[#101f33] focus:ring-[#101f33]/20"
      />
      <span className="text-sm text-[#191c1f]">{value}</span>
    </label>
  )
}

export default function CoHostApplication() {
  const [step, setStep] = useState(0)
  const [form, setForm] = useState<FormState>(emptyForm)
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [done, setDone] = useState(false)

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [step, done])

  function set<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((prev) => ({ ...prev, [key]: value }))
    setError('')
  }

  function toggleExpectation(value: string, next: boolean) {
    setForm((prev) => ({
      ...prev,
      expectations: next
        ? [...prev.expectations, value]
        : prev.expectations.filter((item) => item !== value),
    }))
  }

  function validateStep(index: number): string | null {
    if (index === 1) {
      if (form.full_name.trim().split(/\s+/).filter(Boolean).length < 2) {
        return 'Escribe tu nombre y apellido.'
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
        return 'Correo inválido.'
      }
      if (form.whatsapp.replace(/\D/g, '').length < 10) {
        return 'WhatsApp inválido.'
      }
      if (!form.city_live.trim() || !form.city_host.trim()) {
        return 'Indica las ciudades.'
      }
      if (!form.social_link.trim()) {
        return 'Agrega Instagram o LinkedIn.'
      }
    }
    if (index === 7 && !form.consent) {
      return 'Acepta el tratamiento de datos para continuar.'
    }
    return null
  }

  function next() {
    const message = validateStep(step)
    if (message) {
      setError(message)
      return
    }
    setError('')
    setStep((s) => Math.min(s + 1, STEPS.length - 1))
  }

  function back() {
    setError('')
    setStep((s) => Math.max(s - 1, 0))
  }

  async function submit() {
    const message = validateStep(7)
    if (message) {
      setError(message)
      return
    }
    setSubmitting(true)
    setError('')
    const result = await submitCoHostAction(form)
    setSubmitting(false)
    if (!result.success) {
      setError(result.error || 'No se pudo enviar. Intenta de nuevo.')
      return
    }
    setDone(true)
  }

  const current = STEPS[step]

  return (
    <div className="flex min-h-dvh flex-col bg-white text-[#191c1f]">
      <style>{`
        .form-input-custom:focus {
          outline: none;
          border-color: #101f33;
          box-shadow: 0 0 0 3px rgba(16, 31, 51, 0.08);
        }
      `}</style>

      <header className="sticky top-0 z-20 border-b border-[#e0e2e6] bg-white/95 backdrop-blur-sm">
        <div className="mx-auto flex w-full max-w-3xl items-center justify-between px-5 py-4 sm:px-6">
          <Link href="/inicio" className="shrink-0">
            <Image
              src="/logo.png"
              alt="Synergy"
              width={40}
              height={40}
              className="h-10 w-10 object-contain"
              priority
            />
          </Link>
          <span className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#75777d]">
            {done ? 'Listo' : current.label}
          </span>
        </div>
        {!done && step > 0 ? (
          <div className="h-0.5 w-full bg-[#eceef2]">
            <div
              className="h-full bg-[#101f33] transition-all duration-300"
              style={{ width: `${(step / (STEPS.length - 1)) * 100}%` }}
            />
          </div>
        ) : null}
      </header>

      {done ? (
        <main className="flex flex-1 items-center justify-center px-5 py-16">
          <div className="mx-auto max-w-md text-center">
            <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#75777d]">
              Postulación co-host
            </p>
            <h1 className="mb-4 text-[28px] font-semibold leading-tight tracking-tight text-[#101f33] sm:text-[32px]">
              Gracias por tu postulación
            </h1>
            <p className="text-base leading-relaxed text-[#44474d]">
              Hemos recibido tus respuestas y nuestro equipo se pondrá en contacto contigo pronto.
            </p>
          </div>
        </main>
      ) : step === 0 ? (
        <main className="relative flex flex-1 flex-col items-center justify-center overflow-x-clip px-5 py-12 sm:px-6 sm:py-16">
          <div className="relative mx-auto w-full max-w-xl">
            <div
              className="mx-auto mb-6 flex max-w-[13.25rem] flex-wrap items-end justify-center sm:mb-8 sm:max-w-[16.5rem] md:pointer-events-none md:absolute md:inset-x-0 md:top-4 md:mx-0 md:mb-0 md:h-0 md:max-w-none md:flex-nowrap"
              aria-hidden
            >
              {WELCOME_SHOTS.map((shot) => (
                <Polaroid
                  key={shot.src}
                  src={shot.src}
                  rotate={shot.rotate}
                  className={shot.className}
                />
              ))}
            </div>

            <div className="relative z-10 mx-auto max-w-xl text-center">
              <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#75777d]">
                Postulación co-host
              </p>
              <h1 className="mb-4 text-[32px] font-semibold leading-[1.15] tracking-tight text-[#101f33] sm:text-[40px]">
                Sé co-host de Synergy
              </h1>
              <p className="mx-auto mb-3 max-w-md text-base leading-relaxed text-[#44474d] sm:text-lg">
                Buscamos personas que conecten founders y makers en su ciudad. Cuéntanos sobre ti.
              </p>
              <p className="mb-8 text-sm text-[#75777d]">
                Son 7 pasos cortos, uno a la vez. Te tomará unos minutos.
              </p>
              <button
                type="button"
                onClick={next}
                className="inline-flex min-h-12 w-full items-center justify-center rounded-lg bg-[#101f33] px-8 py-3 text-sm font-medium text-white transition hover:opacity-95 active:scale-[0.98] sm:w-auto"
              >
                Comenzar
              </button>
              <ul className="mt-10 flex flex-col items-center gap-2 text-xs text-[#75777d] sm:flex-row sm:justify-center sm:gap-6">
                <li>7 pasos cortos</li>
                <li className="hidden h-1 w-1 rounded-full bg-[#c5c6cd] sm:block" aria-hidden />
                <li>Una sección a la vez</li>
                <li className="hidden h-1 w-1 rounded-full bg-[#c5c6cd] sm:block" aria-hidden />
                <li>Puedes volver atrás</li>
              </ul>
            </div>
          </div>
        </main>
      ) : (
        <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col px-5 py-8 sm:px-6 sm:py-12">
          <div className="mb-8">
            <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.08em] text-[#75777d]">
              {current.label}
            </p>
            {'title' in current && current.title ? (
              <h1 className="text-2xl font-semibold tracking-tight text-[#101f33] sm:text-[32px] sm:leading-10">
                {current.title}
              </h1>
            ) : null}
          </div>

          <div className="space-y-6">
            {step === 1 ? (
              <>
                <div>
                  <FieldLabel htmlFor="full_name" required>
                    1. Nombre completo
                  </FieldLabel>
                  <input
                    id="full_name"
                    className={inputClass}
                    placeholder="Tu nombre y apellido"
                    value={form.full_name}
                    onChange={(e) => set('full_name', e.target.value)}
                    autoComplete="name"
                  />
                </div>
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  <div>
                    <FieldLabel htmlFor="email" required>
                      2. Correo
                    </FieldLabel>
                    <input
                      id="email"
                      type="email"
                      className={inputClass}
                      placeholder="nombre@empresa.com"
                      value={form.email}
                      onChange={(e) => set('email', e.target.value)}
                      autoComplete="email"
                    />
                  </div>
                  <div>
                    <FieldLabel htmlFor="whatsapp" required>
                      WhatsApp
                    </FieldLabel>
                    <div className="flex">
                      <span className="inline-flex select-none items-center rounded-l-lg border border-r-0 border-[#c5c6cd] bg-[#f2f4f8] px-3 text-sm text-[#44474d]">
                        +57
                      </span>
                      <input
                        id="whatsapp"
                        type="tel"
                        className={cn(inputClass, 'rounded-l-none')}
                        placeholder="300 000 0000"
                        value={form.whatsapp}
                        onChange={(e) => set('whatsapp', e.target.value)}
                        autoComplete="tel"
                      />
                    </div>
                  </div>
                </div>
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  <div>
                    <FieldLabel htmlFor="city_live" required>
                      3. Ciudad donde vives
                    </FieldLabel>
                    <input
                      id="city_live"
                      className={inputClass}
                      placeholder="Ej. Medellín"
                      value={form.city_live}
                      onChange={(e) => set('city_live', e.target.value)}
                    />
                  </div>
                  <div>
                    <FieldLabel htmlFor="city_host" required>
                      Ciudad donde harías los encuentros
                    </FieldLabel>
                    <input
                      id="city_host"
                      className={inputClass}
                      placeholder="Ej. Medellín"
                      value={form.city_host}
                      onChange={(e) => set('city_host', e.target.value)}
                    />
                  </div>
                </div>
                <div>
                  <FieldLabel htmlFor="social_link" required>
                    4. Instagram o LinkedIn
                  </FieldLabel>
                  <input
                    id="social_link"
                    className={inputClass}
                    placeholder="@usuario o enlace"
                    value={form.social_link}
                    onChange={(e) => set('social_link', e.target.value)}
                  />
                </div>
              </>
            ) : null}

            {step === 2 ? (
              <>
                <div>
                  <FieldLabel htmlFor="current_role">
                    5. ¿A qué te dedicas hoy? Cuéntanos tu emprendimiento, empresa o rol.
                  </FieldLabel>
                  <textarea
                    id="current_role"
                    rows={3}
                    className={inputClass}
                    placeholder="Describe brevemente tu proyecto o rol actual..."
                    value={form.current_role}
                    onChange={(e) => set('current_role', e.target.value)}
                  />
                </div>
                <div>
                  <p className="mb-3 text-sm font-medium text-[#191c1f]">
                    6. ¿Cuántos años llevas emprendiendo o trabajando con emprendedores?
                  </p>
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {YEARS.map((option) => (
                      <Choice
                        key={option}
                        name="years_experience"
                        value={option}
                        checked={form.years_experience === option}
                        onChange={(v) => set('years_experience', v)}
                      >
                        {option}
                      </Choice>
                    ))}
                  </div>
                </div>
                <div>
                  <FieldLabel htmlFor="past_events">
                    7. ¿Has organizado eventos, comunidades o encuentros antes? ¿Cuáles y con
                    cuántas personas?
                  </FieldLabel>
                  <textarea
                    id="past_events"
                    rows={3}
                    className={inputClass}
                    placeholder="Cuéntanos sobre tu experiencia organizando espacios..."
                    value={form.past_events}
                    onChange={(e) => set('past_events', e.target.value)}
                  />
                </div>
              </>
            ) : null}

            {step === 3 ? (
              <>
                <div>
                  <p className="mb-3 text-sm font-medium text-[#191c1f]">
                    8. ¿Cuántos founders o emprendedores de tu ciudad podrías invitar
                    personalmente a un primer encuentro?
                  </p>
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {REACH.map((option) => (
                      <Choice
                        key={option}
                        name="invite_reach"
                        value={option}
                        checked={form.invite_reach === option}
                        onChange={(v) => set('invite_reach', v)}
                      >
                        {option}
                      </Choice>
                    ))}
                  </div>
                </div>
                <div className="space-y-3">
                  <p className="text-sm font-medium text-[#191c1f]">
                    9. ¿Conoces lugares (cafés, coworkings, hoteles) que podrían recibir los
                    encuentros?
                  </p>
                  <div className="flex flex-wrap gap-3">
                    {YES_NO.map((option) => (
                      <Choice
                        key={option}
                        name="know_venues"
                        value={option}
                        checked={form.know_venues === option}
                        onChange={(v) => set('know_venues', v)}
                      >
                        {option}
                      </Choice>
                    ))}
                  </div>
                  <div>
                    <label
                      htmlFor="venues_list"
                      className="mb-1.5 block text-xs font-medium text-[#44474d]"
                    >
                      ¿Cuáles?
                    </label>
                    <input
                      id="venues_list"
                      className={inputClass}
                      placeholder="Nombres de cafés, coworkings o espacios"
                      value={form.venues_list}
                      onChange={(e) => set('venues_list', e.target.value)}
                    />
                  </div>
                </div>
              </>
            ) : null}

            {step === 4 ? (
              <>
                <div>
                  <FieldLabel htmlFor="why_cohost">
                    10. ¿Por qué quieres ser co-host de Synergy?
                  </FieldLabel>
                  <textarea
                    id="why_cohost"
                    rows={3}
                    className={inputClass}
                    placeholder="Comparte tus motivaciones..."
                    value={form.why_cohost}
                    onChange={(e) => set('why_cohost', e.target.value)}
                  />
                </div>
                <div>
                  <FieldLabel htmlFor="meaning_connect">
                    11. ¿Qué significa para ti conectar founders y makers?
                  </FieldLabel>
                  <textarea
                    id="meaning_connect"
                    rows={3}
                    className={inputClass}
                    placeholder="Tu visión sobre el valor de estas conexiones..."
                    value={form.meaning_connect}
                    onChange={(e) => set('meaning_connect', e.target.value)}
                  />
                </div>
              </>
            ) : null}

            {step === 5 ? (
              <>
                <div>
                  <p className="mb-3 text-sm font-medium text-[#191c1f]">
                    12. ¿Cuántas horas al mes puedes dedicarle a Synergy?
                  </p>
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                    {HOURS.map((option) => (
                      <Choice
                        key={option}
                        name="hours_month"
                        value={option}
                        checked={form.hours_month === option}
                        onChange={(v) => set('hours_month', v)}
                      >
                        {option}
                      </Choice>
                    ))}
                  </div>
                </div>
                <div>
                  <p className="mb-3 text-sm font-medium text-[#191c1f]">
                    13. ¿Te comprometes a hacer al menos un encuentro por trimestre durante un
                    año?
                  </p>
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                    {QUARTERLY.map((option) => (
                      <Choice
                        key={option}
                        name="quarterly_commitment"
                        value={option}
                        checked={form.quarterly_commitment === option}
                        onChange={(v) => set('quarterly_commitment', v)}
                      >
                        {option}
                      </Choice>
                    ))}
                  </div>
                </div>
                <div>
                  <p className="mb-3 text-sm font-medium text-[#191c1f]">
                    14. ¿Estarías dispuesto a seguir la metodología, la marca y los formatos de
                    Synergy?
                  </p>
                  <div className="flex flex-wrap gap-3">
                    {YES_NO.map((option) => (
                      <Choice
                        key={option}
                        name="follow_methodology"
                        value={option}
                        checked={form.follow_methodology === option}
                        onChange={(v) => set('follow_methodology', v)}
                      >
                        {option}
                      </Choice>
                    ))}
                  </div>
                </div>
                <div>
                  <p className="mb-3 text-sm font-medium text-[#191c1f]">
                    15. ¿Te sientes cómodo presentando y moderando frente a un grupo?
                  </p>
                  <div className="grid grid-cols-5 gap-2.5">
                    {['1', '2', '3', '4', '5'].map((value) => (
                      <button
                        key={value}
                        type="button"
                        onClick={() => set('comfort_scale', value)}
                        className={cn(
                          'rounded-lg border py-2.5 text-sm font-medium transition-colors',
                          form.comfort_scale === value
                            ? 'border-[#101f33] bg-[#101f33] text-white'
                            : 'border-[#c5c6cd] bg-white text-[#191c1f] hover:bg-[#f2f4f8]'
                        )}
                      >
                        {value}
                      </button>
                    ))}
                  </div>
                  <div className="mt-2 flex justify-between text-xs text-[#75777d]">
                    <span>Nada cómodo</span>
                    <span>Muy cómodo</span>
                  </div>
                </div>
              </>
            ) : null}

            {step === 6 ? (
              <>
                <div>
                  <p className="mb-3 text-sm font-medium text-[#191c1f]">
                    16. ¿Qué esperas obtener como co-host?
                  </p>
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {EXPECTATIONS.map((option) => (
                      <CheckChoice
                        key={option}
                        name="expectations"
                        value={option}
                        checked={form.expectations.includes(option)}
                        onChange={toggleExpectation}
                      />
                    ))}
                  </div>
                </div>
                <div>
                  <p className="mb-3 text-sm font-medium text-[#191c1f]">
                    17. ¿Entiendes que el co-host recibe un porcentaje del ingreso neto de cada
                    encuentro y que su participación sube después de 3 encuentros?
                  </p>
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {REVENUE.map((option) => (
                      <Choice
                        key={option}
                        name="revenue_model"
                        value={option}
                        checked={form.revenue_model === option}
                        onChange={(v) => set('revenue_model', v)}
                      >
                        {option}
                      </Choice>
                    ))}
                  </div>
                </div>
                <div className="space-y-3">
                  <p className="text-sm font-medium text-[#191c1f]">
                    18. ¿Tienes alguna actividad que pueda generar conflicto de interés, como otra
                    comunidad o evento similar en tu ciudad?
                  </p>
                  <div className="flex flex-wrap gap-3">
                    {YES_NO.map((option) => (
                      <Choice
                        key={option}
                        name="conflict_interest"
                        value={option}
                        checked={form.conflict_interest === option}
                        onChange={(v) => set('conflict_interest', v)}
                      >
                        {option}
                      </Choice>
                    ))}
                  </div>
                  <div>
                    <label
                      htmlFor="conflict_detail"
                      className="mb-1.5 block text-xs font-medium text-[#44474d]"
                    >
                      Cuéntanos cuál
                    </label>
                    <input
                      id="conflict_detail"
                      className={inputClass}
                      placeholder="Especifica si aplica"
                      value={form.conflict_detail}
                      onChange={(e) => set('conflict_detail', e.target.value)}
                    />
                  </div>
                </div>
              </>
            ) : null}

            {step === 7 ? (
              <>
                <div>
                  <p className="mb-3 text-sm font-medium text-[#191c1f]">
                    19. ¿Quién te recomendó o cómo conociste Synergy?
                  </p>
                  <div className="mb-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {REFERRAL.map((option) => (
                      <Choice
                        key={option}
                        name="referral_source"
                        value={option}
                        checked={form.referral_source === option}
                        onChange={(v) => set('referral_source', v)}
                      >
                        {option}
                      </Choice>
                    ))}
                  </div>
                  <input
                    id="referral_detail"
                    className={inputClass}
                    placeholder="Nombre de quien te recomendó o detalle adicional"
                    value={form.referral_detail}
                    onChange={(e) => set('referral_detail', e.target.value)}
                  />
                </div>
                <label className="flex cursor-pointer items-start gap-3 pt-2">
                  <input
                    type="checkbox"
                    checked={form.consent}
                    onChange={(e) => set('consent', e.target.checked)}
                    className="mt-0.5 h-4 w-4 rounded border-[#75777d] text-[#101f33] focus:ring-[#101f33]/20"
                  />
                  <span className="text-sm text-[#191c1f]">
                    Acepto el tratamiento de mis datos para el proceso de selección de co-hosts.
                  </span>
                </label>
              </>
            ) : null}
          </div>

          {error ? <p className="mt-6 text-sm text-[#ba1a1a]">{error}</p> : null}

          <div className="mt-10 flex flex-col-reverse gap-3 sm:flex-row sm:justify-between">
            <button
              type="button"
              onClick={back}
              className="min-h-12 rounded-lg border border-[#c5c6cd] px-5 py-3 text-sm font-medium text-[#191c1f] transition hover:bg-[#f2f4f8]"
            >
              Atrás
            </button>
            {step < STEPS.length - 1 ? (
              <button
                type="button"
                onClick={next}
                className="min-h-12 rounded-lg bg-[#101f33] px-5 py-3 text-sm font-medium text-white transition hover:opacity-95 active:scale-[0.98]"
              >
                Continuar
              </button>
            ) : (
              <button
                type="button"
                onClick={submit}
                disabled={submitting}
                className="min-h-12 rounded-lg bg-[#101f33] px-5 py-3 text-sm font-medium text-white transition hover:opacity-95 active:scale-[0.98] disabled:opacity-60"
              >
                {submitting ? 'Enviando...' : 'Enviar postulación'}
              </button>
            )}
          </div>
        </main>
      )}
    </div>
  )
}
