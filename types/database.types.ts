export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
  public: {
    Tables: {
      organizaciones: {
        Row: {
          id: string
          nombre: string
          slug: string
          dominio_custom: string | null
          plan: 'free' | 'pro' | 'enterprise'
          settings: Json
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          nombre: string
          slug: string
          dominio_custom?: string | null
          plan?: 'free' | 'pro' | 'enterprise'
          settings?: Json
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          nombre?: string
          slug?: string
          dominio_custom?: string | null
          plan?: 'free' | 'pro' | 'enterprise'
          settings?: Json
          created_at?: string
          updated_at?: string
        }
        Relationships: []
      }
      organizacion_miembros: {
        Row: {
          id: string
          organizacion_id: string
          user_id: string
          rol: 'admin' | 'member' | 'viewer'
          created_at: string
        }
        Insert: {
          id?: string
          organizacion_id: string
          user_id: string
          rol?: 'admin' | 'member' | 'viewer'
          created_at?: string
        }
        Update: {
          id?: string
          organizacion_id?: string
          user_id?: string
          rol?: 'admin' | 'member' | 'viewer'
          created_at?: string
        }
        Relationships: [
          {
            foreignKeyName: 'organizacion_miembros_organizacion_id_fkey'
            columns: ['organizacion_id']
            referencedRelation: 'organizaciones'
            referencedColumns: ['id']
          }
        ]
      }
      experience_form_submissions: {
        Row: {
          id: string
          experience_form_id: string
          datos: Json
          created_at: string
        }
        Insert: {
          id?: string
          experience_form_id: string
          datos?: Json
          created_at?: string
        }
        Update: {
          id?: string
          experience_form_id?: string
          datos?: Json
          created_at?: string
        }
        Relationships: [
          {
            foreignKeyName: 'experience_form_submissions_experience_form_id_fkey'
            columns: ['experience_form_id']
            referencedRelation: 'experience_forms'
            referencedColumns: ['id']
          }
        ]
      }
      experience_forms: {
        Row: {
          id: string
          organizacion_id: string
          slug: string
          titulo: string
          descripcion: string | null
          icon_url: string | null
          cover_url: string | null
          campos: Json
          activo: boolean
          brevo_list_id: number | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          organizacion_id: string
          slug: string
          titulo: string
          descripcion?: string | null
          icon_url?: string | null
          cover_url?: string | null
          campos?: Json
          activo?: boolean
          brevo_list_id?: number | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          organizacion_id?: string
          slug?: string
          titulo?: string
          descripcion?: string | null
          icon_url?: string | null
          cover_url?: string | null
          campos?: Json
          activo?: boolean
          brevo_list_id?: number | null
          created_at?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: 'experience_forms_organizacion_id_fkey'
            columns: ['organizacion_id']
            referencedRelation: 'organizaciones'
            referencedColumns: ['id']
          }
        ]
      }
      experience_templates: {
        Row: {
          id: string
          key: string
          label: string
          description: string | null
          default_modules: Json
          default_form_preset: Json
          base_path: string
          created_at: string
        }
        Insert: {
          id?: string
          key: string
          label: string
          description?: string | null
          default_modules?: Json
          default_form_preset?: Json
          base_path?: string
          created_at?: string
        }
        Update: {
          id?: string
          key?: string
          label?: string
          description?: string | null
          default_modules?: Json
          default_form_preset?: Json
          base_path?: string
          created_at?: string
        }
        Relationships: []
      }
      tenant_experiences: {
        Row: {
          id: string
          organizacion_id: string
          template_id: string
          evento_id: string | null
          form_id: string | null
          experience_form_id: string | null
          public_slug: string | null
          status: string
          config: Json
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          organizacion_id: string
          template_id: string
          evento_id?: string | null
          form_id?: string | null
          experience_form_id?: string | null
          public_slug?: string | null
          status?: string
          config?: Json
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          organizacion_id?: string
          template_id?: string
          evento_id?: string | null
          form_id?: string | null
          experience_form_id?: string | null
          public_slug?: string | null
          status?: string
          config?: Json
          created_at?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: 'tenant_experiences_experience_form_id_fkey'
            columns: ['experience_form_id']
            referencedRelation: 'experience_forms'
            referencedColumns: ['id']
          },
          {
            foreignKeyName: 'tenant_experiences_organizacion_id_fkey'
            columns: ['organizacion_id']
            referencedRelation: 'organizaciones'
            referencedColumns: ['id']
          },
          {
            foreignKeyName: 'tenant_experiences_template_id_fkey'
            columns: ['template_id']
            referencedRelation: 'experience_templates'
            referencedColumns: ['id']
          },
          {
            foreignKeyName: 'tenant_experiences_evento_id_fkey'
            columns: ['evento_id']
            referencedRelation: 'eventos'
            referencedColumns: ['id']
          },
          {
            foreignKeyName: 'tenant_experiences_form_id_fkey'
            columns: ['form_id']
            referencedRelation: 'forms'
            referencedColumns: ['id']
          }
        ]
      }
      hackaton_submissions: {
        Row: {
          id: string
          nombre_completo: string
          telefono: string
          perfil: string
          badge_id: string
          created_at: string
        }
        Insert: {
          id?: string
          nombre_completo: string
          telefono: string
          perfil: string
          badge_id?: string
          created_at?: string
        }
        Update: {
          id?: string
          nombre_completo?: string
          telefono?: string
          perfil?: string
          badge_id?: string
          created_at?: string
        }
        Relationships: []
      }
      hackaton_networking_feedback: {
        Row: {
          id: string
          submission_id: string
          rating: number
          comment: string | null
          created_at: string
        }
        Insert: {
          id?: string
          submission_id: string
          rating: number
          comment?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          submission_id?: string
          rating?: number
          comment?: string | null
          created_at?: string
        }
        Relationships: [
          {
            foreignKeyName: 'hackaton_networking_feedback_submission_id_fkey'
            columns: ['submission_id']
            referencedRelation: 'hackaton_submissions'
            referencedColumns: ['id']
          },
        ]
      }
      match_hackaton: {
        Row: {
          id: string
          submission_id: string
          matched_submission_id: string
          ronda: number
          razon: string | null
          created_at: string
        }
        Insert: {
          id?: string
          submission_id: string
          matched_submission_id: string
          ronda: number
          razon?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          submission_id?: string
          matched_submission_id?: string
          ronda?: number
          razon?: string | null
          created_at?: string
        }
        Relationships: [
          {
            foreignKeyName: 'match_hackaton_submission_id_fkey'
            columns: ['submission_id']
            referencedRelation: 'hackaton_submissions'
            referencedColumns: ['id']
          },
          {
            foreignKeyName: 'match_hackaton_matched_submission_id_fkey'
            columns: ['matched_submission_id']
            referencedRelation: 'hackaton_submissions'
            referencedColumns: ['id']
          },
        ]
      }
      categories: {
        Row: {
          id: string
          name: string
          slug: string | null
          color_hex: string
          icon_slug: string
          organizacion_id: string | null
          created_at: string
        }
        Insert: {
          id?: string
          name: string
          slug?: string | null
          color_hex: string
          icon_slug: string
          organizacion_id?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          name?: string
          slug?: string | null
          color_hex?: string
          icon_slug?: string
          organizacion_id?: string | null
          created_at?: string
        }
        Relationships: [
          {
            foreignKeyName: 'categories_organizacion_id_fkey'
            columns: ['organizacion_id']
            referencedRelation: 'organizaciones'
            referencedColumns: ['id']
          }
        ]
      }
      questions: {
        Row: {
          id: string
          content: string
          category_id: string
          difficulty_level: 'easy' | 'medium' | 'hard'
          created_at: string
        }
        Insert: {
          id?: string
          content: string
          category_id: string
          difficulty_level: 'easy' | 'medium' | 'hard'
          created_at?: string
        }
        Update: {
          id?: string
          content?: string
          category_id?: string
          difficulty_level?: 'easy' | 'medium' | 'hard'
          created_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "questions_category_id_fkey"
            columns: ["category_id"]
            referencedRelation: "categories"
            referencedColumns: ["id"]
          }
        ]
      }
      asistentes: {
        Row: {
          id: string
          evento_id: string | null
          nombre: string | null
          apellido: string | null
          telefono: string | null
          correo: string | null
          empresa: string | null
          sector: string | null
          soluciones: string | null
          desafios: string | null
          mesa: string | null
          codigo_mesa: string | null
          mesa_ronda2: string | null
          created_at: string
        }
        Insert: {
          id?: string
          evento_id?: string | null
          nombre?: string | null
          apellido?: string | null
          telefono?: string | null
          correo?: string | null
          empresa?: string | null
          sector?: string | null
          soluciones?: string | null
          desafios?: string | null
          mesa?: string | null
          codigo_mesa?: string | null
          mesa_ronda2?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          evento_id?: string | null
          nombre?: string | null
          apellido?: string | null
          telefono?: string | null
          correo?: string | null
          empresa?: string | null
          sector?: string | null
          soluciones?: string | null
          desafios?: string | null
          mesa?: string | null
          codigo_mesa?: string | null
          mesa_ronda2?: string | null
          created_at?: string
        }
        Relationships: [
          {
            foreignKeyName: 'asistentes_evento_id_fkey'
            columns: ['evento_id']
            referencedRelation: 'eventos'
            referencedColumns: ['id']
          }
        ]
      }
      feedback_networking: {
        Row: {
          id: string
          asistente_id: string
          rating: number
          created_at: string
        }
        Insert: {
          id?: string
          asistente_id: string
          rating: number
          created_at?: string
        }
        Update: {
          id?: string
          asistente_id?: string
          rating?: number
          created_at?: string
        }
        Relationships: [
          {
            foreignKeyName: 'feedback_networking_asistente_id_fkey'
            columns: ['asistente_id']
            referencedRelation: 'asistentes'
            referencedColumns: ['id']
          }
        ]
      }
      eventos: {
        Row: {
          id: string
          titulo: string | null
          image_url: string
          link: string | null
          orden: number
          fecha: string | null
          ciudad: string | null
          checkin_slug: string | null
          inscripcion_abierta: boolean
          acerca_del_evento: string | null
          organizacion_id: string | null
          created_at: string
        }
        Insert: {
          id?: string
          titulo?: string | null
          image_url: string
          link?: string | null
          orden?: number
          fecha?: string | null
          ciudad?: string | null
          checkin_slug?: string | null
          inscripcion_abierta?: boolean
          acerca_del_evento?: string | null
          organizacion_id?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          titulo?: string | null
          image_url?: string
          link?: string | null
          orden?: number
          fecha?: string | null
          ciudad?: string | null
          checkin_slug?: string | null
          inscripcion_abierta?: boolean
          acerca_del_evento?: string | null
          organizacion_id?: string | null
          created_at?: string
        }
        Relationships: [
          {
            foreignKeyName: 'eventos_organizacion_id_fkey'
            columns: ['organizacion_id']
            referencedRelation: 'organizaciones'
            referencedColumns: ['id']
          }
        ]
      }
      leads: {
        Row: {
          id: string
          email: string
          ciudad: string | null
          organizacion_id: string | null
          created_at: string
        }
        Insert: {
          id?: string
          email: string
          ciudad?: string | null
          organizacion_id?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          email?: string
          ciudad?: string | null
          organizacion_id?: string | null
          created_at?: string
        }
        Relationships: [
          {
            foreignKeyName: 'leads_organizacion_id_fkey'
            columns: ['organizacion_id']
            referencedRelation: 'organizaciones'
            referencedColumns: ['id']
          }
        ]
      }
      radar_convocatorias: {
        Row: {
          slug: string
          card: Json
          source_portal: string
          source_url: string
          closes_at: string | null
          is_open: boolean
          scrape_ok: boolean
          scrape_note: string | null
          scraped_at: string
          updated_at: string
        }
        Insert: {
          slug: string
          card: Json
          source_portal: string
          source_url: string
          closes_at?: string | null
          is_open?: boolean
          scrape_ok?: boolean
          scrape_note?: string | null
          scraped_at?: string
          updated_at?: string
        }
        Update: {
          slug?: string
          card?: Json
          source_portal?: string
          source_url?: string
          closes_at?: string | null
          is_open?: boolean
          scrape_ok?: boolean
          scrape_note?: string | null
          scraped_at?: string
          updated_at?: string
        }
        Relationships: []
      }
      radar_alertas: {
        Row: {
          id: string
          email: string | null
          telefono: string | null
          nombre: string | null
          departamento: string
          canal: string
          unsubscribe_token: string
          active: boolean
          confirmation_sent_at: string | null
          confirmed_at: string | null
          last_digest_at: string | null
          created_at: string
        }
        Insert: {
          id?: string
          email?: string | null
          telefono?: string | null
          nombre?: string | null
          departamento?: string
          canal?: string
          unsubscribe_token?: string
          active?: boolean
          confirmation_sent_at?: string | null
          confirmed_at?: string | null
          last_digest_at?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          email?: string | null
          telefono?: string | null
          nombre?: string | null
          departamento?: string
          canal?: string
          unsubscribe_token?: string
          active?: boolean
          confirmation_sent_at?: string | null
          confirmed_at?: string | null
          last_digest_at?: string | null
          created_at?: string
        }
        Relationships: []
      }
      lista_espera_ciudades: {
        Row: {
          id: string
          organizacion_id: string | null
          nombre: string
          email: string
          telefono: string
          empresa: string
          tipo_empresa: string
          instagram: string | null
          linkedin: string | null
          website: string | null
          arquetipo: string
          buscando: string[]
          camara_comercio: string
          ciudad: string
          canales_venta: string[]
          empleados: string
          created_at: string
        }
        Insert: {
          id?: string
          organizacion_id?: string | null
          nombre: string
          email: string
          telefono: string
          empresa: string
          tipo_empresa: string
          instagram?: string | null
          linkedin?: string | null
          website?: string | null
          arquetipo: string
          buscando?: string[]
          camara_comercio: string
          ciudad: string
          canales_venta?: string[]
          empleados: string
          created_at?: string
        }
        Update: {
          id?: string
          organizacion_id?: string | null
          nombre?: string
          email?: string
          telefono?: string
          empresa?: string
          tipo_empresa?: string
          instagram?: string | null
          linkedin?: string | null
          website?: string | null
          arquetipo?: string
          buscando?: string[]
          camara_comercio?: string
          ciudad?: string
          canales_venta?: string[]
          empleados?: string
          created_at?: string
        }
        Relationships: [
          {
            foreignKeyName: 'lista_espera_ciudades_organizacion_id_fkey'
            columns: ['organizacion_id']
            referencedRelation: 'organizaciones'
            referencedColumns: ['id']
          }
        ]
      }
      cohost_postulaciones: {
        Row: {
          id: string
          organizacion_id: string | null
          full_name: string
          email: string
          whatsapp: string
          city_live: string
          city_host: string
          social_link: string
          role_today: string | null,
          years_experience: string | null
          past_events: string | null
          invite_reach: string | null
          know_venues: string | null
          venues_list: string | null
          why_cohost: string | null
          meaning_connect: string | null
          hours_month: string | null
          quarterly_commitment: string | null
          follow_methodology: string | null
          comfort_scale: string | null
          expectations: string[]
          revenue_model: string | null
          conflict_interest: string | null
          conflict_detail: string | null
          referral_source: string | null
          referral_detail: string | null
          consent: boolean
          created_at: string
        }
        Insert: {
          id?: string
          organizacion_id?: string | null
          full_name: string
          email: string
          whatsapp: string
          city_live: string
          city_host: string
          social_link: string
          role_today?: string | null,
          years_experience?: string | null
          past_events?: string | null
          invite_reach?: string | null
          know_venues?: string | null
          venues_list?: string | null
          why_cohost?: string | null
          meaning_connect?: string | null
          hours_month?: string | null
          quarterly_commitment?: string | null
          follow_methodology?: string | null
          comfort_scale?: string | null
          expectations?: string[]
          revenue_model?: string | null
          conflict_interest?: string | null
          conflict_detail?: string | null
          referral_source?: string | null
          referral_detail?: string | null
          consent?: boolean
          created_at?: string
        }
        Update: {
          id?: string
          organizacion_id?: string | null
          full_name?: string
          email?: string
          whatsapp?: string
          city_live?: string
          city_host?: string
          social_link?: string
          role_today?: string | null,
          years_experience?: string | null
          past_events?: string | null
          invite_reach?: string | null
          know_venues?: string | null
          venues_list?: string | null
          why_cohost?: string | null
          meaning_connect?: string | null
          hours_month?: string | null
          quarterly_commitment?: string | null
          follow_methodology?: string | null
          comfort_scale?: string | null
          expectations?: string[]
          revenue_model?: string | null
          conflict_interest?: string | null
          conflict_detail?: string | null
          referral_source?: string | null
          referral_detail?: string | null
          consent?: boolean
          created_at?: string
        }
        Relationships: [
          {
            foreignKeyName: 'cohost_postulaciones_organizacion_id_fkey'
            columns: ['organizacion_id']
            referencedRelation: 'organizaciones'
            referencedColumns: ['id']
          }
        ]
      }
      contactos: {
        Row: {
          id: string
          nombre: string | null
          whatsapp: string | null
          correo: string | null
          mensaje: string
          organizacion_id: string | null
          created_at: string
        }
        Insert: {
          id?: string
          nombre?: string | null
          whatsapp?: string | null
          correo?: string | null
          mensaje: string
          organizacion_id?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          nombre?: string | null
          whatsapp?: string | null
          correo?: string | null
          mensaje?: string
          organizacion_id?: string | null
          created_at?: string
        }
        Relationships: [
          {
            foreignKeyName: 'contactos_organizacion_id_fkey'
            columns: ['organizacion_id']
            referencedRelation: 'organizaciones'
            referencedColumns: ['id']
          }
        ]
      }
      forms: {
        Row: {
          id: string
          evento_id: string | null
          organizacion_id: string | null
          slug: string
          titulo: string
          descripcion: string | null
          icon_url: string | null
          cover_url: string | null
          campos: Json
          activo: boolean
          brevo_list_id: number | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          evento_id?: string | null
          organizacion_id?: string | null
          slug: string
          titulo: string
          descripcion?: string | null
          icon_url?: string | null
          cover_url?: string | null
          campos?: Json
          activo?: boolean
          brevo_list_id?: number | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          evento_id?: string | null
          organizacion_id?: string | null
          slug?: string
          titulo?: string
          descripcion?: string | null
          icon_url?: string | null
          cover_url?: string | null
          campos?: Json
          activo?: boolean
          brevo_list_id?: number | null
          created_at?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "forms_evento_id_fkey"
            columns: ["evento_id"]
            referencedRelation: "eventos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "forms_organizacion_id_fkey"
            columns: ["organizacion_id"]
            referencedRelation: "organizaciones"
            referencedColumns: ["id"]
          }
        ]
      }
      form_submissions: {
        Row: {
          id: string
          form_id: string
          datos: Json
          created_at: string
        }
        Insert: {
          id?: string
          form_id: string
          datos?: Json
          created_at?: string
        }
        Update: {
          id?: string
          form_id?: string
          datos?: Json
          created_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "form_submissions_form_id_fkey"
            columns: ["form_id"]
            referencedRelation: "forms"
            referencedColumns: ["id"]
          }
        ]
      }
      members: {
        Row: {
          id: string
          phone: string
          nombre: string | null
          email: string | null
          empresa: string | null
          avatar_url: string | null
          ciudad: string | null
          referido_por_id: string | null
          password_hash: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          phone: string
          nombre?: string | null
          email?: string | null
          empresa?: string | null
          avatar_url?: string | null
          ciudad?: string | null
          referido_por_id?: string | null
          password_hash?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          phone?: string
          nombre?: string | null
          email?: string | null
          empresa?: string | null
          avatar_url?: string | null
          ciudad?: string | null
          referido_por_id?: string | null
          password_hash?: string | null
          created_at?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: 'members_referido_por_id_fkey'
            columns: ['referido_por_id']
            referencedRelation: 'members'
            referencedColumns: ['id']
          }
        ]
      }
      connections: {
        Row: {
          id: string
          member_id: string
          connected_member_id: string
          tipo: 'connection' | 'cafe_invitado' | 'cafe_aceptado'
          created_at: string
        }
        Insert: {
          id?: string
          member_id: string
          connected_member_id: string
          tipo?: 'connection' | 'cafe_invitado' | 'cafe_aceptado'
          created_at?: string
        }
        Update: {
          id?: string
          member_id?: string
          connected_member_id?: string
          tipo?: 'connection' | 'cafe_invitado' | 'cafe_aceptado'
          created_at?: string
        }
        Relationships: [
          {
            foreignKeyName: 'connections_member_id_fkey'
            columns: ['member_id']
            referencedRelation: 'members'
            referencedColumns: ['id']
          },
          {
            foreignKeyName: 'connections_connected_member_id_fkey'
            columns: ['connected_member_id']
            referencedRelation: 'members'
            referencedColumns: ['id']
          }
        ]
      }
      member_events: {
        Row: {
          id: string
          titulo: string
          descripcion: string | null
          fecha_inicio: string | null
          fecha_fin: string | null
          lugar: string | null
          image_url: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          titulo: string
          descripcion?: string | null
          fecha_inicio?: string | null
          fecha_fin?: string | null
          lugar?: string | null
          image_url?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          titulo?: string
          descripcion?: string | null
          fecha_inicio?: string | null
          fecha_fin?: string | null
          lugar?: string | null
          image_url?: string | null
          created_at?: string
          updated_at?: string
        }
        Relationships: []
      }
      ia_form_submissions: {
        Row: {
          id: string
          rol: string | null
          nombre_completo: string
          nombre_empresa: string | null
          url_sitio_web: string | null
          que_vende: string | null
          telefono: string
          email_empresa: string | null
          linkedin: string | null
          como_vende: string | null
          desafios_puntos_dolor: string | null
          cliente_objetivo: string | null
          tamano_equipo: string | null
          presupuesto_ventas: string | null
          como_enteraste_synergy: string | null
          acepta_terminos: boolean | null
          created_at: string
        }
        Insert: {
          id?: string
          rol?: string | null
          nombre_completo: string
          nombre_empresa?: string | null
          url_sitio_web?: string | null
          que_vende?: string | null
          telefono: string
          email_empresa?: string | null
          linkedin?: string | null
          como_vende?: string | null
          desafios_puntos_dolor?: string | null
          cliente_objetivo?: string | null
          tamano_equipo?: string | null
          presupuesto_ventas?: string | null
          como_enteraste_synergy?: string | null
          acepta_terminos?: boolean | null
          created_at?: string
        }
        Update: {
          id?: string
          rol?: string | null
          nombre_completo?: string
          nombre_empresa?: string | null
          url_sitio_web?: string | null
          que_vende?: string | null
          telefono?: string
          email_empresa?: string | null
          linkedin?: string | null
          como_vende?: string | null
          desafios_puntos_dolor?: string | null
          cliente_objetivo?: string | null
          tamano_equipo?: string | null
          presupuesto_ventas?: string | null
          como_enteraste_synergy?: string | null
          acepta_terminos?: boolean | null
          created_at?: string
        }
        Relationships: []
      }
      ia_call_profiles: {
        Row: {
          id: string
          lead_id: string
          vapi_call_id: string
          contacto_nombre: string | null
          ciudad_principal: string | null
          nombre_negocio: string | null
          descripcion_negocio: string | null
          tipo_negocio: string | null
          momento_negocio: string | null
          antiguedad_negocio: string | null
          cliente_objetivo: string | null
          busca_primario: string | null
          busca_detalle: string | null
          busca_secundario: string | null
          ofrece: string | null
          logro_notable: string | null
          preferencia_conexion: string | null
          referido_por: string | null
          notas_personalidad: string | null
          score_urgencia: string | null
          perfil_completo: boolean | null
          follow_up_pendiente: boolean | null
          ended_reason: string | null
          started_at: string | null
          ended_at: string | null
          cost: number | null
          created_at: string
          embedding_need: string | null
          embedding_offer: string | null
          listo_para_matching: boolean | null
        }
        Insert: {
          id?: string
          lead_id: string
          vapi_call_id: string
          contacto_nombre?: string | null
          ciudad_principal?: string | null
          nombre_negocio?: string | null
          descripcion_negocio?: string | null
          tipo_negocio?: string | null
          momento_negocio?: string | null
          antiguedad_negocio?: string | null
          cliente_objetivo?: string | null
          busca_primario?: string | null
          busca_detalle?: string | null
          busca_secundario?: string | null
          ofrece?: string | null
          logro_notable?: string | null
          preferencia_conexion?: string | null
          referido_por?: string | null
          notas_personalidad?: string | null
          score_urgencia?: string | null
          perfil_completo?: boolean | null
          follow_up_pendiente?: boolean | null
          ended_reason?: string | null
          started_at?: string | null
          ended_at?: string | null
          cost?: number | null
          created_at?: string
          embedding_need?: string | null
          embedding_offer?: string | null
          listo_para_matching?: boolean | null
        }
        Update: {
          id?: string
          lead_id?: string
          vapi_call_id?: string
          contacto_nombre?: string | null
          ciudad_principal?: string | null
          nombre_negocio?: string | null
          descripcion_negocio?: string | null
          tipo_negocio?: string | null
          momento_negocio?: string | null
          antiguedad_negocio?: string | null
          cliente_objetivo?: string | null
          busca_primario?: string | null
          busca_detalle?: string | null
          busca_secundario?: string | null
          ofrece?: string | null
          logro_notable?: string | null
          preferencia_conexion?: string | null
          referido_por?: string | null
          notas_personalidad?: string | null
          score_urgencia?: string | null
          perfil_completo?: boolean | null
          follow_up_pendiente?: boolean | null
          ended_reason?: string | null
          started_at?: string | null
          ended_at?: string | null
          cost?: number | null
          created_at?: string
          embedding_need?: string | null
          embedding_offer?: string | null
          listo_para_matching?: boolean | null
        }
        Relationships: [
          {
            foreignKeyName: 'ia_call_profiles_lead_id_fkey'
            columns: ['lead_id']
            referencedRelation: 'ia_form_submissions'
            referencedColumns: ['id']
          }
        ]
      }
      ia_matches: {
        Row: {
          id: string
          profile_a_id: string | null
          profile_b_id: string | null
          score: number | null
          razon: string | null
          status: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          profile_a_id?: string | null
          profile_b_id?: string | null
          score?: number | null
          razon?: string | null
          status?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          profile_a_id?: string | null
          profile_b_id?: string | null
          score?: number | null
          razon?: string | null
          status?: string | null
          created_at?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: 'ia_matches_profile_a_id_fkey'
            columns: ['profile_a_id']
            referencedRelation: 'ia_call_profiles'
            referencedColumns: ['id']
          },
          {
            foreignKeyName: 'ia_matches_profile_b_id_fkey'
            columns: ['profile_b_id']
            referencedRelation: 'ia_call_profiles'
            referencedColumns: ['id']
          }
        ]
      }
      event_attendance: {
        Row: {
          id: string
          event_id: string
          member_id: string
          created_at: string
        }
        Insert: {
          id?: string
          event_id: string
          member_id: string
          created_at?: string
        }
        Update: {
          id?: string
          event_id?: string
          member_id?: string
          created_at?: string
        }
        Relationships: [
          {
            foreignKeyName: 'event_attendance_event_id_fkey'
            columns: ['event_id']
            referencedRelation: 'member_events'
            referencedColumns: ['id']
          },
          {
            foreignKeyName: 'event_attendance_member_id_fkey'
            columns: ['member_id']
            referencedRelation: 'members'
            referencedColumns: ['id']
          }
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      verify_experience_submission_by_phone: {
        Args: {
          p_public_slug: string
          p_organizacion_id: string
          p_phone: string
        }
        Returns: Array<{
          submission_id: string
          experience_form_id: string
        }>
      }
      match_by_need: {
        Args: {
          query_embedding: number[] | string
          exclude_id: string
          match_threshold?: number
          match_count?: number
        }
        Returns: Array<{
          id: string
          contacto_nombre: string | null
          ciudad_principal: string | null
          descripcion_negocio: string | null
          nombre_negocio: string | null
          busca_detalle: string | null
          ofrece: string | null
          score_urgencia: string | null
          notas_personalidad: string | null
          embedding_need: number[] | string
          embedding_offer: number[] | string
          similarity: number
        }>
      }
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

// Tipos auxiliares para uso en la aplicación
export type Organizacion = Database['public']['Tables']['organizaciones']['Row']
export type OrganizacionMiembro = Database['public']['Tables']['organizacion_miembros']['Row']
export type ExperienceFormRow = Database['public']['Tables']['experience_forms']['Row']
export type ExperienceFormSubmissionRow = Database['public']['Tables']['experience_form_submissions']['Row']
export type ExperienceTemplate = Database['public']['Tables']['experience_templates']['Row']
export type TenantExperience = Database['public']['Tables']['tenant_experiences']['Row']
export type HackatonSubmission = Database['public']['Tables']['hackaton_submissions']['Row']
export type HackatonNetworkingFeedback = Database['public']['Tables']['hackaton_networking_feedback']['Row']
export type MatchHackaton = Database['public']['Tables']['match_hackaton']['Row']
export type Category = Database['public']['Tables']['categories']['Row']
export type Question = Database['public']['Tables']['questions']['Row']
export type Asistente = Database['public']['Tables']['asistentes']['Row']
export type Evento = Database['public']['Tables']['eventos']['Row']
export type Lead = Database['public']['Tables']['leads']['Row']
export type Contacto = Database['public']['Tables']['contactos']['Row']
export type CohostPostulacion = Database['public']['Tables']['cohost_postulaciones']['Row']
export type FormRow = Database['public']['Tables']['forms']['Row']
export type FormSubmissionRow = Database['public']['Tables']['form_submissions']['Row']
export type FeedbackNetworking = Database['public']['Tables']['feedback_networking']['Row']
export type Member = Database['public']['Tables']['members']['Row']
export type Connection = Database['public']['Tables']['connections']['Row']
export type MemberEvent = Database['public']['Tables']['member_events']['Row']
export type EventAttendance = Database['public']['Tables']['event_attendance']['Row']
export type QuestionWithCategory = Question & {
  category: Category
}
