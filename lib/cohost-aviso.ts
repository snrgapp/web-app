import { etiquetaBird, sendBirdEmail } from '@/lib/bird-email'

/**
 * Aviso interno al registrar una postulación en /co-host.
 *
 * Env:
 *   BIRD_COHOST_TEMPLATE  id o slug de la plantilla (emt_... / nuevo-registro-cohost)
 *   BIRD_COHOST_TO        destinatarios separados por coma
 */
const TEMPLATE_REF =
  process.env.BIRD_COHOST_TEMPLATE || 'emt_01m9vgjvq8fv3s81xsjqpqy8n9'

const DESTINATARIOS_DEFAULT = [
  'jesusprieto@snrg.lat',
  'jesusdavidprieto@gmail.com',
]

function dato(v: string | null | undefined) {
  const t = String(v ?? '').trim()
  return t || '—'
}

function destinatarios() {
  const crudo = process.env.BIRD_COHOST_TO || DESTINATARIOS_DEFAULT.join(',')
  const vistos = new Set<string>()
  return crudo
    .split(',')
    .map((c) => c.trim().toLowerCase())
    .filter((c) => {
      if (!c.includes('@') || vistos.has(c)) return false
      vistos.add(c)
      return true
    })
    .map((email) => ({ email }))
}

export type PostulacionCoHostAviso = {
  full_name: string
  email: string
  whatsapp: string
  city_live: string
  city_host: string
  social_link: string
  role_today?: string | null
  years_experience?: string | null
  invite_reach?: string | null
  hours_month?: string | null
  quarterly_commitment?: string | null
  why_cohost?: string | null
  expectations?: string[] | null
  referral_source?: string | null
  referral_detail?: string | null
}

export async function avisarPostulacionCoHost(reg: PostulacionCoHostAviso) {
  const to = destinatarios()
  if (!to.length) return { success: false, error: 'Sin destinatarios' }

  const origen = [dato(reg.referral_source), dato(reg.referral_detail)]
    .filter((v) => v !== '—')
    .join(' · ') || '—'

  const templateId = TEMPLATE_REF.startsWith('emt_')
  return sendBirdEmail({
    to,
    template: {
      ...(templateId ? { id: TEMPLATE_REF } : { slug: TEMPLATE_REF }),
      language: 'es',
      parameters: {
        nombre: dato(reg.full_name),
        correo: dato(reg.email),
        whatsapp: dato(reg.whatsapp),
        ciudad_live: dato(reg.city_live),
        ciudad_host: dato(reg.city_host),
        social: dato(reg.social_link),
        rol: dato(reg.role_today),
        experiencia: dato(reg.years_experience),
        alcance: dato(reg.invite_reach),
        horas: dato(reg.hours_month),
        compromiso: dato(reg.quarterly_commitment),
        motivo: dato(reg.why_cohost),
        expectativas: (reg.expectations || []).filter(Boolean).join(' · ') || '—',
        origen,
        fecha: new Date().toLocaleDateString('es-CO', {
          day: 'numeric',
          month: 'short',
          year: 'numeric',
          timeZone: 'America/Bogota',
        }),
      },
    },
    category: 'transactional',
    tags: {
      tipo: 'registro-cohost',
      ciudad: etiquetaBird(reg.city_host || ''),
    },
  })
}
