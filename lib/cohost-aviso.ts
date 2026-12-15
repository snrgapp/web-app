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

  const templateId = TEMPLATE_REF.startsWith('emt_')
  return sendBirdEmail({
    to,
    template: {
      ...(templateId ? { id: TEMPLATE_REF } : { slug: TEMPLATE_REF }),
      language: 'es',
      parameters: {
        nombre: dato(reg.full_name),
        correo: dato(reg.email),
        contacto: dato(reg.whatsapp),
        wa: dato(reg.whatsapp).replace(/\D/g, ''),
      },
    },
    category: 'transactional',
    tags: {
      tipo: 'registro-cohost',
      ciudad: etiquetaBird(reg.city_host || ''),
    },
  })
}
