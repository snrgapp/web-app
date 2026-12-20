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

export const RADAR_REVIEWED_AT = '2026-12-20'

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
 * Fichas contrastadas el 2026-12-20 en listados públicos (sin login).
 * Solo convocatorias con cierre vigente o ventanilla activa y URL de ficha/TDR.
 * Portales sin respuesta o sin llamado abierto verificable no tienen ficha.
 */
export const CONVOCATORIAS: Convocatoria[] = [
  {
    id: 'fondo-emprender-168-volver-a-crecer',
    initials: 'FE',
    entity: 'Fondo Emprender (SENA)',
    entitySub: 'Convocatoria focalizada No. 168',
    title: 'Volver a Crecer — recuperación de territorios afectados',
    summary:
      'Capital semilla del Fondo Emprender para fortalecer iniciativas productivas formalmente constituidas en Caldas, Chocó, Quindío, Risaralda, Valle del Cauca y Tolima, que acrediten afectaciones del terremoto del 10 de agosto de 2026 o de incendios forestales. Bolsa publicada: $34.140.799.482. Cierre: 30 de diciembre de 2026, 6:00 p. m.',
    requirement:
      'Iniciativa, unidad productiva o plan de negocio constituido en Caldas, Chocó, Quindío, Risaralda, Valle del Cauca o Tolima, con afectación acreditada por el sismo del 10 de agosto de 2026 o por incendios forestales. Modalidad individual o asociativa.',
    amountLabel: 'Recursos asignados',
    amountValue: '$34.140.799.482 COP',
    amountHint: 'Cierre 30 dic 2026 · 6:00 p. m.',
    funding: 'semilla',
    stage: 'ambas',
    sector: 'multi',
    region: 'nacional',
    tags: ['Capital semilla', 'SENA', 'Eje cafetero', 'Valle', 'Tolima', 'Chocó'],
    urgency: 'soon',
    urgencyLabel: 'Cierra el 30 de diciembre',
    keywords: 'fondo emprender sena 168 volver a crecer terremoto incendios caldas chocó quindio risaralda valle tolima',
    accent: 'black',
    closesAt: '2026-12-30',
    basesUrl: 'https://www.fondoemprender.com/SitePages/FondoEmprenderConv1682026.aspx',
  },
  {
    id: 'fondo-mujer-a-pulso',
    initials: 'FM',
    entity: 'Fondo Mujer Libre y Productiva',
    entitySub: 'Convenio Bancóldex / Grupo Bicentenario',
    title: 'Línea de crédito A PULSO',
    summary:
      'Línea de redescuento activa para mujeres con actividades no agrícolas, con alivio parcial de capital. Tope por operación: hasta 6 SMMLV. El portal la marca Activa, con cierre el 31 de diciembre de 2026 a la 1:00 p. m.',
    requirement:
      'Mujer con micronegocio no agrícola; autorizar tratamiento de datos; el crédito se origina con establecimientos financieros aliados de la línea.',
    amountLabel: 'Tope por operación',
    amountValue: 'Hasta 6 SMMLV',
    amountHint: 'Activa · cierra 31 dic 2026 · 1:00 p. m.',
    funding: 'cofinanciacion',
    stage: 'temprana',
    sector: 'multi',
    region: 'nacional',
    tags: ['Crédito blando', 'Mujeres', 'Microempresa', 'Cierra 31 dic 2026'],
    urgency: 'soon',
    urgencyLabel: 'Cierra el 31 de diciembre',
    keywords: 'fondo mujer a pulso bancoldex credito microempresarias',
    accent: 'black',
    closesAt: '2026-12-31',
    basesUrl: 'https://fondomujer.gov.co/portfolio/linea-de-credito-creo-un-credito-para-conocernos/',
  },
  {
    id: 'innpulsa-iso-22000-2026',
    initials: 'iN',
    entity: 'iNNpulsa Colombia / MinCIT',
    entitySub: 'Ruta Milagro — calidad',
    title: 'Convocatoria nacional ISO 22000:2018',
    summary:
      'Asistencia para adoptar el sistema de gestión de inocuidad alimentaria ISO 22000, en el marco de la Ruta Milagro del MinCIT. El listado público de iNNpulsa la marca abierta del 16 de diciembre de 2026 al 22 de enero de 2027 (23:59).',
    requirement: 'Empresa o unidad productiva en Colombia que busque fortalecer gestión de inocuidad alimentaria con ISO 22000:2018.',
    amountLabel: 'Beneficio principal',
    amountValue: 'Asistencia técnica ISO 22000',
    amountHint: 'Cierre 22 ene 2027 · 23:59',
    funding: 'aceleradora',
    stage: 'ambas',
    sector: 'agro',
    region: 'nacional',
    tags: ['Calidad', 'ISO 22000', 'Alimentos', 'Ruta Milagro'],
    urgency: 'open',
    urgencyLabel: 'Cierra el 22 de enero de 2027',
    keywords: 'innpulsa iso 22000 inocuidad alimentaria ruta milagro mincit calidad',
    accent: 'yellow',
    closesAt: '2027-01-22',
    basesUrl:
      'https://convocatorias.innpulsacolombia.com/convocatoria/convocatoria-nacional-iso-220002018-d56yhg',
  },
  {
    id: 'innpulsa-estandares-calidad-2026',
    initials: 'iN',
    entity: 'iNNpulsa Colombia / MinCIT',
    entitySub: 'Ruta Milagro — calidad',
    title: 'Estándares de calidad ISO 9001, 14001, 45001, 17025 y 17034',
    summary:
      'Fortalecimiento de sistemas de gestión y requisitos técnicos de laboratorios y materiales de referencia (ISO 9001, 14001, 45001, ISO/IEC 17025 e ISO 17034). Abierta del 16 de diciembre de 2026 al 22 de enero de 2027 (23:59).',
    requirement: 'MiPymes o unidad productiva en Colombia que requiera uno de los estándares ISO publicados en la ficha.',
    amountLabel: 'Beneficio principal',
    amountValue: 'Asistencia técnica en estándares ISO',
    amountHint: 'Cierre 22 ene 2027 · 23:59',
    funding: 'aceleradora',
    stage: 'ambas',
    sector: 'multi',
    region: 'nacional',
    tags: ['Calidad', 'ISO', 'Laboratorios', 'Ruta Milagro'],
    urgency: 'open',
    urgencyLabel: 'Cierra el 22 de enero de 2027',
    keywords: 'innpulsa iso 9001 14001 45001 17025 17034 calidad laboratorios',
    accent: 'yellow',
    closesAt: '2027-01-22',
    basesUrl:
      'https://convocatorias.innpulsacolombia.com/convocatoria/convocatoria-nacional-estandares-de-calidad-isoiec-17025-iso-17034-iso-45001-iso-icx82q',
  },
  {
    id: 'innpulsa-ruta-milagro-mercado-libre',
    initials: 'iN',
    entity: 'iNNpulsa Colombia / MinCIT',
    entitySub: 'Ruta Milagro · Mercado Libre',
    title: 'Fortalecimiento del comercio electrónico con Mercado Libre',
    summary:
      'Hasta 12.000 emprendimientos en Colombia pueden fortalecer ventas en línea y llegar a clientes de todo el país con la Ruta Milagro y Mercado Libre. Cierre publicado: 31 de enero de 2027 (23:59).',
    requirement: 'Emprendimiento o unidad productiva en Colombia que busque vender o escalar en comercio electrónico.',
    amountLabel: 'Cupos publicados',
    amountValue: 'Hasta 12.000 emprendimientos',
    amountHint: 'Cierre 31 ene 2027 · 23:59',
    funding: 'aceleradora',
    stage: 'temprana',
    sector: 'comercio',
    region: 'nacional',
    tags: ['Comercio electrónico', 'Ruta Milagro', 'Mercado Libre', 'Nacional'],
    urgency: 'open',
    urgencyLabel: 'Cierra el 31 de enero de 2027',
    keywords: 'innpulsa ruta milagro mercado libre ecommerce emprendimientos',
    accent: 'yellow',
    closesAt: '2027-01-31',
    basesUrl:
      'https://convocatorias.innpulsacolombia.com/convocatoria/ruta-milagro-fortalecimiento-del-comercio-electronico-con-mercado-libre-nacional-x09zrw',
  },
  {
    id: 'innpulsa-logyca-gs1',
    initials: 'iN',
    entity: 'iNNpulsa Colombia / MinCIT',
    entitySub: 'Alianza LOGYCA / GS1',
    title: 'Servicios complementarios logísticos, de colaboración y códigos de barras',
    summary:
      'Alianza MinCIT, iNNpulsa y LOGYCA/ASOCIACIÓN: siete servicios gratuitos bajo el estándar GS1 para identificación, colaboración y logística. El listado público la mantiene abierta hasta el 31 de octubre de 2027.',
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
    basesUrl: 'https://convocatorias.innpulsacolombia.com/convocatoria/69bb119298e5068a5213f26c',
  },
  {
    id: 'innpulsa-zasca-bucaramanga-2026',
    initials: 'iN',
    entity: 'iNNpulsa Colombia / MinCIT',
    entitySub: 'ZASCA Tecnologías Bucaramanga',
    title: 'CFP Tecnologías Bucaramanga 2026',
    summary:
      'Acompañamiento, formación y uso de tecnologías para MiPymes y unidades productivas del área de Bucaramanga. El listado público la marca abierta hasta agotar 500 cupos, sin fecha de cierre.',
    requirement: 'Unidad productiva o MiPymes con operación en Bucaramanga / área metropolitana.',
    amountLabel: 'Cupos publicados',
    amountValue: '500 cupos',
    amountHint: 'Hasta agotar cupos',
    funding: 'aceleradora',
    stage: 'ambas',
    sector: 'tech',
    region: 'santanderes',
    tags: ['ZASCA', 'Bucaramanga', 'Tecnologías', 'Hasta agotar cupos'],
    urgency: 'continuous',
    urgencyLabel: 'Abierta hasta agotar cupos',
    keywords: 'innpulsa zasca bucaramanga tecnologias cfp',
    accent: 'slate',
    basesUrl:
      'https://convocatorias.innpulsacolombia.com/convocatoria/zasca-tecnologias-bucaramanga-2026-inscribete-500-cupos-disponibles-cpts-92coq',
  },
  {
    id: 'innpulsa-zasca-arauca-2026',
    initials: 'iN',
    entity: 'iNNpulsa Colombia / MinCIT',
    entitySub: 'ZASCA Tecnologías Arauca',
    title: 'CFP Tecnologías Arauca 2026',
    summary:
      'Asistencia técnica, formación y apropiación tecnológica para unidades productivas en Arauca. Listado público: abierta, 150 cupos, sin fecha de cierre.',
    requirement: 'Unidad productiva o MiPymes con operación en Arauca.',
    amountLabel: 'Cupos publicados',
    amountValue: '150 cupos',
    amountHint: 'Hasta agotar cupos',
    funding: 'aceleradora',
    stage: 'ambas',
    sector: 'tech',
    region: 'orinoquia',
    tags: ['ZASCA', 'Arauca', 'Tecnologías', 'Hasta agotar cupos'],
    urgency: 'continuous',
    urgencyLabel: 'Abierta hasta agotar cupos',
    keywords: 'innpulsa zasca arauca tecnologias cfp',
    accent: 'slate',
    basesUrl:
      'https://convocatorias.innpulsacolombia.com/convocatoria/zasca-tecnologias-arauca-2026-inscribete-150-cupos-disponibles-6iydow',
  },
  {
    id: 'innpulsa-zasca-jovenes-floridablanca-2026',
    initials: 'iN',
    entity: 'iNNpulsa Colombia / MinCIT',
    entitySub: 'ZASCA Tecnologías Jóvenes',
    title: 'CFP Tecnologías Jóvenes Floridablanca 2026',
    summary:
      'Formación, asistencia técnica y acceso a tecnologías para jóvenes en Floridablanca, Santander. Listado público: abierta, 100 cupos, sin fecha de cierre.',
    requirement: 'Joven con unidad productiva, emprendimiento o ruta de empleabilidad en Floridablanca.',
    amountLabel: 'Cupos publicados',
    amountValue: '100 cupos',
    amountHint: 'Hasta agotar cupos',
    funding: 'aceleradora',
    stage: 'temprana',
    sector: 'tech',
    region: 'santanderes',
    tags: ['ZASCA', 'Jóvenes', 'Floridablanca', 'Hasta agotar cupos'],
    urgency: 'continuous',
    urgencyLabel: 'Abierta hasta agotar cupos',
    keywords: 'innpulsa zasca jovenes floridablanca santander tecnologias',
    accent: 'slate',
    basesUrl:
      'https://convocatorias.innpulsacolombia.com/convocatoria/zasca-tecnologias-jovenes-floridablanca-2026-inscribete-100-cupos-disponibles-umdquq',
  },
  {
    id: 'innpulsa-zasca-jovenes-valledupar-2026',
    initials: 'iN',
    entity: 'iNNpulsa Colombia / MinCIT',
    entitySub: 'ZASCA Tecnologías Jóvenes',
    title: 'CFP Tecnologías Jóvenes Valledupar 2026',
    summary:
      'Acompañamiento productivo y tecnológico para jóvenes en Valledupar. Listado público: abierta, 65 cupos, sin fecha de cierre.',
    requirement: 'Joven con unidad productiva, emprendimiento o ruta de empleabilidad en Valledupar.',
    amountLabel: 'Cupos publicados',
    amountValue: '65 cupos',
    amountHint: 'Hasta agotar cupos',
    funding: 'aceleradora',
    stage: 'temprana',
    sector: 'tech',
    region: 'caribe',
    tags: ['ZASCA', 'Jóvenes', 'Valledupar', 'Hasta agotar cupos'],
    urgency: 'continuous',
    urgencyLabel: 'Abierta hasta agotar cupos',
    keywords: 'innpulsa zasca jovenes valledupar cesar tecnologias',
    accent: 'slate',
    basesUrl:
      'https://convocatorias.innpulsacolombia.com/convocatoria/zasca-tecnologias-jovenes-valledupar-2026-inscribete-65-cupos-disponibles-twadw',
  },
  {
    id: 'innpulsa-zasca-jovenes-sincelejo-2026',
    initials: 'iN',
    entity: 'iNNpulsa Colombia / MinCIT',
    entitySub: 'ZASCA Tecnologías Jóvenes',
    title: 'CFP Tecnologías Jóvenes Sincelejo 2026',
    summary:
      'Acompañamiento productivo y tecnológico para jóvenes en Sincelejo. Listado público: abierta, 65 cupos, sin fecha de cierre.',
    requirement: 'Joven con unidad productiva, emprendimiento o ruta de empleabilidad en Sincelejo.',
    amountLabel: 'Cupos publicados',
    amountValue: '65 cupos',
    amountHint: 'Hasta agotar cupos',
    funding: 'aceleradora',
    stage: 'temprana',
    sector: 'tech',
    region: 'caribe',
    tags: ['ZASCA', 'Jóvenes', 'Sincelejo', 'Hasta agotar cupos'],
    urgency: 'continuous',
    urgencyLabel: 'Abierta hasta agotar cupos',
    keywords: 'innpulsa zasca jovenes sincelejo sucre tecnologias',
    accent: 'slate',
    basesUrl:
      'https://convocatorias.innpulsacolombia.com/convocatoria/zasca-tecnologias-jovenes-sincelejo-2026-inscribete-65-cupos-disponibles-nenc7g',
  },
  {
    id: 'innpulsa-zasca-cucuta-2026',
    initials: 'iN',
    entity: 'iNNpulsa Colombia / MinCIT',
    entitySub: 'ZASCA Tecnologías Cúcuta',
    title: 'CFP Tecnologías Cúcuta 2026',
    summary:
      'Asistencia técnica y formación tecnológica para unidades productivas en Cúcuta. Listado público: abierta, 60 cupos, sin fecha de cierre.',
    requirement: 'Unidad productiva o MiPymes con operación en Cúcuta, Norte de Santander.',
    amountLabel: 'Cupos publicados',
    amountValue: '60 cupos',
    amountHint: 'Hasta agotar cupos',
    funding: 'aceleradora',
    stage: 'ambas',
    sector: 'tech',
    region: 'santanderes',
    tags: ['ZASCA', 'Cúcuta', 'Tecnologías', 'Hasta agotar cupos'],
    urgency: 'continuous',
    urgencyLabel: 'Abierta hasta agotar cupos',
    keywords: 'innpulsa zasca cucuta norte de santander tecnologias cfp',
    accent: 'slate',
    basesUrl:
      'https://convocatorias.innpulsacolombia.com/convocatoria/zasca-tecnologias-cucuta-2026-inscribete-60-cupos-disponibles-byputq',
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
