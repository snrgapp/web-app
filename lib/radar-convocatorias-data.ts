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

export const RADAR_REVIEWED_AT = '2026-12-01'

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
 * Fichas contrastadas el 2026-12-01 en listados públicos (sin login).
 * Solo convocatorias con cierre vigente o ventanilla activa y URL de ficha/TDR HTTP 200.
 * Portales sin respuesta o sin llamado abierto verificable no tienen ficha.
 */
export const CONVOCATORIAS: Convocatoria[] = [
  {
    id: 'innpulsa-cfp-nortedesantander-c2',
    initials: 'iN',
    entity: 'iNNpulsa Colombia / MinCIT',
    entitySub: 'ZASCA Tecnologías',
    title: 'CFP Tecnologías Norte de Santander — Cohorte 2',
    summary:
      'Postulación presencial para vincular 300 unidades productivas o MiPymes de cualquier sector en municipios de Norte de Santander. El listado iNNpulsa la marca abierta hasta el 2 de diciembre de 2026.',
    requirement: 'Unidad productiva o MiPymes ubicada en Norte de Santander.',
    amountLabel: 'Beneficio principal',
    amountValue: 'Fortalecimiento ZASCA Tecnologías',
    amountHint: '300 cupos · postulación presencial',
    funding: 'aceleradora',
    stage: 'ambas',
    sector: 'multi',
    region: 'santanderes',
    tags: ['ZASCA', 'Norte de Santander', 'Cierra 2 dic 2026'],
    urgency: 'urgent',
    urgencyLabel: 'Cierra el 2 de diciembre',
    keywords: 'innpulsa zasca norte de santander cucuta tecnologias cohorte 2',
    accent: 'slate',
    closesAt: '2026-12-02',
    scrapedAt: '2026-12-01T12:00:00.000Z',
    isOpen: true,
    basesUrl: 'https://convocatorias.innpulsacolombia.com/convocatoria/69f3d045a338026cc9d9e0f2',
  },
  {
    id: 'mundo-mujer-red-2027',
    initials: 'FM',
    entity: 'Fundación Mundo Mujer',
    entitySub: 'Red de Emprendimiento para Mujeres 2027',
    title: 'Red de Emprendimiento para Mujeres 2027',
    summary:
      'Formación, asistencia técnica y conexión de mercados para mujeres emprendedoras y asociaciones lideradas por mujeres en Colombia. Inscripciones abiertas hasta el 10 de diciembre de 2026. Incluye premio en especie Leonor Melo de Velasco (hasta $25 millones) en la ruta de preaceleración.',
    requirement:
      'Mujer emprendedora o asociación liderada por mujeres, con negocio en funcionamiento (mínimo 1 año incubación o 2 años preaceleración) en sectores priorizados.',
    amountLabel: 'Premio en especie (preaceleración)',
    amountValue: 'Hasta $25.000.000 COP',
    amountHint: 'Cierre 10 dic 2026 · ~150 cupos',
    funding: 'aceleradora',
    stage: 'ambas',
    sector: 'multi',
    region: 'nacional',
    tags: ['Mujeres', 'Incubación', 'Preaceleración', 'Cierra 10 dic 2026'],
    urgency: 'soon',
    urgencyLabel: 'Cierra el 10 de diciembre',
    keywords: 'mundo mujer red emprendimiento 2027 fmm incubacion preaceleracion',
    accent: 'black',
    closesAt: '2026-12-10',
    scrapedAt: '2026-12-01T12:00:00.000Z',
    isOpen: true,
    basesUrl: 'https://www.fmm.org.co/convocatoria-2027/docs/terminos-referencia-red-2027.pdf',
    sourceUrl: 'https://www.fmm.org.co/convocatoria-2027/',
  },
  {
    id: 'innpulsa-ruta-milagro',
    initials: 'iN',
    entity: 'iNNpulsa Colombia / MinCIT',
    entitySub: 'Alianza Mercado Libre',
    title: 'Ruta Milagro — comercio electrónico con Mercado Libre',
    summary:
      'Hasta 12.000 emprendimientos de Colombia pueden fortalecer ventas en línea con la Ruta Milagro y Mercado Libre. El listado iNNpulsa la marca abierta hasta el 20 de diciembre de 2026 a las 23:59.',
    requirement: 'Emprendimiento o unidad productiva en Colombia que busque vender en Mercado Libre.',
    amountLabel: 'Beneficio principal',
    amountValue: 'Fortalecimiento e-commerce',
    amountHint: 'Hasta 12.000 cupos · cierre 20 dic 2026 23:59',
    funding: 'aceleradora',
    stage: 'temprana',
    sector: 'comercio',
    region: 'nacional',
    tags: ['Comercio electrónico', 'Mercado Libre', 'Nacional', 'Cierra 20 dic 2026'],
    urgency: 'soon',
    urgencyLabel: 'Cierra el 20 de diciembre',
    keywords: 'innpulsa ruta milagro mercado libre ecommerce nacional',
    accent: 'yellow',
    closesAt: '2026-12-20',
    scrapedAt: '2026-12-01T12:00:00.000Z',
    isOpen: true,
    basesUrl:
      'https://convocatorias.innpulsacolombia.com/convocatoria/ruta-milagro-fortalecimiento-del-comercio-electronico-con-mercado-libre-nacional-x09zrw',
  },
  {
    id: 'fondo-emprender-168',
    initials: 'FE',
    entity: 'Fondo Emprender / SENA',
    entitySub: 'Convocatoria focalizada No. 168',
    title: 'Volver a Crecer — recuperación de territorios afectados',
    summary:
      'Capital semilla condonable para fortalecer unidades productivas formales afectadas por el terremoto del 10 de agosto de 2026 o por incendios forestales en Caldas, Chocó, Quindío, Risaralda, Valle del Cauca y Tolima. Bolsa: $34.140.799.482. Cierre: 30 de diciembre de 2026, 6:00 p. m.',
    requirement:
      'Negocio formal con al menos un año de operación, matrícula vigente y renovada, localizado en los departamentos priorizados y con afectación acreditada.',
    amountLabel: 'Tope modalidad individual',
    amountValue: 'Hasta 42 SMMLV',
    amountHint: 'Bolsa $34.140.799.482 · cierre 30 dic 18:00',
    funding: 'semilla',
    stage: 'ambas',
    sector: 'multi',
    region: 'nacional',
    tags: ['Capital semilla', 'Terremoto', 'Incendios', 'Cierra 30 dic 2026'],
    urgency: 'open',
    urgencyLabel: 'Cierra el 30 de diciembre',
    keywords: 'fondo emprender 168 volver a crecer sena terremoto incendios capital semilla',
    accent: 'yellow',
    closesAt: '2026-12-30',
    scrapedAt: '2026-12-01T12:00:00.000Z',
    isOpen: true,
    basesUrl:
      'https://www.fondoemprender.com/DocsConvocatoriasNacionales/2026/Octubre/CONVOCATORIA%20No.%20168%20VOLVER%20A%20CRECER_M.pdf',
    sourceUrl: 'https://www.fondoemprender.com/SitePages/FondoEmprenderConv1682026.aspx',
  },
  {
    id: 'bancoldex-a-pulso',
    initials: 'BX',
    entity: 'Bancóldex / MinCIT',
    entitySub: 'Circular 003 · modificación 1',
    title: 'Línea de crédito A PULSO',
    summary:
      'Línea de redescuento vigente para micronegocios no agropecuarios de la economía popular, con cupo publicado de $180.000 millones. Tope por operación: 6 SMMLV. Vigencia del cupo: 30 de diciembre de 2026 o hasta agotar recursos.',
    requirement:
      'Persona natural o jurídica con micronegocio no agropecuario; SISBEN IV A, B o C o ingresos anuales inferiores a 50 SMMLV; destinar el crédito al micronegocio.',
    amountLabel: 'Tope por operación',
    amountValue: 'Hasta 6 SMMLV',
    amountHint: 'Cupo $180.000 millones · hasta 30 dic 2026 o agotar',
    funding: 'cofinanciacion',
    stage: 'temprana',
    sector: 'multi',
    region: 'nacional',
    tags: ['Crédito blando', 'Economía popular', 'Micronegocio', 'Ventanilla activa'],
    urgency: 'open',
    urgencyLabel: 'Vigente hasta el 30 de diciembre o agotar',
    keywords: 'bancoldex a pulso credito micronegocios mincit circular 003',
    accent: 'black',
    closesAt: '2026-12-30',
    scrapedAt: '2026-12-01T12:00:00.000Z',
    isOpen: true,
    basesUrl: 'https://www.bancoldex.com/credito-traves-de-aliados/linea-de-credito-pulso',
  },
  {
    id: 'finagro-lec-nino-132',
    initials: 'FG',
    entity: 'Finagro',
    entitySub: 'Circular Externa 132 de 2026',
    title: 'LEC Fenómeno del Niño — incluye insumos',
    summary:
      'La Circular 132 incluye el destino de crédito 32000 (adquisición de insumos) en la LEC Desarrollo Productivo – Fenómeno del Niño. Operaciones redescontadas desde el 24 de noviembre de 2026, hasta agotar recursos o el 31 de diciembre de 2026.',
    requirement: 'Productor agropecuario elegible ante Finagro, vía intermediario financiero.',
    amountLabel: 'Instrumento',
    amountValue: 'Crédito de fomento LEC',
    amountHint: 'Hasta 31 dic 2026 o agotar recursos',
    funding: 'cofinanciacion',
    stage: 'ambas',
    sector: 'agro',
    region: 'nacional',
    tags: ['Agroindustria', 'LEC', 'Fenómeno del Niño', 'Insumos'],
    urgency: 'open',
    urgencyLabel: 'Vigente hasta el 31 de diciembre o agotar',
    keywords: 'finagro lec nino circular 132 insumos 2026',
    accent: 'yellow',
    closesAt: '2026-12-31',
    scrapedAt: '2026-12-01T12:00:00.000Z',
    isOpen: true,
    basesUrl: 'https://www.finagro.com.co/sites/default/files/2026-11/Circular%20Externa%20No.132%20de%202026.pdf',
    sourceUrl:
      'https://www.finagro.com.co/transparencia-y-acceso-informacion-publica/normativa/circulares/circular-externa-132-de-2026',
  },
  {
    id: 'finagro-lec-casanare-135',
    initials: 'FG',
    entity: 'Finagro',
    entitySub: 'Circular Externa 135 de 2026',
    title: 'LEC Reactivación Agropecuaria — medianos Casanare',
    summary:
      'Apertura de la LEC Reactivación Agropecuaria 2026 para medianos productores en Casanare (operaciones desde el 30 de noviembre). También informa recursos adicionales para pequeños productores del mismo departamento. Vigencia: 31 de diciembre de 2026 o hasta agotar.',
    requirement: 'Mediano o pequeño productor agropecuario en Casanare, vía intermediario financiero.',
    amountLabel: 'Instrumento',
    amountValue: 'Crédito de fomento LEC',
    amountHint: 'Casanare · hasta 31 dic 2026 o agotar',
    funding: 'cofinanciacion',
    stage: 'mediana',
    sector: 'agro',
    region: 'orinoquia',
    tags: ['Agroindustria', 'LEC', 'Casanare', 'Reactivación'],
    urgency: 'open',
    urgencyLabel: 'Vigente hasta el 31 de diciembre o agotar',
    keywords: 'finagro lec reactivacion casanare circular 135 medianos',
    accent: 'yellow',
    closesAt: '2026-12-31',
    scrapedAt: '2026-12-01T12:00:00.000Z',
    isOpen: true,
    basesUrl: 'https://www.finagro.com.co/sites/default/files/2026-11/Circular%20Externa%20No.%20135%20de%202026.pdf',
    sourceUrl:
      'https://www.finagro.com.co/transparencia-y-acceso-informacion-publica/normativa/circulares/circular-externa-135-de-2026',
  },
  {
    id: 'gef-bucaramanga-2026',
    initials: 'CC',
    entity: 'Cámara de Comercio de Bucaramanga',
    entitySub: 'Global Events & Fairs (GEF) 2026',
    title: 'GEF 2026 — cofinanciación de ferias internacionales',
    summary:
      'Cofinancia hasta $5.000.000 COP más IVA la participación de empresas exportadoras de Santander en ferias, agendas comerciales o misiones de compradores. 33 cupos por orden de llegada. Abierta hasta el 31 de diciembre de 2026 o hasta completar cupos.',
    requirement:
      'Empresa registrada en la Cámara de Comercio de Bucaramanga, matrícula renovada, mínimo dos años de antigüedad y haber exportado en 2025.',
    amountLabel: 'Cofinanciación por empresa',
    amountValue: 'Hasta $5.000.000 COP + IVA',
    amountHint: '33 cupos · cierre 31 dic 2026 o agotar',
    funding: 'cofinanciacion',
    stage: 'mediana',
    sector: 'comercio',
    region: 'santanderes',
    tags: ['Exportación', 'Ferias', 'Santander', 'Cierra 31 dic 2026'],
    urgency: 'open',
    urgencyLabel: 'Cierra el 31 de diciembre o al agotar cupos',
    keywords: 'gef bucaramanga camara comercio ferias internacionales exportadores',
    accent: 'slate',
    closesAt: '2026-12-31',
    scrapedAt: '2026-12-01T12:00:00.000Z',
    isOpen: true,
    basesUrl: 'https://www.camaradirecta.com/storage/documentos/6dd79b1da4030e02db3c1140f761d41b37f659c7.pdf',
    sourceUrl: 'https://www.camaradirecta.com/convocatorias-basicas/convocatoria-gef-2026',
  },
  {
    id: 'innpulsa-logyca-gs1',
    initials: 'iN',
    entity: 'iNNpulsa Colombia / MinCIT',
    entitySub: 'Alianza LOGYCA / GS1',
    title: 'Servicios complementarios logísticos, de colaboración y códigos de barras',
    summary:
      'Alianza MinCIT, iNNpulsa y LOGYCA/ASOCIACIÓN: siete servicios gratuitos bajo el estándar GS1 para identificación, colaboración y logística. El listado iNNpulsa la marca abierta hasta el 31 de octubre de 2027.',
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
    scrapedAt: '2026-12-01T12:00:00.000Z',
    isOpen: true,
    basesUrl: 'https://convocatorias.innpulsacolombia.com/convocatoria/69bb119298e5068a5213f26c',
  },
  {
    id: 'bancoldex-terremoto-018',
    initials: 'BX',
    entity: 'Bancóldex / MinCIT',
    entitySub: 'Circular 018 de 2026',
    title: 'Crédito para mipymes afectadas por el terremoto',
    summary:
      'Línea especial con cupo de $25.000 millones para micro, pequeñas y medianas empresas afectadas por el terremoto del 10 de agosto de 2026, en departamentos priorizados. Sin fecha de cierre en la ficha: vigente hasta agotar recursos del MinCIT.',
    requirement:
      'Mipymes no agropecuarias con matrícula vigente, domicilio en departamentos priorizados y certificación de afectación (RUD/UNGRD o autoridad territorial).',
    amountLabel: 'Tope por empresa',
    amountValue: 'Hasta $300.000.000 COP',
    amountHint: 'Micro $100 M · pequeña $200 M · mediana $300 M',
    funding: 'cofinanciacion',
    stage: 'ambas',
    sector: 'multi',
    region: 'nacional',
    tags: ['Crédito blando', 'Terremoto', 'Mipymes', 'Hasta agotar cupo'],
    urgency: 'continuous',
    urgencyLabel: 'Abierta hasta agotar cupo',
    keywords: 'bancoldex circular 018 terremoto mipymes recuperacion productiva',
    accent: 'black',
    scrapedAt: '2026-12-01T12:00:00.000Z',
    isOpen: true,
    basesUrl:
      'https://www.bancoldex.com/credito-traves-de-aliados/linea-de-credito-apoyo-la-recuperacion-productiva-de-mipymes-ubicadas-en',
  },
  {
    id: 'prosperidad-inclusion-financiera',
    initials: 'PS',
    entity: 'Prosperidad Social',
    entitySub: 'Banco Agrario y FNG',
    title: 'Inclusión Financiera para la Economía Popular',
    summary:
      'Crédito asociativo de hasta 80 SMMLV ($140 millones en 2026) con tasa preferencial, compensación del 14 % del capital y garantía FNG del 90 % sin costo para el solicitante. El formulario de inscripción permanece hasta agotar recursos.',
    requirement:
      'Unidad productiva asociativa con mínimo tres personas; al menos el 61 % debe ser población objeto de Prosperidad Social (Sisbén IV A–C, RUV o comunidades indígenas).',
    amountLabel: 'Tope del crédito',
    amountValue: 'Hasta 80 SMMLV',
    amountHint: '$140.000.000 COP en 2026 · hasta agotar',
    funding: 'cofinanciacion',
    stage: 'temprana',
    sector: 'multi',
    region: 'nacional',
    tags: ['Crédito asociativo', 'Economía popular', 'FNG', 'Hasta agotar recursos'],
    urgency: 'continuous',
    urgencyLabel: 'Abierta hasta agotar recursos',
    keywords: 'prosperidad inclusion financiera economia popular banco agrario fng',
    accent: 'slate',
    scrapedAt: '2026-12-01T12:00:00.000Z',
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
