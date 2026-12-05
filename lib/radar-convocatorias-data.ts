export type FundingType = 'capital' | 'semilla' | 'aceleradora' | 'cofinanciacion'
export type Stage = 'temprana' | 'mediana' | 'ambas'
export type Sector = 'multi' | 'tech' | 'agro' | 'comercio' | 'sostenibilidad' | 'salud'
export type Region =
  | 'nacional'
  | 'bogota'
  | 'antioquia'
  | 'valle'
  | 'caribe'
  | 'santanderes'
  | 'eje'
  | 'orinoquia'
export type Urgency = 'urgent' | 'soon' | 'open' | 'upcoming' | 'continuous' | 'closed'

export type Convocatoria = {
  id: string
  initials: string
  entity: string
  entitySub: string
  title: string
  summary: string
  requirement: string
  amountLabel: string
  amountValue: string
  amountHint?: string
  funding: FundingType
  stage: Stage
  sector: Sector
  region: Region
  tags: string[]
  urgency: Urgency
  urgencyLabel: string
  keywords: string
  accent: 'black' | 'yellow' | 'slate'
  /** URL concreta de términos, ficha o PDF oficial. Nunca la home del portal. */
  basesUrl: string
  sourceUrl?: string
  closesAt?: string
  scrapedAt?: string
  isOpen?: boolean
}

export const RADAR_REVIEWED_AT = '2026-12-05'

export const REGIONS: { value: string; label: string }[] = [
  { value: 'all', label: 'Toda Colombia' },
  { value: 'bogota', label: 'Bogotá D.C. / Cundinamarca' },
  { value: 'antioquia', label: 'Antioquia (Medellín y región)' },
  { value: 'valle', label: 'Valle del Cauca (Cali y región)' },
  { value: 'caribe', label: 'Región Caribe (Barranquilla, Cartagena)' },
  { value: 'santanderes', label: 'Santanderes (Bucaramanga, Cúcuta)' },
  { value: 'eje', label: 'Eje Cafetero' },
  { value: 'orinoquia', label: 'Llanos y Amazonía' },
]

export const FUNDING_FILTERS: { value: 'all' | FundingType; label: string }[] = [
  { value: 'all', label: 'Todos' },
  { value: 'capital', label: 'Capital no reembolsable / Subsidios' },
  { value: 'semilla', label: 'Fondos semilla' },
  { value: 'aceleradora', label: 'Aceleradoras e incubación' },
  { value: 'cofinanciacion', label: 'Cofinanciación y crédito blando' },
]

/**
 * Fichas contrastadas el 2026-12-05 en listados públicos (sin login).
 * Solo convocatorias con cierre vigente o ventanilla activa y URL de ficha/TDR HTTP 200.
 * Portales sin respuesta o sin llamado abierto verificable no tienen ficha.
 */
export const CONVOCATORIAS: Convocatoria[] = [
  {
    id: 'fmm-red-emprendimiento-2027',
    initials: 'FM',
    entity: 'Fundación Mundo Mujer',
    entitySub: 'Red de Emprendimiento para Mujeres',
    title: 'Red de Emprendimiento para Mujeres — Convocatoria 2027',
    summary:
      'Incubación (emprendimientos de al menos 1 año) y preaceleración (al menos 2 años) para mujeres emprendedoras y asociaciones lideradas por mujeres. Inscripciones abiertas del 21 de octubre al 10 de diciembre de 2026, según los TDR publicados.',
    requirement:
      'Mujer colombiana o persona jurídica/asociación con mayoría colombiana, al menos 60 % de integrantes mujeres y representante legal mujer; emprendimiento en funcionamiento en sectores priorizados (agroindustria, textil, marroquinería y calzado, artesanías no bisutería, cosmética natural, software, industrias 4.0 o turismo).',
    amountLabel: 'Beneficio principal',
    amountValue: 'Incubación o preaceleración',
    amountHint: 'Cierre de inscripciones 10 dic 2026',
    funding: 'aceleradora',
    stage: 'ambas',
    sector: 'multi',
    region: 'nacional',
    tags: ['Mujeres', 'Incubación', 'Preaceleración', 'Cierra 10 dic 2026'],
    urgency: 'urgent',
    urgencyLabel: 'Cierra el 10 de diciembre',
    keywords: 'fundacion mundo mujer red emprendimiento 2027 incubacion preaceleracion',
    accent: 'yellow',
    closesAt: '2026-12-10',
    isOpen: true,
    basesUrl: 'https://www.fmm.org.co/convocatoria-2027/docs/terminos-referencia-red-2027.pdf',
  },
  {
    id: 'innpulsa-ruta-milagro-mercado-libre',
    initials: 'iN',
    entity: 'iNNpulsa Colombia / MinCIT',
    entitySub: 'Alianza Mercado Libre',
    title: 'Ruta Milagro — comercio electrónico con Mercado Libre',
    summary:
      'Hasta 12.000 emprendimientos en Colombia pueden fortalecer ventas en línea con la Ruta Milagro y Mercado Libre. El listado iNNpulsa la marca abierta hasta el 20 de diciembre de 2026 a las 23:59.',
    requirement:
      'Emprendimiento o mipyme en Colombia que produzca o comercialice productos y busque vender o fortalecer ventas en Mercado Libre.',
    amountLabel: 'Cupos publicados',
    amountValue: 'Hasta 12.000 emprendimientos',
    amountHint: 'Cierre 20 dic 2026 · 23:59',
    funding: 'aceleradora',
    stage: 'temprana',
    sector: 'comercio',
    region: 'nacional',
    tags: ['Comercio electrónico', 'Mercado Libre', 'Nacional', 'Cierra 20 dic 2026'],
    urgency: 'soon',
    urgencyLabel: 'Cierra el 20 de diciembre',
    keywords: 'innpulsa ruta milagro mercado libre comercio electronico',
    accent: 'yellow',
    closesAt: '2026-12-20',
    isOpen: true,
    basesUrl:
      'https://convocatorias.innpulsacolombia.com/convocatoria/ruta-milagro-fortalecimiento-del-comercio-electronico-con-mercado-libre-nacional-x09zrw',
  },
  {
    id: 'fondo-emprender-168',
    initials: 'FE',
    entity: 'Fondo Emprender / SENA',
    entitySub: 'Convocatoria focalizada No. 168',
    title: 'Volver a Crecer — Convocatoria 168',
    summary:
      'Capital semilla para fortalecimiento productivo (modalidad individual o asociativa) en Caldas, Chocó, Quindío, Risaralda, Valle del Cauca y Tolima, con afectación por el terremoto del 10 de agosto de 2026 o incendios forestales. Bolsa publicada: $34.140.799.482. Cierre: 30 de diciembre de 2026 a las 6:00 p. m.',
    requirement:
      'Iniciativa o unidad productiva formalmente constituida con antigüedad no inferior a un año, localizada en los departamentos priorizados, que acredite afectación por el terremoto o los incendios forestales de la convocatoria.',
    amountLabel: 'Recursos de la convocatoria',
    amountValue: '$34.140.799.482 COP',
    amountHint: 'Cierre 30 dic 2026 · 6:00 p. m.',
    funding: 'semilla',
    stage: 'ambas',
    sector: 'multi',
    region: 'nacional',
    tags: ['Capital semilla', 'SENA', 'Territorios afectados', 'Cierra 30 dic 2026'],
    urgency: 'open',
    urgencyLabel: 'Cierra el 30 de diciembre',
    keywords: 'fondo emprender 168 volver a crecer sena capital semilla terremoto',
    accent: 'black',
    closesAt: '2026-12-30',
    isOpen: true,
    basesUrl: 'https://www.fondoemprender.com/SitePages/FondoEmprenderConv1682026.aspx',
  },
  {
    id: 'finagro-lec-132',
    initials: 'FG',
    entity: 'Finagro',
    entitySub: 'Circular Externa 132 de 2026',
    title: 'LEC Fenómeno del Niño — destino insumos',
    summary:
      'La Circular Externa 132 incluye el destino de crédito “32000 – Adquisición de insumos” en la LEC Desarrollo Productivo – Fenómeno del Niño. Las operaciones se reciben hasta agotar el presupuesto o hasta el 31 de diciembre de 2026, lo que ocurra primero.',
    requirement: 'Productor agropecuario elegible ante Finagro, vía intermediario financiero, en la LEC Fenómeno del Niño.',
    amountLabel: 'Instrumento',
    amountValue: 'Crédito de fomento LEC',
    amountHint: 'Hasta 31 dic 2026 o agotar recursos',
    funding: 'cofinanciacion',
    stage: 'ambas',
    sector: 'agro',
    region: 'nacional',
    tags: ['Agroindustria', 'LEC', 'Insumos', 'Hasta 31 dic 2026'],
    urgency: 'open',
    urgencyLabel: 'Cierra el 31 de diciembre o al agotar',
    keywords: 'finagro lec 132 fenomeno del nino insumos circular 2026',
    accent: 'yellow',
    closesAt: '2026-12-31',
    isOpen: true,
    basesUrl:
      'https://www.finagro.com.co/sites/default/files/2026-11/Circular%20Externa%20No.132%20de%202026.pdf',
  },
  {
    id: 'ccbuca-gef-2026',
    initials: 'GE',
    entity: 'Cámara de Comercio de Bucaramanga',
    entitySub: 'Global Plan Santander',
    title: 'Global Events & Fairs (GEF) 2026',
    summary:
      'Cofinanciación de hasta $5.000.000 más IVA para ferias o eventos internacionales con componente comercial, o misiones de compradores en Santander. Hasta 33 cupos, por orden de llegada, hasta el 31 de diciembre de 2026 o al completar cupos.',
    requirement:
      'Empresa exportadora registrada en la Cámara de Comercio de Bucaramanga (o con establecimiento allí), matrícula renovada, mínimo dos años de constitución, exportaciones en 2025 y sin haber sido beneficiaria previa del Global Plan Santander.',
    amountLabel: 'Cofinanciación por empresa',
    amountValue: 'Hasta $5.000.000 COP + IVA',
    amountHint: '33 cupos · cierra 31 dic 2026 o al agotar',
    funding: 'cofinanciacion',
    stage: 'mediana',
    sector: 'comercio',
    region: 'santanderes',
    tags: ['Exportación', 'Ferias', 'Santander', 'Cierra 31 dic 2026'],
    urgency: 'open',
    urgencyLabel: 'Cierra el 31 de diciembre o al agotar cupos',
    keywords: 'gef bucaramanga camara comercio ferias exportacion cofinanciacion',
    accent: 'slate',
    closesAt: '2026-12-31',
    isOpen: true,
    basesUrl:
      'https://www.camaradirecta.com/storage/documentos/6dd79b1da4030e02db3c1140f761d41b37f659c7.pdf',
  },
  {
    id: 'fondo-mujer-a-pulso',
    initials: 'BX',
    entity: 'Bancóldex / Fondo Mujer',
    entitySub: 'Circular vigente No. 003 de 2026',
    title: 'Línea de crédito A PULSO',
    summary:
      'Línea de redescuento vigente para micronegocios no agropecuarios, con subcupo para negocios de mujeres. Cupo publicado: $180.000 millones. Tope por operación: hasta 6 SMMLV; tope por beneficiario: 12 SMMLV. El desembolso se gestiona con aliados financieros.',
    requirement:
      'Persona natural o jurídica con micronegocio no agropecuario en Colombia; SISBEN IV A, B o C o ingresos anuales inferiores a 50 SMMLV; destinar el crédito al micronegocio. El subcupo de mujeres exige titularidad femenina o más del 50 % de propiedad.',
    amountLabel: 'Tope por operación',
    amountValue: 'Hasta 6 SMMLV',
    amountHint: 'Cupo $180.000 millones · circular vigente',
    funding: 'cofinanciacion',
    stage: 'temprana',
    sector: 'multi',
    region: 'nacional',
    tags: ['Crédito blando', 'Micronegocios', 'Mujeres', 'Ventanilla activa'],
    urgency: 'continuous',
    urgencyLabel: 'Línea vigente · cupo publicado',
    keywords: 'bancoldex a pulso fondo mujer credito micronegocios',
    accent: 'black',
    isOpen: true,
    basesUrl: 'https://www.bancoldex.com/credito-traves-de-aliados/linea-de-credito-pulso',
  },
  {
    id: 'bancoldex-circular-018-2026',
    initials: 'BX',
    entity: 'Bancóldex / MinCIT',
    entitySub: 'Circular No. 018 del 29 de septiembre de 2026',
    title: 'Crédito para mipymes afectadas por el terremoto',
    summary:
      'Línea especial para micro, pequeñas y medianas empresas afectadas por el terremoto del 10 de agosto de 2026, con domicilio en 16 departamentos priorizados. Cupo publicado: aproximadamente $25.000 millones, hasta agotar los recursos del MinCIT. Excluye sector agropecuario.',
    requirement:
      'Mipymes de cualquier sector excepto agropecuario, con matrícula vigente y domicilio en los departamentos priorizados, y certificación de afectación (RUD/UNGRD o autoridad territorial de gestión del riesgo).',
    amountLabel: 'Cupo de la línea',
    amountValue: '$25.000.000.000 COP',
    amountHint: 'Hasta agotar recursos · tope hasta $300 millones (mediana)',
    funding: 'cofinanciacion',
    stage: 'ambas',
    sector: 'multi',
    region: 'nacional',
    tags: ['Crédito blando', 'Terremoto', 'Mipymes', 'Hasta agotar cupo'],
    urgency: 'continuous',
    urgencyLabel: 'Línea vigente hasta agotar cupo',
    keywords: 'bancoldex circular 018 2026 terremoto mipymes recuperacion productiva',
    accent: 'black',
    isOpen: true,
    basesUrl:
      'https://www.bancoldex.com/credito-traves-de-aliados/linea-de-credito-apoyo-la-recuperacion-productiva-de-mipymes-ubicadas-en',
  },
  {
    id: 'innpulsa-zasca-jovenes-valledupar',
    initials: 'iN',
    entity: 'iNNpulsa Colombia / MinCIT',
    entitySub: 'ZASCA Tecnologías Jóvenes',
    title: 'CFP Tecnologías Jóvenes Valledupar 2026',
    summary:
      'Formación, asistencia técnica y acceso a tecnologías para jóvenes en Valledupar y municipios aledaños. El listado iNNpulsa la marca abierta hasta agotar 65 cupos. La ficha publica TDR y anexos.',
    requirement:
      'Jóvenes colombianos entre 15 y 28 años cumplidos, ubicados en Valledupar o municipios aledaños, interesados en habilidades tecnológicas, productivas y empresariales en software y hardware.',
    amountLabel: 'Cupos publicados',
    amountValue: '65 cupos',
    amountHint: 'Hasta agotar beneficiarios',
    funding: 'aceleradora',
    stage: 'temprana',
    sector: 'tech',
    region: 'caribe',
    tags: ['ZASCA', 'Jóvenes', 'Valledupar', 'Hasta agotar cupos'],
    urgency: 'continuous',
    urgencyLabel: 'Abierta hasta agotar 65 cupos',
    keywords: 'innpulsa zasca jovenes valledupar tecnologias software hardware',
    accent: 'slate',
    isOpen: true,
    basesUrl:
      'https://convocatorias.innpulsacolombia.com/convocatoria/zasca-tecnologias-jovenes-valledupar-2026-inscribete-65-cupos-disponibles-twadw',
  },
  {
    id: 'innpulsa-zasca-jovenes-sincelejo',
    initials: 'iN',
    entity: 'iNNpulsa Colombia / MinCIT',
    entitySub: 'ZASCA Tecnologías Jóvenes',
    title: 'CFP Tecnologías Jóvenes Sincelejo 2026',
    summary:
      'Formación, asistencia técnica y acceso a tecnologías para jóvenes en Sincelejo y municipios aledaños. El listado iNNpulsa la marca abierta hasta agotar 65 cupos. La ficha publica TDR y anexos.',
    requirement:
      'Jóvenes colombianos entre 15 y 28 años cumplidos, ubicados en Sincelejo o municipios aledaños, interesados en habilidades tecnológicas, productivas y empresariales en software y hardware.',
    amountLabel: 'Cupos publicados',
    amountValue: '65 cupos',
    amountHint: 'Hasta agotar beneficiarios',
    funding: 'aceleradora',
    stage: 'temprana',
    sector: 'tech',
    region: 'caribe',
    tags: ['ZASCA', 'Jóvenes', 'Sincelejo', 'Hasta agotar cupos'],
    urgency: 'continuous',
    urgencyLabel: 'Abierta hasta agotar 65 cupos',
    keywords: 'innpulsa zasca jovenes sincelejo tecnologias software hardware',
    accent: 'slate',
    isOpen: true,
    basesUrl:
      'https://convocatorias.innpulsacolombia.com/convocatoria/zasca-tecnologias-jovenes-sincelejo-2026-inscribete-65-cupos-disponibles-nenc7g',
  },
  {
    id: 'innpulsa-zasca-jovenes-floridablanca',
    initials: 'iN',
    entity: 'iNNpulsa Colombia / MinCIT',
    entitySub: 'ZASCA Tecnologías Jóvenes',
    title: 'CFP Tecnologías Jóvenes Floridablanca 2026',
    summary:
      'Formación, asistencia técnica y acceso a tecnologías para jóvenes en Floridablanca y municipios aledaños. El listado iNNpulsa la marca abierta hasta agotar 100 cupos. La ficha publica TDR y anexos.',
    requirement:
      'Jóvenes colombianos entre 15 y 28 años cumplidos, ubicados en Floridablanca o municipios aledaños, interesados en habilidades tecnológicas, productivas y empresariales en software y hardware.',
    amountLabel: 'Cupos publicados',
    amountValue: '100 cupos',
    amountHint: 'Hasta agotar beneficiarios',
    funding: 'aceleradora',
    stage: 'temprana',
    sector: 'tech',
    region: 'santanderes',
    tags: ['ZASCA', 'Jóvenes', 'Floridablanca', 'Hasta agotar cupos'],
    urgency: 'continuous',
    urgencyLabel: 'Abierta hasta agotar 100 cupos',
    keywords: 'innpulsa zasca jovenes floridablanca tecnologias software hardware',
    accent: 'slate',
    isOpen: true,
    basesUrl:
      'https://convocatorias.innpulsacolombia.com/convocatoria/zasca-tecnologias-jovenes-floridablanca-2026-inscribete-100-cupos-disponibles-umdquq',
  },
  {
    id: 'innpulsa-zasca-bucaramanga-cpts',
    initials: 'iN',
    entity: 'iNNpulsa Colombia / MinCIT',
    entitySub: 'ZASCA Tecnologías',
    title: 'CFP Tecnologías Bucaramanga 2026',
    summary:
      'Asistencia técnica, formación y uso de tecnologías para unidades productivas y MiPymes de cualquier sector en Bucaramanga y municipios aledaños. El listado iNNpulsa la marca abierta hasta agotar 500 cupos. La ficha publica TDR.',
    requirement:
      'Unidad productiva de cualquier sector (persona natural o jurídica, emprendedor, micronegocio o mipyme) ubicada en Bucaramanga o municipios aledaños.',
    amountLabel: 'Cupos publicados',
    amountValue: '500 cupos',
    amountHint: 'Hasta agotar beneficiarios',
    funding: 'aceleradora',
    stage: 'ambas',
    sector: 'multi',
    region: 'santanderes',
    tags: ['ZASCA', 'Bucaramanga', 'Tecnologías', 'Hasta agotar cupos'],
    urgency: 'continuous',
    urgencyLabel: 'Abierta hasta agotar 500 cupos',
    keywords: 'innpulsa zasca bucaramanga tecnologias cpts mipymes',
    accent: 'slate',
    isOpen: true,
    basesUrl:
      'https://convocatorias.innpulsacolombia.com/convocatoria/zasca-tecnologias-bucaramanga-2026-inscribete-500-cupos-disponibles-cpts-92coq',
  },
  {
    id: 'innpulsa-zasca-cucuta-cpts',
    initials: 'iN',
    entity: 'iNNpulsa Colombia / MinCIT',
    entitySub: 'ZASCA Tecnologías',
    title: 'CFP Tecnologías Cúcuta 2026',
    summary:
      'Asistencia técnica, formación y uso de tecnologías para unidades productivas y MiPymes de cualquier sector en Cúcuta y municipios aledaños. El listado iNNpulsa la marca abierta hasta agotar 60 cupos. La ficha publica TDR y anexos.',
    requirement:
      'Unidad productiva de cualquier sector (persona natural o jurídica, emprendedor, micronegocio o mipyme) ubicada en Cúcuta o municipios aledaños.',
    amountLabel: 'Cupos publicados',
    amountValue: '60 cupos',
    amountHint: 'Hasta agotar beneficiarios',
    funding: 'aceleradora',
    stage: 'ambas',
    sector: 'multi',
    region: 'santanderes',
    tags: ['ZASCA', 'Cúcuta', 'Tecnologías', 'Hasta agotar cupos'],
    urgency: 'continuous',
    urgencyLabel: 'Abierta hasta agotar 60 cupos',
    keywords: 'innpulsa zasca cucuta tecnologias cpts mipymes',
    accent: 'slate',
    isOpen: true,
    basesUrl:
      'https://convocatorias.innpulsacolombia.com/convocatoria/zasca-tecnologias-cucuta-2026-inscribete-60-cupos-disponibles-byputq',
  },
  {
    id: 'innpulsa-zasca-arauca-cpts',
    initials: 'iN',
    entity: 'iNNpulsa Colombia / MinCIT',
    entitySub: 'ZASCA Tecnologías',
    title: 'CFP Tecnologías Arauca 2026',
    summary:
      'Asistencia técnica, formación y uso de tecnologías para unidades productivas y MiPymes de cualquier sector en Arauca y municipios aledaños. El listado iNNpulsa la marca abierta hasta agotar 150 cupos. La ficha publica TDR y anexos.',
    requirement:
      'Unidad productiva de cualquier sector (persona natural o jurídica, emprendedor, micronegocio o mipyme) ubicada en Arauca o municipios aledaños.',
    amountLabel: 'Cupos publicados',
    amountValue: '150 cupos',
    amountHint: 'Hasta agotar beneficiarios',
    funding: 'aceleradora',
    stage: 'ambas',
    sector: 'multi',
    region: 'orinoquia',
    tags: ['ZASCA', 'Arauca', 'Tecnologías', 'Hasta agotar cupos'],
    urgency: 'continuous',
    urgencyLabel: 'Abierta hasta agotar 150 cupos',
    keywords: 'innpulsa zasca arauca tecnologias cpts mipymes',
    accent: 'slate',
    isOpen: true,
    basesUrl:
      'https://convocatorias.innpulsacolombia.com/convocatoria/zasca-tecnologias-arauca-2026-inscribete-150-cupos-disponibles-6iydow',
  },
  {
    id: 'innpulsa-logyca-gs1',
    initials: 'iN',
    entity: 'iNNpulsa Colombia / MinCIT',
    entitySub: 'Alianza LOGYCA / GS1',
    title: 'Servicios complementarios logísticos, de colaboración y códigos de barras',
    summary:
      'Alianza MinCIT, iNNpulsa y LOGYCA/ASOCIACIÓN: siete servicios gratuitos bajo el estándar GS1 para identificación, colaboración y logística. Abierta hasta el 31 de octubre de 2027.',
    requirement: 'Empresarios o emprendedores en Colombia que requieran estándares GS1 / LOGYCA.',
    amountLabel: 'Beneficio principal',
    amountValue: '7 servicios GS1 gratuitos',
    amountHint: 'Cierre 31 oct 2027',
    funding: 'aceleradora',
    stage: 'ambas',
    sector: 'multi',
    region: 'nacional',
    tags: ['Logística', 'Códigos de barras', 'Nacional', 'Sin costo'],
    urgency: 'open',
    urgencyLabel: 'Cierra el 31 de octubre de 2027',
    keywords: 'innpulsa logyca gs1 codigos de barras mincit',
    accent: 'yellow',
    closesAt: '2027-10-31',
    isOpen: true,
    basesUrl: 'https://convocatorias.innpulsacolombia.com/convocatoria/69bb119298e5068a5213f26c',
  },
  {
    id: 'prosperidad-inclusion-financiera',
    initials: 'PS',
    entity: 'Prosperidad Social',
    entitySub: 'Economía Popular para el Cambio',
    title: 'Inclusión Financiera para la Economía Popular',
    summary:
      'Crédito asociativo con Banco Agrario y garantía FNG (90 % sin costo para el solicitante) para unidades productivas asociativas. Tope publicado: hasta 80 SMMLV ($140 millones en 2026), más compensación del 14 % por buen pago e implementación del plan de inversión. La ficha indica inscripción hasta agotar recursos.',
    requirement:
      'Unidad productiva asociativa legalmente constituida, mínimo tres personas, de las cuales al menos el 61 % sea población objeto de Prosperidad Social (Sisbén IV A–C, víctimas en RUV o comunidades indígenas certificadas).',
    amountLabel: 'Tope del crédito',
    amountValue: 'Hasta 80 SMMLV',
    amountHint: '$140.000.000 COP en 2026 · hasta agotar recursos',
    funding: 'cofinanciacion',
    stage: 'ambas',
    sector: 'multi',
    region: 'nacional',
    tags: ['Crédito asociativo', 'Economía popular', 'Garantía FNG', 'Hasta agotar'],
    urgency: 'continuous',
    urgencyLabel: 'Inscripción hasta agotar recursos',
    keywords: 'prosperidad social inclusion financiera economia popular banco agrario fng',
    accent: 'slate',
    isOpen: true,
    basesUrl:
      'https://prosperidadsocial.gov.co/programas/economia-popular-para-el-cambio/inclusion-financiera-para-la-economia-popular/',
  },
]

export function matchesRegion(item: Convocatoria, region: string) {
  if (region === 'all') return true
  if (item.region === 'nacional') return true
  return item.region === region
}

export function isOpenToday(item: Convocatoria) {
  return item.urgency !== 'upcoming' && item.urgency !== 'closed'
}
