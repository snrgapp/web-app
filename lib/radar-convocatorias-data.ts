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

export const RADAR_REVIEWED_AT = '2026-12-31'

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
 * Fichas contrastadas el 2026-12-31 en listados públicos (sin login).
 * Solo convocatorias con cierre vigente o ventanilla activa y URL de ficha/TDR HTTP 200.
 * Portales sin respuesta o sin llamado abierto verificable no tienen ficha.
 */
export const CONVOCATORIAS: Convocatoria[] = [
  {
    id: 'fondo-mujer-a-pulso',
    initials: 'FM',
    entity: 'Fondo Mujer Libre y Productiva',
    entitySub: 'Convenio Bancóldex / Grupo Bicentenario',
    title: 'Línea de crédito A PULSO',
    summary:
      'Línea de redescuento para mujeres microempresarias de actividades no agrícolas, con compensación parcial de capital. Tope por operación: hasta 6 SMMLV. La ficha del Fondo Mujer la marca Activa con cierre el 31 de diciembre de 2026, 1:00 p. m. La circular de Bancóldex (003) sigue vigente, con cupo publicado de $180.000 millones.',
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
    urgency: 'urgent',
    urgencyLabel: 'Cierra hoy',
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
    urgency: 'urgent',
    urgencyLabel: 'Cierra hoy',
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
    urgency: 'urgent',
    urgencyLabel: 'Cierra hoy',
    keywords: 'gef bucaramanga ferias exportacion cofinanciacion camaradirecta',
    accent: 'slate',
    closesAt: '2026-12-31',
    basesUrl: 'https://www.camaradirecta.com/storage/documentos/e5a2a46f886f336bdcf4b48bb1fd10c72b304969.pdf',
    sourceUrl: 'https://www.camaradirecta.com/convocatorias-basicas/convocatoria-gef-2026',
  },
  {
    id: 'bancoldex-mi-empresa-avanza',
    initials: 'BX',
    entity: 'Bancóldex / Cámara de Comercio de Cartagena',
    entitySub: 'Circular 005 · 20 mar 2026',
    title: 'Mi Empresa Avanza',
    summary:
      'Línea especial para micros y pequeñas empresas con matrícula 2026 vigente en la Cámara de Comercio de Cartagena y domicilio en su jurisdicción. Cupo publicado: $2.000 millones. Tope por empresa: $50.000.000 COP. Circular vigente hasta el 15 de enero de 2027 o hasta agotar recursos.',
    requirement:
      'Micro o pequeña empresa de cualquier sector con renovación de matrícula mercantil 2026 en la Cámara de Cartagena y ubicación en municipios de su jurisdicción.',
    amountLabel: 'Cupo de la línea',
    amountValue: '$2.000.000.000 COP',
    amountHint: 'Hasta $50 millones por empresa · cierre 15 ene 2027 o agotar',
    funding: 'cofinanciacion',
    stage: 'ambas',
    sector: 'multi',
    region: 'caribe',
    tags: ['Crédito blando', 'Cartagena', 'MiPymes', 'Cierra 15 ene 2027'],
    urgency: 'soon',
    urgencyLabel: 'Cierra en 15 días',
    keywords: 'bancoldex mi empresa avanza cartagena camara credito mipymes',
    accent: 'black',
    closesAt: '2027-01-15',
    basesUrl:
      'https://www.bancoldex.com/credito-traves-de-aliados/lineas-de-credito/linea-de-credito-mi-empresa-avanza',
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
    id: 'bancoldex-taxis-electricos-2026',
    initials: 'BX',
    entity: 'Bancóldex / MinTransporte / FOPAT',
    entitySub: 'Circular 004 · 26 feb 2026',
    title: 'Transporte sostenible: taxis eléctricos 2026',
    summary:
      'Crédito para micros y pequeñas empresas propietarias de hasta tres taxis, con incentivo FOPAT aprobado, para comprar o arrendar taxis eléctricos e infraestructura de recarga. Cupo publicado: $14.800 millones. Tope por empresa: $276.000.000 COP. Circular vigente. La modificación 1 fija vigencia hasta el 30 de enero de 2027 o hasta agotar recursos del FOPAT.',
    requirement:
      'Persona natural o jurídica micro o pequeña, dueña de máximo tres taxis, con documento FOPAT que apruebe el incentivo de modernización.',
    amountLabel: 'Cupo de la línea',
    amountValue: '$14.800.000.000 COP',
    amountHint: 'Hasta $276 millones por empresa · cierre 30 ene 2027 o agotar',
    funding: 'cofinanciacion',
    stage: 'ambas',
    sector: 'sostenibilidad',
    region: 'nacional',
    tags: ['Crédito blando', 'Taxis eléctricos', 'FOPAT', 'Cierra 30 ene 2027'],
    urgency: 'open',
    urgencyLabel: 'Hasta agotar o 30 de enero de 2027',
    keywords: 'bancoldex taxis electricos fopat transporte sostenible credito',
    accent: 'black',
    closesAt: '2027-01-30',
    basesUrl:
      'https://www.bancoldex.com/credito-traves-de-aliados/lineas-de-credito/linea-de-credito-transporte-sostenible-taxis-electricos',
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
    id: 'fondo-emprender-168-2026',
    initials: 'FE',
    entity: 'Fondo Emprender (SENA)',
    entitySub: 'Convocatoria focalizada 168 · Adenda 01',
    title: 'Volver a Crecer — Convocatoria 168',
    summary:
      'Capital semilla del Fondo Emprender para fortalecimiento productivo (modalidad individual o asociativa) en Caldas, Chocó, Quindío, Risaralda, Valle del Cauca y Tolima, con afectación por el terremoto del 10 de agosto de 2026 o por incendios forestales. La Adenda 01 sube la bolsa a $36.031.313.698 y prorroga el cierre al 15 de febrero de 2027, 6:00 p. m.',
    requirement:
      'Iniciativa, unidad productiva o plan de negocio formalmente constituido en los departamentos priorizados, con afectación acreditada (Cámara de Comercio por el sismo; alcaldía municipal en Tolima por incendios).',
    amountLabel: 'Recursos de la convocatoria',
    amountValue: '$36.031.313.698 COP',
    amountHint: 'Adenda 01 · cierre 15 feb 2027 · 6:00 p. m.',
    funding: 'semilla',
    stage: 'ambas',
    sector: 'multi',
    region: 'nacional',
    tags: ['Capital semilla', 'SENA', 'Adenda 01', 'Cierra 15 feb 2027'],
    urgency: 'open',
    urgencyLabel: 'Cierre: 15 de febrero de 2027',
    keywords: 'fondo emprender 168 volver a crecer sena terremoto capital semilla adenda',
    accent: 'yellow',
    closesAt: '2027-02-15',
    basesUrl:
      'https://www.fondoemprender.com/DocsConvocatoriasNacionales/2026/Diciembre/Adenda%20No%2001%20-%20Convocatoria%20No%20168%20-%20Volver%20a%20Crecer%201.pdf',
    sourceUrl: 'https://www.fondoemprender.com/SitePages/FondoEmprenderConv1682026.aspx',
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
    id: 'bancoldex-sismo-tramo-ii',
    initials: 'BX',
    entity: 'Bancóldex / MinCIT',
    entitySub: 'Circular vigente · 23 dic 2026',
    title: 'Recuperación productiva — sismo tramo II',
    summary:
      'Segundo tramo de la línea especial para MiPymes no agropecuarias afectadas por el terremoto del 10 de agosto de 2026 en 16 departamentos. Cupo publicado: $55.000 millones. Circular vigente. Tope por empresa: $100 millones (micro), $200 millones (pequeña) o $300 millones (mediana); en microfinanzas hasta $35 millones.',
    requirement:
      'MiPymes con matrícula vigente, domicilio en departamento priorizado y certificación de afectación (RUD/UNGRD o autoridad territorial). Se excluyen agropecuario y rentistas de capital.',
    amountLabel: 'Cupo de la línea',
    amountValue: '$55.000.000.000 COP',
    amountHint: 'Hasta agotar recursos · circular vigente 23 dic 2026',
    funding: 'cofinanciacion',
    stage: 'ambas',
    sector: 'multi',
    region: 'nacional',
    tags: ['Crédito blando', 'Terremoto', 'Tramo II', 'Hasta agotar'],
    urgency: 'continuous',
    urgencyLabel: 'Abierta hasta agotar cupo',
    keywords: 'bancoldex sismo tramo ii recuperacion productiva terremoto mipymes',
    accent: 'black',
    basesUrl:
      'https://www.bancoldex.com/credito-traves-de-aliados/linea-de-credito-apoyo-la-recuperacion-productiva-sismo-tramo-ii',
  },
  {
    id: 'bancoldex-asciende-2026',
    initials: 'BX',
    entity: 'Bancóldex / Unidad para las Víctimas',
    entitySub: 'Circular 021 · 22 dic 2026',
    title: 'ASCIENDE — empresas de víctimas del conflicto',
    summary:
      'Línea de crédito para micros, pequeñas y medianas empresas de víctimas del conflicto armado interno (Ley 1448 y normas concordantes), excepto el sector agropecuario. Cupo publicado: $590 millones. Tope por empresa: $50.000.000 COP. Circular 021 vigente.',
    requirement:
      'Persona natural o jurídica MiPymes (no agropecuaria) reconocida como víctima ante la UARIV / Registro Único de Víctimas; en personas jurídicas, participación de víctimas igual o superior al 50% del capital social.',
    amountLabel: 'Cupo de la línea',
    amountValue: '$590.000.000 COP',
    amountHint: 'Hasta $50 millones por empresa · Circular 021 vigente',
    funding: 'cofinanciacion',
    stage: 'ambas',
    sector: 'multi',
    region: 'nacional',
    tags: ['Crédito blando', 'Víctimas', 'Circular 021', 'Hasta agotar'],
    urgency: 'continuous',
    urgencyLabel: 'Abierta hasta agotar cupo',
    keywords: 'bancoldex asciende victimas conflicto circular 021 credito mipymes',
    accent: 'black',
    basesUrl:
      'https://www.bancoldex.com/credito-traves-de-aliados/linea-de-credito-asciende-empresas-de-victimas-del-conflicto-armado',
  },
  {
    id: 'bancoldex-impulso-productividad',
    initials: 'BX',
    entity: 'Bancóldex',
    entitySub: 'Circular 015 · 3 ago 2026',
    title: 'Impulso a la productividad',
    summary:
      'Crédito de redescuento para MiPymes de todos los sectores que inviertan en mejorar su productividad. Cupo publicado: $70.000 millones. Tope por empresa: $3.000 millones. Circular 015 vigente hasta agotar recursos. Hasta el 30% del crédito puede cubir liquidez asociada a la inversión.',
    requirement:
      'Micro, pequeña o mediana empresa de cualquier sector. En redescuento debe presentar el Anexo 1 (diagnóstico de productividad) con la solicitud.',
    amountLabel: 'Cupo de la línea',
    amountValue: '$70.000.000.000 COP',
    amountHint: 'Hasta $3.000 millones por empresa · Circular 015 vigente',
    funding: 'cofinanciacion',
    stage: 'ambas',
    sector: 'multi',
    region: 'nacional',
    tags: ['Crédito blando', 'Productividad', 'MiPymes', 'Hasta agotar'],
    urgency: 'continuous',
    urgencyLabel: 'Abierta hasta agotar cupo',
    keywords: 'bancoldex impulso productividad circular 015 credito mipymes',
    accent: 'black',
    basesUrl:
      'https://www.bancoldex.com/credito-traves-de-aliados/linea-de-credito-impulso-la-productividad',
  },
  {
    id: 'bancoldex-santa-marta-camara',
    initials: 'BX',
    entity: 'Bancóldex / Cámara de Comercio de Santa Marta',
    entitySub: 'Circular 016 · 13 ago 2026',
    title: 'Línea Cámara de Comercio de Santa Marta',
    summary:
      'Línea especial para micros y pequeñas empresas con matrícula vigente en la Cámara de Comercio de Santa Marta para el Magdalena, en municipios de su jurisdicción. Cupo publicado: $1.000 millones. Tope: $50 millones (micro) o $100 millones (pequeña). Circular 016 vigente. Se excluyen rentistas de capital.',
    requirement:
      'Micro o pequeña empresa con matrícula mercantil vigente en la Cámara de Santa Marta y ubicación en municipios de su jurisdicción.',
    amountLabel: 'Cupo de la línea',
    amountValue: '$1.000.000.000 COP',
    amountHint: 'Hasta $50 M micro / $100 M pequeña · Circular 016 vigente',
    funding: 'cofinanciacion',
    stage: 'ambas',
    sector: 'multi',
    region: 'caribe',
    tags: ['Crédito blando', 'Santa Marta', 'Magdalena', 'Hasta agotar'],
    urgency: 'continuous',
    urgencyLabel: 'Abierta hasta agotar cupo',
    keywords: 'bancoldex santa marta camara magdalena credito micro pequena empresa',
    accent: 'black',
    basesUrl:
      'https://www.bancoldex.com/credito-traves-de-aliados/linea-de-credito-camara-de-comercio-de-santa-marta',
  },
  {
    id: 'bancoldex-manizales-empresarial-2026',
    initials: 'BX',
    entity: 'Bancóldex / Alcaldía de Manizales',
    entitySub: 'Circular 017 · 13 ago 2026',
    title: 'Manizales empresarial 2026',
    summary:
      'Línea especial para micros y pequeñas empresas con domicilio principal en Manizales y registro de Cámara de Comercio vigente. Cupo publicado: $5.000 millones. Tope: $100 millones (micro), $150 millones (pequeña) o $50 millones en microfinanzas. Circular 017 vigente.',
    requirement:
      'Micro o pequeña empresa con domicilio principal en Manizales y certificado de Cámara de Comercio vigente. El intermediario financiero presenta el certificado ante Bancóldex.',
    amountLabel: 'Cupo de la línea',
    amountValue: '$5.000.000.000 COP',
    amountHint: 'Hasta $150 millones por empresa · Circular 017 vigente',
    funding: 'cofinanciacion',
    stage: 'ambas',
    sector: 'multi',
    region: 'eje',
    tags: ['Crédito blando', 'Manizales', 'Eje cafetero', 'Hasta agotar'],
    urgency: 'continuous',
    urgencyLabel: 'Abierta hasta agotar cupo',
    keywords: 'bancoldex manizales empresarial 2026 alcaldia credito mipymes',
    accent: 'black',
    basesUrl:
      'https://www.bancoldex.com/credito-traves-de-aliados/linea-de-credito-manizales-empresarial-2026',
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
