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

export const RADAR_REVIEWED_AT = '2026-12-23'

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
 * Fichas contrastadas el 2026-12-23 en listados públicos (sin login).
 * Solo convocatorias con cierre vigente o ventanilla activa y URL de ficha/TDR HTTP 200.
 * Portales sin respuesta o sin llamado abierto verificable no tienen ficha.
 */
export const CONVOCATORIAS: Convocatoria[] = [
  {
    id: 'fondo-emprender-168-2026',
    initials: 'FE',
    entity: 'Fondo Emprender (SENA)',
    entitySub: 'Convocatoria focalizada 168',
    title: 'Volver a Crecer — Convocatoria 168',
    summary:
      'Capital semilla del Fondo Emprender para fortalecimiento productivo (modalidad individual o asociativa) en Caldas, Chocó, Quindío, Risaralda, Valle del Cauca y Tolima, con afectación por el terremoto del 10 de agosto de 2026 o por incendios forestales. Bolsa publicada: $34.140.799.482. Cierre en ficha: 30 de diciembre de 2026, 6:00 p. m.',
    requirement:
      'Iniciativa, unidad productiva o plan de negocio formalmente constituido en los departamentos priorizados, con afectación acreditada.',
    amountLabel: 'Recursos de la convocatoria',
    amountValue: '$34.140.799.482 COP',
    amountHint: 'Cierre 30 dic 2026 · 6:00 p. m.',
    funding: 'semilla',
    stage: 'ambas',
    sector: 'multi',
    region: 'nacional',
    tags: ['Capital semilla', 'SENA', 'Eje cafetero', 'Cierra 30 dic 2026'],
    urgency: 'soon',
    urgencyLabel: 'Cierra en 7 días',
    keywords: 'fondo emprender 168 volver a crecer sena terremoto capital semilla',
    accent: 'yellow',
    closesAt: '2026-12-30',
    basesUrl:
      'https://www.fondoemprender.com/DocsConvocatoriasNacionales/2026/Octubre/CONVOCATORIA%20No.%20168%20VOLVER%20A%20CRECER_M.pdf',
    sourceUrl: 'https://www.fondoemprender.com/SitePages/FondoEmprenderConv1682026.aspx',
  },
  {
    id: 'fondo-mujer-a-pulso',
    initials: 'FM',
    entity: 'Fondo Mujer Libre y Productiva',
    entitySub: 'Convenio Bancóldex / Grupo Bicentenario',
    title: 'Línea de crédito A PULSO',
    summary:
      'Línea de redescuento para mujeres microempresarias de actividades no agrícolas, con compensación parcial de capital. Tope por operación: hasta 6 SMMLV. La ficha del Fondo Mujer la marca Activa con cierre el 31 de diciembre de 2026, 1:00 p. m. La Modificación 1 de Bancóldex fija vigencia del cupo el 30 de diciembre de 2026 o hasta agotar recursos.',
    requirement:
      'Mujer con micronegocio; SISBEN IV A, B o C o ingresos anuales inferiores a 50 SMMLV; destinar el crédito al micronegocio.',
    amountLabel: 'Tope por operación',
    amountValue: 'Hasta 6 SMMLV',
    amountHint: 'Cierre 31 dic 2026 · 1:00 p. m. · cupo $180.000 M',
    funding: 'cofinanciacion',
    stage: 'temprana',
    sector: 'multi',
    region: 'nacional',
    tags: ['Crédito blando', 'Mujeres', 'Microempresa', 'Cierra 31 dic 2026'],
    urgency: 'soon',
    urgencyLabel: 'Cierra en 8 días',
    keywords: 'fondo mujer a pulso bancoldex credito microempresarias',
    accent: 'black',
    closesAt: '2026-12-31',
    basesUrl: 'https://fondomujer.gov.co/portfolio/linea-de-credito-creo-un-credito-para-conocernos/',
    sourceUrl: 'https://www.bancoldex.com/credito-traves-de-aliados/linea-de-credito-pulso',
  },
  {
    id: 'finagro-lec-132-2026',
    initials: 'FG',
    entity: 'Finagro',
    entitySub: 'Circular Externa 132 de 2026',
    title: 'LEC Desarrollo Productivo — Fenómeno del Niño',
    summary:
      'La Circular Externa 132 de 2026 incluye el destino 32000 (adquisición de insumos) en la LEC Desarrollo Productivo – Fenómeno del Niño. Las operaciones se reciben hasta agotar el presupuesto o hasta el 31 de diciembre de 2026, lo que ocurra primero.',
    requirement:
      'Productor agropecuario elegible ante Finagro, vía intermediario financiero, con destino de crédito cubierto por la LEC.',
    amountLabel: 'Instrumento',
    amountValue: 'Crédito LEC subsidiado',
    amountHint: 'Hasta 31 dic 2026 o agotar cupo',
    funding: 'cofinanciacion',
    stage: 'ambas',
    sector: 'agro',
    region: 'nacional',
    tags: ['Agroindustria', 'LEC', 'Finagro', 'Cierra 31 dic 2026'],
    urgency: 'soon',
    urgencyLabel: 'Cierra en 8 días',
    keywords: 'finagro lec 132 fenomeno del nino insumos credito agro',
    accent: 'yellow',
    closesAt: '2026-12-31',
    basesUrl: 'https://www.finagro.com.co/sites/default/files/2026-11/Circular%20Externa%20No.132%20de%202026.pdf',
    sourceUrl:
      'https://www.finagro.com.co/transparencia-y-acceso-informacion-publica/normativa/circulares/circular-externa-132-de-2026',
  },
  {
    id: 'ccb-bucaramanga-gef-2026',
    initials: 'GE',
    entity: 'Cámara de Comercio de Bucaramanga',
    entitySub: 'Global Events & Fairs (GPS 2026)',
    title: 'GEF 2026 — cofinanciación de ferias y misiones',
    summary:
      'Cofinancia la participación de empresas exportadoras de Santander en ferias, misiones de compradores o agendas comerciales. Hasta $5.000.000 COP más IVA por empresa y 33 cupos, por orden de llegada, hasta el 31 de diciembre de 2026 o hasta agotar cupos.',
    requirement:
      'Empresa registrada en la Cámara de Comercio de Bucaramanga, matrícula renovada, mínimo 2 años de constitución y exportación en 2025.',
    amountLabel: 'Cofinanciación por empresa',
    amountValue: 'Hasta $5.000.000 COP + IVA',
    amountHint: '33 cupos · hasta 31 dic 2026 o agotar',
    funding: 'cofinanciacion',
    stage: 'mediana',
    sector: 'comercio',
    region: 'santanderes',
    tags: ['Exportación', 'Santander', 'Cofinanciación', 'Cierra 31 dic 2026'],
    urgency: 'soon',
    urgencyLabel: 'Cierra en 8 días',
    keywords: 'gef bucaramanga ferias exportacion cofinanciacion camaradirecta',
    accent: 'slate',
    closesAt: '2026-12-31',
    basesUrl: 'https://www.camaradirecta.com/storage/documentos/e5a2a46f886f336bdcf4b48bb1fd10c72b304969.pdf',
    sourceUrl: 'https://www.camaradirecta.com/convocatorias-basicas/convocatoria-gef-2026',
  },
  {
    id: 'innpulsa-iso-22000-2026',
    initials: 'iN',
    entity: 'iNNpulsa Colombia / MinCIT',
    entitySub: 'Ruta Milagro · calidad',
    title: 'Convocatoria nacional ISO 22000:2018',
    summary:
      'Asistencia técnica para adoptar ISO 22000 (gestión de la inocuidad alimentaria) en el marco de la Ruta Milagro. El listado iNNpulsa la marca abierta hasta el 22 de enero de 2027, 23:59.',
    requirement: 'MiPymes de la cadena agroalimentaria en Colombia que busquen el estándar ISO 22000:2018.',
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
    keywords: 'innpulsa iso 22000 alimentos calidad ruta milagro',
    accent: 'yellow',
    closesAt: '2027-01-22',
    basesUrl:
      'https://convocatorias.innpulsacolombia.com/convocatoria/convocatoria-nacional-iso-220002018-d56yhg',
  },
  {
    id: 'innpulsa-iso-estandares-2026',
    initials: 'iN',
    entity: 'iNNpulsa Colombia / MinCIT',
    entitySub: 'Ruta Milagro · calidad',
    title: 'Estándares ISO 9001, 14001, 45001, 17025 y 17034',
    summary:
      'Formación y asistencia técnica para adoptar ISO 9001, 14001, 45001 o requisitos de laboratorios y materiales de referencia (ISO/IEC 17025 e ISO 17034). Abierta en el listado iNNpulsa hasta el 22 de enero de 2027, 23:59.',
    requirement: 'MiPymes en Colombia que requieran uno de los estándares publicados en la ficha.',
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
    keywords: 'innpulsa iso 9001 14001 45001 17025 17034 calidad',
    accent: 'yellow',
    closesAt: '2027-01-22',
    basesUrl:
      'https://convocatorias.innpulsacolombia.com/convocatoria/convocatoria-nacional-estandares-de-calidad-isoiec-17025-iso-17034-iso-45001-iso-icx82q',
  },
  {
    id: 'innpulsa-ruta-milagro-meli',
    initials: 'iN',
    entity: 'iNNpulsa Colombia / MinCIT',
    entitySub: 'Alianza Mercado Libre',
    title: 'Ruta Milagro × Mercado Libre',
    summary:
      'Hasta 12.000 emprendimientos pueden fortalecer ventas en línea con Mercado Libre. La API iNNpulsa publica cierre el 31 de enero de 2027 a las 23:59.',
    requirement: 'Emprendimiento o MiPymes en Colombia que busque vender o ampliar ventas en Mercado Libre.',
    amountLabel: 'Beneficio principal',
    amountValue: 'Acompañamiento e-commerce',
    amountHint: 'Hasta 12.000 cupos · cierre 31 ene 2027',
    funding: 'aceleradora',
    stage: 'temprana',
    sector: 'comercio',
    region: 'nacional',
    tags: ['E-commerce', 'Mercado Libre', 'Ruta Milagro', 'Cierra 31 ene 2027'],
    urgency: 'open',
    urgencyLabel: 'Cierre: 31 de enero de 2027',
    keywords: 'innpulsa ruta milagro mercado libre ecommerce',
    accent: 'yellow',
    closesAt: '2027-01-31',
    basesUrl:
      'https://convocatorias.innpulsacolombia.com/convocatoria/ruta-milagro-fortalecimiento-del-comercio-electronico-con-mercado-libre-nacional-x09zrw',
  },
  {
    id: 'bancoldex-circular-018-2026',
    initials: 'BX',
    entity: 'Bancóldex',
    entitySub: 'Circular 018 · 29 sep 2026',
    title: 'Recuperación productiva post terremoto',
    summary:
      'Línea especial de crédito para MiPymes no agropecuarias afectadas por el terremoto del 10 de agosto de 2026 en 16 departamentos. Cupo aproximado $25.000 millones. Circular vigente hasta agotar los recursos del MinCIT.',
    requirement:
      'Micro, pequeña o mediana empresa con matrícula vigente, domicilio en departamento priorizado y certificación de afectación (RUD/UNGRD o autoridad territorial). Se excluyen agropecuario y rentistas de capital.',
    amountLabel: 'Cupo de la línea',
    amountValue: '$25.000.000.000 COP',
    amountHint: 'Hasta agotar recursos · Circular 018 vigente',
    funding: 'cofinanciacion',
    stage: 'ambas',
    sector: 'multi',
    region: 'nacional',
    tags: ['Crédito blando', 'Terremoto', 'MiPymes', 'Hasta agotar'],
    urgency: 'continuous',
    urgencyLabel: 'Abierta hasta agotar cupo',
    keywords: 'bancoldex circular 018 terremoto recuperacion productiva mipymes',
    accent: 'black',
    basesUrl:
      'https://www.bancoldex.com/credito-traves-de-aliados/linea-de-credito-apoyo-la-recuperacion-productiva-de-mipymes-ubicadas-en',
  },
  {
    id: 'bancoldex-turismo-milagro-i',
    initials: 'BX',
    entity: 'Bancóldex / FONTUR / MinCIT',
    entitySub: 'Circular 019 · 1 dic 2026',
    title: 'Turismo Milagro I',
    summary:
      'Crédito para MiPymes de turismo con RNT activo afectadas por el terremoto del 10 de agosto de 2026. Cupo aproximado $60.000 millones. Vigencia hasta agotar recursos o el 13 de noviembre de 2027, lo que primero ocurra.',
    requirement:
      'MiPymes con Registro Nacional de Turismo vigente y domicilio en uno de los 16 departamentos priorizados, con certificación de afectación según la circular.',
    amountLabel: 'Cupo de la línea',
    amountValue: '$60.000.000.000 COP',
    amountHint: 'Hasta agotar o 13 nov 2027',
    funding: 'cofinanciacion',
    stage: 'ambas',
    sector: 'comercio',
    region: 'nacional',
    tags: ['Turismo', 'Crédito blando', 'FONTUR', 'Circular 019'],
    urgency: 'continuous',
    urgencyLabel: 'Hasta agotar o 13 nov 2027',
    keywords: 'bancoldex turismo milagro circular 019 fontur terremoto',
    accent: 'black',
    closesAt: '2027-11-13',
    basesUrl: 'https://www.bancoldex.com/credito-traves-de-aliados/linea-de-credito-turismo-milagro-i',
  },
  {
    id: 'bancoldex-turismo-milagro-ii',
    initials: 'BX',
    entity: 'Bancóldex / FONTUR / MinCIT',
    entitySub: 'Circular 020 · 1 dic 2026',
    title: 'Turismo Milagro II',
    summary:
      'Segunda línea de crédito para prestadores de servicios turísticos con RNT activo en departamentos afectados por el terremoto. Cupo aproximado $40.000 millones. Vigencia hasta agotar recursos o el 13 de noviembre de 2027.',
    requirement:
      'MiPymes prestadoras de servicios turísticos con RNT activo y domicilio en los departamentos priorizados por la circular.',
    amountLabel: 'Cupo de la línea',
    amountValue: '$40.000.000.000 COP',
    amountHint: 'Hasta agotar o 13 nov 2027',
    funding: 'cofinanciacion',
    stage: 'ambas',
    sector: 'comercio',
    region: 'nacional',
    tags: ['Turismo', 'Crédito blando', 'FONTUR', 'Circular 020'],
    urgency: 'continuous',
    urgencyLabel: 'Hasta agotar o 13 nov 2027',
    keywords: 'bancoldex turismo milagro ii circular 020 fontur',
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
    title: 'ZASCA Tecnologías Jóvenes — Valledupar',
    summary:
      'Acompañamiento, formación y acceso a tecnologías para jóvenes en Valledupar. El listado iNNpulsa la marca abierta sin fecha de cierre, con 65 cupos disponibles.',
    requirement: 'Jóvenes con unidad productiva o iniciativa en Valledupar, según la ficha ZASCA.',
    amountLabel: 'Cupos publicados',
    amountValue: '65 cupos',
    amountHint: 'Hasta agotar cupos',
    funding: 'aceleradora',
    stage: 'temprana',
    sector: 'tech',
    region: 'caribe',
    tags: ['ZASCA', 'Jóvenes', 'Valledupar', 'Hasta agotar'],
    urgency: 'continuous',
    urgencyLabel: 'Abierta hasta agotar cupos',
    keywords: 'innpulsa zasca jovenes valledupar tecnologias',
    accent: 'slate',
    basesUrl:
      'https://convocatorias.innpulsacolombia.com/convocatoria/zasca-tecnologias-jovenes-valledupar-2026-inscribete-65-cupos-disponibles-twadw',
  },
  {
    id: 'innpulsa-zasca-jovenes-sincelejo',
    initials: 'iN',
    entity: 'iNNpulsa Colombia / MinCIT',
    entitySub: 'ZASCA Tecnologías Jóvenes',
    title: 'ZASCA Tecnologías Jóvenes — Sincelejo',
    summary:
      'Acompañamiento, formación y acceso a tecnologías para jóvenes en Sincelejo. Abierta en iNNpulsa sin fecha de cierre, con 65 cupos disponibles.',
    requirement: 'Jóvenes con unidad productiva o iniciativa en Sincelejo, según la ficha ZASCA.',
    amountLabel: 'Cupos publicados',
    amountValue: '65 cupos',
    amountHint: 'Hasta agotar cupos',
    funding: 'aceleradora',
    stage: 'temprana',
    sector: 'tech',
    region: 'caribe',
    tags: ['ZASCA', 'Jóvenes', 'Sincelejo', 'Hasta agotar'],
    urgency: 'continuous',
    urgencyLabel: 'Abierta hasta agotar cupos',
    keywords: 'innpulsa zasca jovenes sincelejo tecnologias',
    accent: 'slate',
    basesUrl:
      'https://convocatorias.innpulsacolombia.com/convocatoria/zasca-tecnologias-jovenes-sincelejo-2026-inscribete-65-cupos-disponibles-nenc7g',
  },
  {
    id: 'innpulsa-zasca-jovenes-floridablanca',
    initials: 'iN',
    entity: 'iNNpulsa Colombia / MinCIT',
    entitySub: 'ZASCA Tecnologías Jóvenes',
    title: 'ZASCA Tecnologías Jóvenes — Floridablanca',
    summary:
      'Acompañamiento, formación y acceso a tecnologías para jóvenes en Floridablanca. Abierta en iNNpulsa sin fecha de cierre, con 100 cupos disponibles.',
    requirement: 'Jóvenes con unidad productiva o iniciativa en Floridablanca, según la ficha ZASCA.',
    amountLabel: 'Cupos publicados',
    amountValue: '100 cupos',
    amountHint: 'Hasta agotar cupos',
    funding: 'aceleradora',
    stage: 'temprana',
    sector: 'tech',
    region: 'santanderes',
    tags: ['ZASCA', 'Jóvenes', 'Floridablanca', 'Hasta agotar'],
    urgency: 'continuous',
    urgencyLabel: 'Abierta hasta agotar cupos',
    keywords: 'innpulsa zasca jovenes floridablanca tecnologias',
    accent: 'slate',
    basesUrl:
      'https://convocatorias.innpulsacolombia.com/convocatoria/zasca-tecnologias-jovenes-floridablanca-2026-inscribete-100-cupos-disponibles-umdquq',
  },
  {
    id: 'innpulsa-zasca-cpts-bucaramanga',
    initials: 'iN',
    entity: 'iNNpulsa Colombia / MinCIT',
    entitySub: 'ZASCA Tecnologías CPTS',
    title: 'ZASCA Tecnologías — Bucaramanga CPTS',
    summary:
      'Asistencia técnica, formación y uso de tecnologías para unidades productivas y MiPymes en Bucaramanga (CPTS). Abierta sin fecha de cierre, con 500 cupos publicados.',
    requirement: 'Unidad productiva o MiPymes con operación en Bucaramanga, según la ficha ZASCA CPTS.',
    amountLabel: 'Cupos publicados',
    amountValue: '500 cupos',
    amountHint: 'Hasta agotar cupos',
    funding: 'aceleradora',
    stage: 'ambas',
    sector: 'tech',
    region: 'santanderes',
    tags: ['ZASCA', 'CPTS', 'Bucaramanga', 'Hasta agotar'],
    urgency: 'continuous',
    urgencyLabel: 'Abierta hasta agotar cupos',
    keywords: 'innpulsa zasca bucaramanga cpts tecnologias',
    accent: 'slate',
    basesUrl:
      'https://convocatorias.innpulsacolombia.com/convocatoria/zasca-tecnologias-bucaramanga-2026-inscribete-500-cupos-disponibles-cpts-92coq',
  },
  {
    id: 'innpulsa-zasca-cucuta',
    initials: 'iN',
    entity: 'iNNpulsa Colombia / MinCIT',
    entitySub: 'ZASCA Tecnologías',
    title: 'ZASCA Tecnologías — Cúcuta',
    summary:
      'Asistencia técnica, formación y uso de tecnologías para unidades productivas y MiPymes en Cúcuta. Abierta sin fecha de cierre, con 60 cupos publicados.',
    requirement: 'Unidad productiva o MiPymes con operación en Cúcuta, según la ficha ZASCA.',
    amountLabel: 'Cupos publicados',
    amountValue: '60 cupos',
    amountHint: 'Hasta agotar cupos',
    funding: 'aceleradora',
    stage: 'ambas',
    sector: 'tech',
    region: 'santanderes',
    tags: ['ZASCA', 'Cúcuta', 'Norte de Santander', 'Hasta agotar'],
    urgency: 'continuous',
    urgencyLabel: 'Abierta hasta agotar cupos',
    keywords: 'innpulsa zasca cucuta tecnologias norte de santander',
    accent: 'slate',
    basesUrl:
      'https://convocatorias.innpulsacolombia.com/convocatoria/zasca-tecnologias-cucuta-2026-inscribete-60-cupos-disponibles-byputq',
  },
  {
    id: 'innpulsa-zasca-arauca',
    initials: 'iN',
    entity: 'iNNpulsa Colombia / MinCIT',
    entitySub: 'ZASCA Tecnologías',
    title: 'ZASCA Tecnologías — Arauca',
    summary:
      'Asistencia técnica, formación y uso de tecnologías para unidades productivas y MiPymes en Arauca. Abierta sin fecha de cierre, con 150 cupos publicados.',
    requirement: 'Unidad productiva o MiPymes con operación en Arauca, según la ficha ZASCA.',
    amountLabel: 'Cupos publicados',
    amountValue: '150 cupos',
    amountHint: 'Hasta agotar cupos',
    funding: 'aceleradora',
    stage: 'ambas',
    sector: 'tech',
    region: 'orinoquia',
    tags: ['ZASCA', 'Arauca', 'Hasta agotar'],
    urgency: 'continuous',
    urgencyLabel: 'Abierta hasta agotar cupos',
    keywords: 'innpulsa zasca arauca tecnologias',
    accent: 'slate',
    basesUrl:
      'https://convocatorias.innpulsacolombia.com/convocatoria/zasca-tecnologias-arauca-2026-inscribete-150-cupos-disponibles-6iydow',
  },
  {
    id: 'prosperidad-inclusion-financiera-2026',
    initials: 'PS',
    entity: 'Prosperidad Social',
    entitySub: 'Banco Agrario y FNG',
    title: 'Inclusión Financiera para la Economía Popular',
    summary:
      'Créditos de hasta 80 SMMLV (cerca de $140 millones en 2026) para unidades productivas asociativas, con tasa preferencial, garantía FNG del 90% y compensación del 14% por buen pago. La ficha oficial mantiene el formulario hasta agotar recursos.',
    requirement:
      'UPA legalmente constituida de mínimo 3 personas; al menos 61% en Sisbén IV A–C, RUV o comunidad indígena certificada.',
    amountLabel: 'Tope del crédito',
    amountValue: 'Hasta 80 SMMLV',
    amountHint: 'Hasta agotar recursos · ~$140.000.000 en 2026',
    funding: 'cofinanciacion',
    stage: 'ambas',
    sector: 'multi',
    region: 'nacional',
    tags: ['Economía popular', 'Crédito blando', 'FNG', 'Hasta agotar'],
    urgency: 'continuous',
    urgencyLabel: 'Abierta hasta agotar recursos',
    keywords: 'prosperidad social inclusion financiera economia popular banco agrario',
    accent: 'black',
    basesUrl:
      'https://prosperidadsocial.gov.co/programas/economia-popular-para-el-cambio/inclusion-financiera-para-la-economia-popular/',
  },
  {
    id: 'fiveonelabs-ignite-2026',
    initials: '51',
    entity: 'Five One Labs',
    entitySub: 'Preincubación en Barranquilla',
    title: 'Ignite 2026',
    summary:
      'Programa presencial y gratuito de preincubación en Barranquilla. En 2026 hay tres cohortes y la ficha indica que la selección se mantiene continua. Formulario Typeform publicado en la ficha oficial.',
    requirement:
      'Emprendedor con una idea para nuevos productos o mercados; un cupo por negocio. No aplica quien ya participó en Ignite, Incubación o FEM 2023–2025.',
    amountLabel: 'Beneficio principal',
    amountValue: 'Preincubación presencial',
    amountHint: 'Sin costo · selección continua 2026',
    funding: 'aceleradora',
    stage: 'temprana',
    sector: 'tech',
    region: 'caribe',
    tags: ['Preincubación', 'Barranquilla', 'Gratuito', 'Selección continua'],
    urgency: 'continuous',
    urgencyLabel: 'Selección continua en 2026',
    keywords: 'five one labs ignite barranquilla preincubacion',
    accent: 'slate',
    basesUrl: 'https://fiveonelabs.org/ignite-2026',
    sourceUrl: 'https://fiveonelabsorg.typeform.com/Ignite2026',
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
