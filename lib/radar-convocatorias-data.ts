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

export const RADAR_REVIEWED_AT = '2026-12-21'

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
 * Fichas contrastadas el 2026-12-21 en listados públicos (sin login).
 * Solo convocatorias con cierre vigente o ventanilla activa y URL de ficha/TDR.
 * Portales sin respuesta o sin llamado abierto verificable no tienen ficha.
 */
export const CONVOCATORIAS: Convocatoria[] = [
  {
    id: 'fondo-emprender-168',
    initials: 'FE',
    entity: 'Fondo Emprender / SENA',
    entitySub: 'Convocatoria focalizada 168',
    title: 'Volver a Crecer — Convocatoria 168',
    summary:
      'Capital semilla para fortalecimiento productivo (modalidad individual o asociativa) de unidades formalmente constituidas en Caldas, Chocó, Quindío, Risaralda, Valle del Cauca y Tolima, afectadas por el terremoto del 10 de agosto de 2026 o por incendios forestales. Bolsa $34.140.799.482. Cierre: 30 de diciembre de 2026, 6:00 p. m.',
    requirement:
      'Unidad productiva constituida y en operación al menos un año, localizada en los departamentos priorizados, con matrícula vigente y afectación acreditada por el terremoto o los incendios forestales.',
    amountLabel: 'Recursos de la convocatoria',
    amountValue: '$34.140.799.482 COP',
    amountHint: 'Hasta 42 SMMLV individual · cierra 30 dic 18:00',
    funding: 'semilla',
    stage: 'ambas',
    sector: 'multi',
    region: 'nacional',
    tags: ['Capital semilla', 'Terremoto', 'Eje cafetero', 'Cierra 30 dic 2026'],
    urgency: 'soon',
    urgencyLabel: 'Cierra en 9 días',
    keywords: 'fondo emprender 168 volver a crecer sena terremoto incendios capital semilla',
    accent: 'black',
    closesAt: '2026-12-30',
    basesUrl:
      'https://www.fondoemprender.com/DocsConvocatoriasNacionales/2026/Octubre/CONVOCATORIA%20No.%20168%20VOLVER%20A%20CRECER_M.pdf',
  },
  {
    id: 'fondo-mujer-a-pulso',
    initials: 'FM',
    entity: 'Fondo Mujer Libre y Productiva',
    entitySub: 'Convenio Bancóldex / Grupo Bicentenario',
    title: 'Línea de crédito A PULSO',
    summary:
      'Línea de redescuento activa para mujeres con actividades no agrícolas, con alivio parcial de capital. Tope por operación: hasta 6 SMMLV. El portal de Fondo Mujer la marca Activa, con cierre el 31 de diciembre de 2026 a la 1:00 p. m. Bancóldex mantiene la Circular 003 vigente, cupo $180.000 millones.',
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
    urgencyLabel: 'Cierra en 10 días',
    keywords: 'fondo mujer a pulso bancoldex credito microempresarias',
    accent: 'black',
    closesAt: '2026-12-31',
    basesUrl: 'https://fondomujer.gov.co/portfolio/linea-de-credito-creo-un-credito-para-conocernos/',
  },
  {
    id: 'finagro-circular-132',
    initials: 'FG',
    entity: 'Finagro',
    entitySub: 'Circular Externa 132 de 2026',
    title: 'LEC Fenómeno del Niño — destino insumos',
    summary:
      'La Circular Externa 132 incluye el destino de crédito 32000 (adquisición de insumos) en la LEC Desarrollo Productivo – Fenómeno del Niño. Las operaciones se reciben por orden de llegada hasta agotar recursos o hasta el 31 de diciembre de 2026, lo que ocurra primero.',
    requirement:
      'Productor agropecuario elegible ante Finagro, vía intermediario financiero, para el destino de adquisición de insumos de la LEC Fenómeno del Niño.',
    amountLabel: 'Instrumento',
    amountValue: 'Crédito LEC con tasa subsidiada',
    amountHint: 'Hasta 31 dic 2026 o agotar cupo',
    funding: 'cofinanciacion',
    stage: 'ambas',
    sector: 'agro',
    region: 'nacional',
    tags: ['Agroindustria', 'LEC', 'Insumos', 'Cierra 31 dic 2026'],
    urgency: 'soon',
    urgencyLabel: 'Cierra en 10 días',
    keywords: 'finagro circular 132 lec fenomeno del nino insumos 2026',
    accent: 'yellow',
    closesAt: '2026-12-31',
    basesUrl: 'https://www.finagro.com.co/sites/default/files/2026-11/Circular%20Externa%20No.132%20de%202026.pdf',
  },
  {
    id: 'ccb-bucaramanga-gef-2026',
    initials: 'CB',
    entity: 'Cámara de Comercio de Bucaramanga',
    entitySub: 'Global Events & Fairs (GEF)',
    title: 'GEF 2026 — cofinanciación de ferias internacionales',
    summary:
      'Cofinancia la participación de empresas exportadoras de Santander en ferias internacionales o misiones de compradores. Hasta 33 cupos, por orden de llegada, desde el 26 de febrero hasta el 31 de diciembre de 2026 o hasta agotar cupos.',
    requirement:
      'Empresa exportadora registrada en la Cámara de Comercio de Bucaramanga, matrícula 2026 renovada, mínimo dos años de antigüedad y haber exportado en 2025.',
    amountLabel: 'Cofinanciación por empresa',
    amountValue: 'Hasta $5.000.000 COP + IVA',
    amountHint: '33 cupos · cierra 31 dic 2026 o agotar',
    funding: 'cofinanciacion',
    stage: 'mediana',
    sector: 'comercio',
    region: 'santanderes',
    tags: ['Exportación', 'Santander', 'Ferias', 'Cierra 31 dic 2026'],
    urgency: 'soon',
    urgencyLabel: 'Cierra en 10 días',
    keywords: 'gef bucaramanga ferias internacionales exportadores santander cofinanciacion',
    accent: 'slate',
    closesAt: '2026-12-31',
    basesUrl: 'https://www.camaradirecta.com/storage/documentos/6dd79b1da4030e02db3c1140f761d41b37f659c7.pdf',
  },
  {
    id: 'innpulsa-iso-22000-2026',
    initials: 'iN',
    entity: 'iNNpulsa Colombia / MinCIT',
    entitySub: 'Ruta Milagro — calidad',
    title: 'Convocatoria nacional ISO 22000:2018',
    summary:
      'Formación y asistencia técnica para adoptar ISO 22000 (sistema de gestión de la inocuidad alimentaria) en el marco de la Ruta Milagro. El listado iNNpulsa la marca abierta desde el 16 de diciembre de 2026 hasta el 22 de enero de 2027 a las 23:59.',
    requirement:
      'Mipymes de la cadena alimentaria (producción primaria, fabricación, transporte, comercialización, servicios de alimentación y proveedores de empaques, insumos o equipos) en cualquiera de los 32 departamentos.',
    amountLabel: 'Beneficio principal',
    amountValue: 'Asistencia técnica ISO 22000',
    amountHint: 'Cierre 22 ene 2027 · 23:59',
    funding: 'aceleradora',
    stage: 'ambas',
    sector: 'agro',
    region: 'nacional',
    tags: ['Calidad', 'ISO 22000', 'Ruta Milagro', 'Cierra 22 ene 2027'],
    urgency: 'open',
    urgencyLabel: 'Cierre: 22 de enero de 2027',
    keywords: 'innpulsa iso 22000 ruta milagro inocuidad alimentaria calidad',
    accent: 'yellow',
    closesAt: '2027-01-22',
    basesUrl:
      'https://convocatorias.innpulsacolombia.com/convocatoria/convocatoria-nacional-iso-220002018-d56yhg',
  },
  {
    id: 'innpulsa-iso-estandares-calidad-2026',
    initials: 'iN',
    entity: 'iNNpulsa Colombia / MinCIT',
    entitySub: 'Ruta Milagro — calidad',
    title: 'Estándares de calidad ISO 9001, 14001, 45001, 17025 y 17034',
    summary:
      'Formación y asistencia técnica para adoptar ISO 9001, 14001 o 45001, o requisitos técnicos de laboratorios y materiales de referencia (ISO/IEC 17025 e ISO 17034), en el marco de la Ruta Milagro. Abierta desde el 16 de diciembre de 2026 hasta el 22 de enero de 2027 a las 23:59.',
    requirement:
      'Empresa o unidad productiva en Colombia que busque fortalecer un sistema de gestión ISO 9001, 14001 o 45001, o requisitos ISO/IEC 17025 / ISO 17034.',
    amountLabel: 'Beneficio principal',
    amountValue: 'Asistencia técnica ISO',
    amountHint: 'Cierre 22 ene 2027 · 23:59',
    funding: 'aceleradora',
    stage: 'ambas',
    sector: 'multi',
    region: 'nacional',
    tags: ['Calidad', 'ISO', 'Ruta Milagro', 'Cierra 22 ene 2027'],
    urgency: 'open',
    urgencyLabel: 'Cierre: 22 de enero de 2027',
    keywords: 'innpulsa iso 9001 14001 45001 17025 17034 calidad ruta milagro',
    accent: 'yellow',
    closesAt: '2027-01-22',
    basesUrl:
      'https://convocatorias.innpulsacolombia.com/convocatoria/convocatoria-nacional-estandares-de-calidad-isoiec-17025-iso-17034-iso-45001-iso-icx82q',
  },
  {
    id: 'innpulsa-ruta-milagro',
    initials: 'iN',
    entity: 'iNNpulsa Colombia / MinCIT',
    entitySub: 'Alianza Mercado Libre',
    title: 'Ruta Milagro — comercio electrónico con Mercado Libre',
    summary:
      'Hasta 12.000 emprendimientos de Colombia pueden fortalecer ventas en línea y llegar a clientes de todo el país con la Ruta Milagro y Mercado Libre. El listado iNNpulsa y la ficha oficial publican cierre el 31 de enero de 2027 a las 23:59.',
    requirement:
      'Emprendimiento o mipyme en Colombia que produzca o comercialice productos y quiera vender o fortalecer ventas en Mercado Libre. Aplica para nuevos y antiguos vendedores.',
    amountLabel: 'Beneficio principal',
    amountValue: 'Fortalecimiento e-commerce',
    amountHint: 'Hasta 12.000 cupos · cierre 31 ene 2027 · 23:59',
    funding: 'aceleradora',
    stage: 'ambas',
    sector: 'comercio',
    region: 'nacional',
    tags: ['Comercio electrónico', 'Mercado Libre', 'Nacional', 'Cierra 31 ene 2027'],
    urgency: 'open',
    urgencyLabel: 'Cierre: 31 de enero de 2027',
    keywords: 'innpulsa ruta milagro mercado libre comercio electronico',
    accent: 'yellow',
    closesAt: '2027-01-31',
    basesUrl:
      'https://convocatorias.innpulsacolombia.com/convocatoria/ruta-milagro-fortalecimiento-del-comercio-electronico-con-mercado-libre-nacional-x09zrw',
  },
  {
    id: 'bancoldex-circular-018',
    initials: 'BX',
    entity: 'Bancóldex / MinCIT',
    entitySub: 'Circular 018 de 2026 (vigente)',
    title: 'Recuperación productiva post terremoto',
    summary:
      'Línea especial de crédito para mipymes afectadas por el terremoto del 10 de agosto de 2026, con domicilio en 16 departamentos priorizados. Cupo publicado: $25.000 millones. Circular vigente, ventanilla hasta agotar cupo.',
    requirement:
      'Mipymes no agropecuarias con matrícula vigente, domicilio en los departamentos listados en la circular y certificación de afectación (RUD/UNGRD o autoridad territorial de gestión del riesgo).',
    amountLabel: 'Tope por microempresa',
    amountValue: 'Hasta $100.000.000 COP',
    amountHint: 'Pequeña $200 M · mediana $300 M · cupo $25.000 millones',
    funding: 'cofinanciacion',
    stage: 'ambas',
    sector: 'multi',
    region: 'nacional',
    tags: ['Crédito blando', 'Terremoto', 'Mipymes', 'Ventanilla activa'],
    urgency: 'continuous',
    urgencyLabel: 'Línea activa hasta agotar cupo',
    keywords: 'bancoldex circular 018 terremoto recuperacion productiva mipymes',
    accent: 'black',
    basesUrl:
      'https://www.bancoldex.com/credito-traves-de-aliados/linea-de-credito-apoyo-la-recuperacion-productiva-de-mipymes-ubicadas-en',
  },
  {
    id: 'bancoldex-turismo-milagro-i',
    initials: 'BX',
    entity: 'Bancóldex / FONTUR / MinCIT',
    entitySub: 'Circular 019 de 2026 (vigente)',
    title: 'Línea de crédito Turismo Milagro I',
    summary:
      'Línea especial de crédito para MiPymes turísticas con RNT vigente, afectadas por el terremoto del 10 de agosto de 2026. Cupo publicado: $60.000 millones (Circular 019). Circular vigente desde el 1 de diciembre de 2026 hasta agotar recursos o hasta el 13 de noviembre de 2027.',
    requirement:
      'Micro, pequeña o mediana empresa del sector turismo con Registro Nacional de Turismo vigente y domicilio en Antioquia, Caldas, Cauca, Chocó, Quindío, Cundinamarca, Caquetá, Risaralda, Huila, Tolima, Santander, Norte de Santander, Bolívar, Nariño, Sucre o Valle del Cauca.',
    amountLabel: 'Tope por microempresa',
    amountValue: 'Hasta $100.000.000 COP',
    amountHint: 'Pequeña $200 M · mediana $300 M · cupo $60.000 millones',
    funding: 'cofinanciacion',
    stage: 'ambas',
    sector: 'comercio',
    region: 'nacional',
    tags: ['Crédito blando', 'Turismo', 'Terremoto', 'Circular vigente'],
    urgency: 'continuous',
    urgencyLabel: 'Línea activa hasta agotar cupo',
    keywords: 'bancoldex turismo milagro I circular 019 fontur terremoto mipymes rnt',
    accent: 'black',
    closesAt: '2027-11-13',
    basesUrl: 'https://www.bancoldex.com/credito-traves-de-aliados/linea-de-credito-turismo-milagro-i',
  },
  {
    id: 'bancoldex-turismo-milagro-ii',
    initials: 'BX',
    entity: 'Bancóldex / FONTUR / MinCIT',
    entitySub: 'Circular 020 de 2026 (vigente)',
    title: 'Línea de crédito Turismo Milagro II',
    summary:
      'Línea especial de crédito para MiPymes prestadoras de servicios turísticos con RNT activo, con domicilio en departamentos afectados por el terremoto del 10 de agosto de 2026. Cupo publicado: $40.000 millones. Circular vigente desde el 1 de diciembre de 2026 hasta agotar recursos o hasta el 13 de noviembre de 2027.',
    requirement:
      'Micro, pequeña o mediana empresa prestadora de servicios turísticos con Registro Nacional de Turismo activo y domicilio en Antioquia, Caldas, Cauca, Chocó, Quindío, Cundinamarca, Caquetá, Risaralda, Huila, Tolima, Santander, Norte de Santander, Bolívar, Nariño, Sucre o Valle del Cauca.',
    amountLabel: 'Tope por microempresa',
    amountValue: 'Hasta $100.000.000 COP',
    amountHint: 'Pequeña $250 M · mediana $400 M · cupo $40.000 millones',
    funding: 'cofinanciacion',
    stage: 'ambas',
    sector: 'comercio',
    region: 'nacional',
    tags: ['Crédito blando', 'Turismo', 'Terremoto', 'Circular vigente'],
    urgency: 'continuous',
    urgencyLabel: 'Línea activa hasta agotar cupo',
    keywords: 'bancoldex turismo milagro II circular 020 fontur terremoto mipymes rnt',
    accent: 'black',
    closesAt: '2027-11-13',
    basesUrl: 'https://www.bancoldex.com/credito-traves-de-aliados/linea-de-credito-turismo-milagro-ii',
  },
  {
    id: 'innpulsa-logyca-gs1',
    initials: 'iN',
    entity: 'iNNpulsa Colombia / MinCIT',
    entitySub: 'Alianza LOGYCA / GS1',
    title: 'Servicios logísticos, colaboración y códigos de barras',
    summary:
      'Alianza MinCIT, iNNpulsa y LOGYCA/ASOCIACIÓN: siete servicios gratuitos bajo el estándar GS1 (códigos de barras, COLABORA, asesoría, tarjeta digital, autodiagnósticos y kit de productividad). Abierta hasta el 31 de octubre de 2027.',
    requirement: 'MiPyme legalmente constituida en Colombia que no sea miembro activo de LOGYCA/ASOCIACIÓN.',
    amountLabel: 'Beneficio principal',
    amountValue: '7 servicios GS1 gratuitos',
    amountHint: 'Cierre 31 oct 2027',
    funding: 'aceleradora',
    stage: 'ambas',
    sector: 'multi',
    region: 'nacional',
    tags: ['Logística', 'Códigos de barras', 'Nacional', 'Sin costo'],
    urgency: 'open',
    urgencyLabel: 'Cierre: 31 de octubre de 2027',
    keywords: 'innpulsa logyca gs1 codigos de barras mincit',
    accent: 'yellow',
    closesAt: '2027-10-31',
    basesUrl: 'https://convocatorias.innpulsacolombia.com/convocatoria/69bb119298e5068a5213f26c',
  },
  {
    id: 'innpulsa-zasca-jovenes-valledupar',
    initials: 'iN',
    entity: 'iNNpulsa Colombia / MinCIT',
    entitySub: 'ZASCA Tecnologías Jóvenes',
    title: 'ZASCA Tecnologías Jóvenes — Valledupar 2026',
    summary:
      'Acompañamiento, formación, asistencia técnica y acceso a tecnologías para jóvenes en Valledupar. El listado iNNpulsa la marca abierta sin fecha de cierre, hasta agotar 65 cupos.',
    requirement: 'Joven con unidad productiva o interés de fortalecimiento en Valledupar, Cesar.',
    amountLabel: 'Beneficio principal',
    amountValue: 'Fortalecimiento ZASCA Tecnologías',
    amountHint: '65 cupos · hasta agotar',
    funding: 'aceleradora',
    stage: 'temprana',
    sector: 'tech',
    region: 'caribe',
    tags: ['ZASCA', 'Jóvenes', 'Valledupar', 'Hasta agotar cupos'],
    urgency: 'continuous',
    urgencyLabel: 'Abierta hasta agotar cupos',
    keywords: 'innpulsa zasca tecnologias jovenes valledupar 2026',
    accent: 'slate',
    basesUrl:
      'https://convocatorias.innpulsacolombia.com/convocatoria/zasca-tecnologias-jovenes-valledupar-2026-inscribete-65-cupos-disponibles-twadw',
  },
  {
    id: 'innpulsa-zasca-jovenes-sincelejo',
    initials: 'iN',
    entity: 'iNNpulsa Colombia / MinCIT',
    entitySub: 'ZASCA Tecnologías Jóvenes',
    title: 'ZASCA Tecnologías Jóvenes — Sincelejo 2026',
    summary:
      'Acompañamiento, formación, asistencia técnica y acceso a tecnologías para jóvenes en Sincelejo. El listado iNNpulsa la marca abierta sin fecha de cierre, hasta agotar 65 cupos.',
    requirement: 'Joven con unidad productiva o interés de fortalecimiento en Sincelejo, Sucre.',
    amountLabel: 'Beneficio principal',
    amountValue: 'Fortalecimiento ZASCA Tecnologías',
    amountHint: '65 cupos · hasta agotar',
    funding: 'aceleradora',
    stage: 'temprana',
    sector: 'tech',
    region: 'caribe',
    tags: ['ZASCA', 'Jóvenes', 'Sincelejo', 'Hasta agotar cupos'],
    urgency: 'continuous',
    urgencyLabel: 'Abierta hasta agotar cupos',
    keywords: 'innpulsa zasca tecnologias jovenes sincelejo 2026',
    accent: 'slate',
    basesUrl:
      'https://convocatorias.innpulsacolombia.com/convocatoria/zasca-tecnologias-jovenes-sincelejo-2026-inscribete-65-cupos-disponibles-nenc7g',
  },
  {
    id: 'innpulsa-zasca-jovenes-floridablanca',
    initials: 'iN',
    entity: 'iNNpulsa Colombia / MinCIT',
    entitySub: 'ZASCA Tecnologías Jóvenes',
    title: 'ZASCA Tecnologías Jóvenes — Floridablanca 2026',
    summary:
      'Acompañamiento, formación, asistencia técnica y acceso a tecnologías para jóvenes en Floridablanca. El listado iNNpulsa la marca abierta sin fecha de cierre, hasta agotar 100 cupos.',
    requirement: 'Joven con unidad productiva o interés de fortalecimiento en Floridablanca, Santander.',
    amountLabel: 'Beneficio principal',
    amountValue: 'Fortalecimiento ZASCA Tecnologías',
    amountHint: '100 cupos · hasta agotar',
    funding: 'aceleradora',
    stage: 'temprana',
    sector: 'tech',
    region: 'santanderes',
    tags: ['ZASCA', 'Jóvenes', 'Floridablanca', 'Hasta agotar cupos'],
    urgency: 'continuous',
    urgencyLabel: 'Abierta hasta agotar cupos',
    keywords: 'innpulsa zasca tecnologias jovenes floridablanca 2026',
    accent: 'slate',
    basesUrl:
      'https://convocatorias.innpulsacolombia.com/convocatoria/zasca-tecnologias-jovenes-floridablanca-2026-inscribete-100-cupos-disponibles-umdquq',
  },
  {
    id: 'innpulsa-zasca-bucaramanga-cpts',
    initials: 'iN',
    entity: 'iNNpulsa Colombia / MinCIT',
    entitySub: 'ZASCA Tecnologías CPTS',
    title: 'ZASCA Tecnologías Bucaramanga 2026 — 500 cupos',
    summary:
      'Asistencia técnica, formación y uso de tecnologías para unidades productivas o MiPymes en Bucaramanga. El listado iNNpulsa la marca abierta sin fecha de cierre, hasta agotar 500 cupos CPTS.',
    requirement: 'Unidad productiva o MiPymes con operación en Bucaramanga, Santander.',
    amountLabel: 'Beneficio principal',
    amountValue: 'Fortalecimiento ZASCA Tecnologías',
    amountHint: '500 cupos CPTS · hasta agotar',
    funding: 'aceleradora',
    stage: 'ambas',
    sector: 'tech',
    region: 'santanderes',
    tags: ['ZASCA', 'Bucaramanga', 'CPTS', 'Hasta agotar cupos'],
    urgency: 'continuous',
    urgencyLabel: 'Abierta hasta agotar cupos',
    keywords: 'innpulsa zasca tecnologias bucaramanga cpts 500 cupos',
    accent: 'slate',
    basesUrl:
      'https://convocatorias.innpulsacolombia.com/convocatoria/zasca-tecnologias-bucaramanga-2026-inscribete-500-cupos-disponibles-cpts-92coq',
  },
  {
    id: 'innpulsa-zasca-cucuta',
    initials: 'iN',
    entity: 'iNNpulsa Colombia / MinCIT',
    entitySub: 'ZASCA Tecnologías CPTS',
    title: 'ZASCA Tecnologías Cúcuta 2026 — 60 cupos',
    summary:
      'Asistencia técnica, formación y uso de tecnologías para unidades productivas o MiPymes en Cúcuta. El listado iNNpulsa la marca abierta sin fecha de cierre, hasta agotar 60 cupos.',
    requirement: 'Unidad productiva o MiPymes con operación en Cúcuta, Norte de Santander.',
    amountLabel: 'Beneficio principal',
    amountValue: 'Fortalecimiento ZASCA Tecnologías',
    amountHint: '60 cupos · hasta agotar',
    funding: 'aceleradora',
    stage: 'ambas',
    sector: 'tech',
    region: 'santanderes',
    tags: ['ZASCA', 'Cúcuta', 'CPTS', 'Hasta agotar cupos'],
    urgency: 'continuous',
    urgencyLabel: 'Abierta hasta agotar cupos',
    keywords: 'innpulsa zasca tecnologias cucuta 60 cupos',
    accent: 'slate',
    basesUrl:
      'https://convocatorias.innpulsacolombia.com/convocatoria/zasca-tecnologias-cucuta-2026-inscribete-60-cupos-disponibles-byputq',
  },
  {
    id: 'innpulsa-zasca-arauca',
    initials: 'iN',
    entity: 'iNNpulsa Colombia / MinCIT',
    entitySub: 'ZASCA Tecnologías CPTS',
    title: 'ZASCA Tecnologías Arauca 2026 — 150 cupos',
    summary:
      'Asistencia técnica, formación y uso de tecnologías para unidades productivas o MiPymes en Arauca. El listado iNNpulsa la marca abierta sin fecha de cierre, hasta agotar 150 cupos.',
    requirement: 'Unidad productiva o MiPymes con operación en Arauca.',
    amountLabel: 'Beneficio principal',
    amountValue: 'Fortalecimiento ZASCA Tecnologías',
    amountHint: '150 cupos · hasta agotar',
    funding: 'aceleradora',
    stage: 'ambas',
    sector: 'tech',
    region: 'orinoquia',
    tags: ['ZASCA', 'Arauca', 'CPTS', 'Hasta agotar cupos'],
    urgency: 'continuous',
    urgencyLabel: 'Abierta hasta agotar cupos',
    keywords: 'innpulsa zasca tecnologias arauca 150 cupos',
    accent: 'slate',
    basesUrl:
      'https://convocatorias.innpulsacolombia.com/convocatoria/zasca-tecnologias-arauca-2026-inscribete-150-cupos-disponibles-6iydow',
  },
  {
    id: 'prosperidad-inclusion-financiera',
    initials: 'PS',
    entity: 'Prosperidad Social',
    entitySub: 'Banco Agrario y FNG',
    title: 'Inclusión Financiera para la Economía Popular',
    summary:
      'Crédito asociativo con tasa preferencial, garantía FNG del 90 % sin costo para el solicitante y compensación del 14 % del capital por buen pago. El formulario oficial permanece abierto de manera permanente hasta agotar recursos.',
    requirement:
      'Unidad productiva asociativa legalmente constituida, mínimo tres personas; al menos 61 % en SISBEN IV A01–A05, B01–B07 o C01–C18, víctimas con desplazamiento en el RUV o comunidades indígenas certificadas.',
    amountLabel: 'Tope del crédito',
    amountValue: 'Hasta 80 SMMLV',
    amountHint: 'Hasta $140.000.000 COP en 2026 · hasta agotar',
    funding: 'cofinanciacion',
    stage: 'ambas',
    sector: 'multi',
    region: 'nacional',
    tags: ['Crédito asociativo', 'Economía popular', 'FNG', 'Hasta agotar recursos'],
    urgency: 'continuous',
    urgencyLabel: 'Abierta hasta agotar recursos',
    keywords: 'prosperidad social inclusion financiera economia popular banco agrario fng',
    accent: 'black',
    basesUrl:
      'https://prosperidadsocial.gov.co/programas/economia-popular-para-el-cambio/inclusion-financiera-para-la-economia-popular/',
  },
  {
    id: 'fiveonelabs-ignite-2026',
    initials: '51',
    entity: 'Five One Labs',
    entitySub: 'Pre-incubación Ignite · Barranquilla',
    title: 'Ignite 2026 — pre-incubación presencial',
    summary:
      'Programa gratuito y presencial en Barranquilla para emprendedores con una idea de crecimiento por nuevo producto o mercado. La ficha oficial indica tres cohortes en 2026 y que el proceso de selección se mantiene activo de forma continua. El formulario de postulación está publicado en Typeform.',
    requirement:
      'Un emprendedor o emprendedora por negocio, con idea innovadora aplicable al negocio. Quienes participaron en Ignite, Incubación o FEM entre 2023 y 2025 no son elegibles.',
    amountLabel: 'Beneficio principal',
    amountValue: 'Pre-incubación gratuita',
    amountHint: 'Presencial en Barranquilla · selección continua 2026',
    funding: 'aceleradora',
    stage: 'temprana',
    sector: 'multi',
    region: 'caribe',
    tags: ['Pre-incubación', 'Barranquilla', 'Gratuito', 'Selección continua'],
    urgency: 'continuous',
    urgencyLabel: 'Selección continua en 2026',
    keywords: 'five one labs ignite barranquilla preincubacion 2026',
    accent: 'slate',
    basesUrl: 'https://fiveonelabs.org/ignite-2026',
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
