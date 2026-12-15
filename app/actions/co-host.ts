'use server'

import { createServerClient } from '@/utils/supabase/server'
import { createAdminClient } from '@/utils/supabase/admin'
import { getDefaultOrgId } from '@/lib/org-resolver'
import { avisarPostulacionCoHost } from '@/lib/cohost-aviso'

export type CoHostPayload = {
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

function isEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim())
}

function digits(value: string) {
  return value.replace(/\D/g, '')
}

export async function submitCoHostAction(
  payload: CoHostPayload
): Promise<{ success: boolean; error?: string }> {
  const supabase = createAdminClient() ?? (await createServerClient())
  if (!supabase) return { success: false, error: 'No se pudo conectar.' }

  const full_name = payload.full_name.trim()
  const email = payload.email.trim().toLowerCase()
  const whatsappDigits = digits(payload.whatsapp)
  const city_live = payload.city_live.trim()
  const city_host = payload.city_host.trim()
  const social_link = payload.social_link.trim()

  if (full_name.split(/\s+/).filter(Boolean).length < 2) {
    return { success: false, error: 'Escribe tu nombre y apellido.' }
  }
  if (!isEmail(email)) return { success: false, error: 'Correo inválido.' }
  if (whatsappDigits.length < 10) return { success: false, error: 'WhatsApp inválido.' }
  if (!city_live || !city_host) return { success: false, error: 'Indica las ciudades.' }
  if (!social_link) return { success: false, error: 'Agrega Instagram o LinkedIn.' }
  if (!payload.consent) {
    return { success: false, error: 'Debes aceptar el tratamiento de datos.' }
  }

  let orgId = await getDefaultOrgId()
  if (!orgId) {
    const { data: org } = await supabase
      .from('organizaciones')
      .select('id')
      .eq('slug', 'snrg')
      .maybeSingle()
    orgId = org?.id ?? null
  }
  const whatsapp = payload.whatsapp.trim().startsWith('+')
    ? payload.whatsapp.trim()
    : `+57 ${payload.whatsapp.trim()}`

  const { error } = await supabase.from('cohost_postulaciones').insert({
    organizacion_id: orgId,
    full_name,
    email,
    whatsapp,
    city_live,
    city_host,
    social_link,
    role_today: payload.current_role.trim() || null,
    years_experience: payload.years_experience || null,
    past_events: payload.past_events.trim() || null,
    invite_reach: payload.invite_reach || null,
    know_venues: payload.know_venues || null,
    venues_list: payload.venues_list.trim() || null,
    why_cohost: payload.why_cohost.trim() || null,
    meaning_connect: payload.meaning_connect.trim() || null,
    hours_month: payload.hours_month || null,
    quarterly_commitment: payload.quarterly_commitment || null,
    follow_methodology: payload.follow_methodology || null,
    comfort_scale: payload.comfort_scale || null,
    expectations: payload.expectations,
    revenue_model: payload.revenue_model || null,
    conflict_interest: payload.conflict_interest || null,
    conflict_detail: payload.conflict_detail.trim() || null,
    referral_source: payload.referral_source || null,
    referral_detail: payload.referral_detail.trim() || null,
    consent: true,
  })

  if (error) {
    console.error('cohost_postulaciones insert', error)
    return { success: false, error: 'No se pudo enviar. Intenta de nuevo.' }
  }

  const mail = await avisarPostulacionCoHost({
    full_name,
    email,
    whatsapp,
    city_live,
    city_host,
    social_link,
    role_today: payload.current_role.trim() || null,
    years_experience: payload.years_experience || null,
    invite_reach: payload.invite_reach || null,
    hours_month: payload.hours_month || null,
    quarterly_commitment: payload.quarterly_commitment || null,
    why_cohost: payload.why_cohost.trim() || null,
    expectations: payload.expectations,
    referral_source: payload.referral_source || null,
    referral_detail: payload.referral_detail.trim() || null,
  })
  if (!mail.success) {
    console.error('[co-host] aviso Bird', mail.error)
  }

  return { success: true }
}
