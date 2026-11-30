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

export const RADAR_REVIEWED_AT = '2026-11-30'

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
 * Fichas contrastadas el 2026-11-30 en listados públicos (sin login).
 * Solo convocatorias con cierre vigente o ventanilla activa y URL de ficha/TDR 200.
 * Portales sin respuesta o sin llamado abierto verificable no tienen ficha.
 */
export const CONVOCATORIAS: Convocatoria[] = [
  {
    id: 'innpulsa-iatf-16949',
    initials: 'iN',
    entity: 'iNNpulsa Colombia / MinCIT',
    entitySub: 'Asistencia técnica en calidad',
    title: 'Formación IATF 16949:2016 para mipymes automotrices',
    summary:
      'Asistencia técnica para implementar un sistema de gestión de calidad IATF 16949:2016 en la cadena automotriz y de motopartes: 50 horas (25 presenciales y 25 virtuales) en unos tres meses. El listado público iNNpulsa la marca abierta hasta el 30 de noviembre de 2026 a las 23:59.',
    requirement:
      'Mipymes (Decreto 957 de 2019) con al menos un año, registro mercantil vigente, mínimo cinco trabajadores con contrato laboral y actividad automotriz o de motopartes en Antioquia, Bogotá D.C., Caldas, Cundinamarca, Quindío, Risaralda o Valle del Cauca.',
    amountLabel: 'Beneficio principal',
    amountValue: '50 horas de asistencia técnica',
    amountHint: 'Cierre 30 nov 2026 · 23:59',
    funding: 'aceleradora',
    stage: 'ambas',
    sector: 'comercio',
    region: 'nacional',
    tags: ['Calidad', 'IATF', 'Automotriz', 'Cierra 30 nov 2026'],
    urgency: 'urgent',
    urgencyLabel: 'Cierra hoy · 23:59',
    keywords: 'innpulsa iatf 16949 calidad mipymes automotriz motopartes',
    accent: 'yellow',
    closesAt: '2026-11-30',
    basesUrl:
      'https://convocatorias.innpulsacolombia.com/convocatoria/formacion-y-asistencia-tecnica-en-calidad-para-mipymes-convocatoria-territorial--o2q9yw',
  },
  {
    id: 'innpulsa-cfp-honda',
    initials: 'iN',
    entity: 'iNNpulsa Colombia / MinCIT',
    entitySub: 'ZASCA Tecnologías',
    title: 'CFP Tecnologías Honda, norte del Tolima y Guaduas',
    summary:
      'Postulación presencial para vincular 200 unidades productivas o MiPymes de cualquier sector en Honda, municipios del norte del Tolima y Guaduas (Cundinamarca). Cierre publicado: 30 de noviembre de 2026, 23:59.',
    requirement: 'Unidad productiva o MiPymes ubicada en Honda, norte del Tolima o Guaduas.',
    amountLabel: 'Beneficio principal',
    amountValue: 'Fortalecimiento ZASCA Tecnologías',
    amountHint: '200 cupos · postulación presencial · cierre 30 nov 2026',
    funding: 'aceleradora',
    stage: 'ambas',
    sector: 'multi',
    region: 'nacional',
    tags: ['ZASCA', 'Tolima', 'Guaduas', 'Cierra 30 nov 2026'],
    urgency: 'urgent',
    urgencyLabel: 'Cierra hoy · 23:59',
    keywords: 'innpulsa zasca honda tolima guaduas tecnologias',
    accent: 'slate',
    closesAt: '2026-11-30',
    basesUrl:
      'https://convocatorias.innpulsacolombia.com/convocatoria/zasca-tecnologias-honda-norte-del-tolima-y-guaduas-postulacion-presencial-rg0fa',
  },
  {
    id: 'bancoldex-finbi-2026',
    initials: 'BX',
    entity: 'Bancóldex',
    entitySub: 'Banca de inversión para pymes',
    title: 'Finbi 2026',
    summary:
      'Asesoría de banca de inversión para pymes: diagnóstico y estructuración (Etapa I, Bancóldex cubre el 85 %) y acompañamiento para deuda (Etapa II). Abrió el 24 de abril de 2026 y cierra al agotar presupuesto. La ficha fija el 30 de noviembre de 2026 como fecha límite para ejecutar la Etapa I.',
    requirement:
      'Persona jurídica colombiana con al menos 3 años; ventas 2025 entre $2.500 y $78.451 millones; estados financieros 2023-2025; no haber usado Finbi en los últimos 3 años.',
    amountLabel: 'Cofinanciación Etapa I',
    amountValue: 'Bancóldex asume el 85%',
    amountHint: 'Hasta agotar presupuesto · Etapa I hasta 30 nov 2026',
    funding: 'cofinanciacion',
    stage: 'mediana',
    sector: 'multi',
    region: 'nacional',
    tags: ['Pymes', 'Banca de inversión', 'Hasta agotar cupo'],
    urgency: 'urgent',
    urgencyLabel: 'Etapa I: cierra hoy',
    keywords: 'bancoldex finbi 2026 banca inversion pymes',
    accent: 'black',
    closesAt: '2026-11-30',
    basesUrl:
      'https://www.bancoldex.com/soluciones-de-fortalecimiento-empresarial/finbi-banca-de-inversion-para-pymes-2026',
  },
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
    urgencyLabel: 'Quedan 2 días',
    keywords: 'innpulsa zasca norte de santander cucuta tecnologias cohorte 2',
    accent: 'slate',
    closesAt: '2026-12-02',
    basesUrl: 'https://convocatorias.innpulsacolombia.com/convocatoria/69f3d045a338026cc9d9e0f2',
  },
  {
    id: 'mundo-mujer-red-2027',
    initials: 'MM',
    entity: 'Fundación Mundo Mujer',
    entitySub: 'Publicada en Cámara de Comercio de Bucaramanga',
    title: 'Red de Emprendimiento para Mujeres 2027',
    summary:
      'Incubación o preaceleración para unas 150 mujeres emprendedoras: formación, asistencia técnica, mentorías y conexión con mercados. El Premio Leonor Melo de Velasco entrega incentivos en especie (hasta $25.000.000 el primer puesto; $78 millones en total). Cierre de inscripciones: 10 de diciembre de 2026.',
    requirement:
      'Mujer colombiana con negocio en funcionamiento o asociación liderada por mujeres (mínimo 60 % de integrantes mujeres y representante legal mujer); incubación con al menos 1 año o preaceleración con al menos 2 años; sectores priorizados de agroindustria, textil, marroquinería, calzado, artesanías (excepto bisutería), cosmética natural, software, industrias 4.0 o turismo.',
    amountLabel: 'Premio en especie (1.er puesto)',
    amountValue: 'Hasta $25.000.000 COP',
    amountHint: 'Incentivos totales $78 millones · cierre 10 dic 2026',
    funding: 'aceleradora',
    stage: 'ambas',
    sector: 'multi',
    region: 'nacional',
    tags: ['Mujeres', 'Incubación', 'Preaceleración', 'Cierra 10 dic 2026'],
    urgency: 'soon',
    urgencyLabel: 'Cierra en 10 días',
    keywords: 'mundo mujer red emprendimiento incubacion preaceleracion premio leonor melo',
    accent: 'yellow',
    closesAt: '2026-12-10',
    basesUrl: 'https://www.camaradirecta.com/convocatorias-basicas/red-de-emprendimiento-para-mujeres-2027',
  },
  {
    id: 'innpulsa-ruta-milagro-meli',
    initials: 'iN',
    entity: 'iNNpulsa Colombia / MinCIT',
    entitySub: 'Alianza Mercado Libre',
    title: 'Ruta Milagro — comercio electrónico con Mercado Libre',
    summary:
      'Hasta 12.000 emprendimientos y mipymes de todo el país pueden fortalecer ventas en línea: cero comisión por venta durante tres meses, tienda digital, formación, bonos de Mercado Ads y prueba de Envíos Full. El listado iNNpulsa la marca abierta del 20 de noviembre al 20 de diciembre de 2026 a las 23:59.',
    requirement:
      'Emprendimiento o mipyme en Colombia que produzca o comercialice productos y quiera vender o fortalecer ventas por comercio electrónico; aplica a vendedores nuevos y actuales de Mercado Libre.',
    amountLabel: 'Beneficio principal',
    amountValue: '3 meses sin comisión de venta',
    amountHint: 'Hasta 12.000 cupos · cierre 20 dic 2026 · 23:59',
    funding: 'aceleradora',
    stage: 'ambas',
    sector: 'comercio',
    region: 'nacional',
    tags: ['Comercio electrónico', 'Mercado Libre', 'Nacional', 'Cierra 20 dic 2026'],
    urgency: 'soon',
    urgencyLabel: 'Cierra en 20 días',
    keywords: 'innpulsa ruta milagro mercado libre comercio electronico mipymes',
    accent: 'yellow',
    closesAt: '2026-12-20',
    basesUrl:
      'https://convocatorias.innpulsacolombia.com/convocatoria/ruta-milagro-fortalecimiento-del-comercio-electronico-con-mercado-libre-nacional-x09zrw',
  },
  {
    id: 'fondo-emprender-168',
    initials: 'FE',
    entity: 'Fondo Emprender / SENA',
    entitySub: 'Convocatoria focalizada 168',
    title: 'Volver a Crecer — Convocatoria 168',
    summary:
      'Capital semilla condonable para fortalecer unidades productivas formales de Caldas, Chocó, Quindío, Risaralda, Valle del Cauca y Tolima afectadas por el terremoto del 10 de agosto de 2026 o por incendios forestales. Bolsa: $34.140.799.482. Cierre: 30 de diciembre de 2026, 6:00 p. m.',
    requirement:
      'Iniciativa formal con antigüedad no inferior a un año, matrícula vigente y afectación acreditada, en modalidad individual o asociativa, en los seis departamentos priorizados.',
    amountLabel: 'Tope modalidad individual',
    amountValue: 'Hasta 42 SMMLV',
    amountHint: 'Bolsa $34.140.799.482 · cierre 30 dic 2026 · 18:00',
    funding: 'semilla',
    stage: 'ambas',
    sector: 'multi',
    region: 'eje',
    tags: ['Capital semilla', 'SENA', 'Recuperación territorial', 'Cierra 30 dic 2026'],
    urgency: 'open',
    urgencyLabel: 'Cierra el 30 de diciembre',
    keywords: 'fondo emprender 168 volver a crecer sena terremoto semilla',
    accent: 'yellow',
    closesAt: '2026-12-30',
    basesUrl:
      'https://www.fondoemprender.com/DocsConvocatoriasNacionales/2026/Octubre/CONVOCATORIA%20No.%20168%20VOLVER%20A%20CRECER_M.pdf',
    sourceUrl: 'https://www.fondoemprender.com/SitePages/FondoEmprenderConv1682026.aspx',
  },
  {
    id: 'finagro-lec-nino-128',
    initials: 'FG',
    entity: 'Finagro',
    entitySub: 'Circular Externa 128 de 2026',
    title: 'LEC Desarrollo Productivo — Fenómeno del Niño',
    summary:
      'LEC para riego, drenaje, recurso hídrico e infraestructura asociada (Circular 128). La Circular 132 de 2026, publicada en Finagro (HTTP 200), incluye el destino “32000 - Adquisición de insumos” y atiende operaciones hasta el 31 de diciembre de 2026 o hasta agotar el presupuesto.',
    requirement:
      'Productor o empresa agropecuaria, acuícola o de pesca que acceda vía intermediario financiero, con destino elegible de las circulares 128 y 132.',
    amountLabel: 'Instrumento',
    amountValue: 'Crédito LEC con subsidio de tasa',
    amountHint: 'Hasta 31 dic 2026 o agotar recursos',
    funding: 'cofinanciacion',
    stage: 'ambas',
    sector: 'agro',
    region: 'nacional',
    tags: ['Agroindustria', 'LEC', 'Fenómeno del Niño', 'Crédito de fomento'],
    urgency: 'open',
    urgencyLabel: 'Cierra el 31 de diciembre',
    keywords: 'finagro lec fenomeno del nino circular 128 132 riego insumos',
    accent: 'yellow',
    closesAt: '2026-12-31',
    basesUrl: 'https://www.finagro.com.co/sites/default/files/2026-11/Circular%20Externa%20No.132%20de%202026.pdf',
  },
  {
    id: 'finagro-lec-casanare-135',
    initials: 'FG',
    entity: 'Finagro',
    entitySub: 'Circular Externa 135 de 2026',
    title: 'LEC Reactivación Agropecuaria — medianos de Casanare',
    summary:
      'Apertura de la LEC Reactivación Agropecuaria 2026 para medianos productores del Casanare. La Circular 135 (PDF HTTP 200) aplica a créditos autorizados en AGROS o por cargue masivo y redescontados desde el 30 de noviembre de 2026, hasta el 31 de diciembre de 2026 o hasta agotar recursos. También informa recursos adicionales para pequeños productores del departamento.',
    requirement:
      'Mediano productor agropecuario (y, con recursos adicionales, pequeño productor) con proyecto en Casanare, vía intermediario financiero; operaciones redescontadas en Finagro a partir del 30 de noviembre de 2026.',
    amountLabel: 'Instrumento',
    amountValue: 'Crédito LEC con subsidio de tasa',
    amountHint: 'Desde 30 nov 2026 · hasta 31 dic 2026 o agotar recursos',
    funding: 'cofinanciacion',
    stage: 'mediana',
    sector: 'agro',
    region: 'orinoquia',
    tags: ['Agroindustria', 'LEC', 'Casanare', 'Reactivación'],
    urgency: 'open',
    urgencyLabel: 'Cierra el 31 de diciembre',
    keywords: 'finagro lec reactivacion agropecuaria casanare circular 135 medianos',
    accent: 'yellow',
    closesAt: '2026-12-31',
    basesUrl: 'https://www.finagro.com.co/sites/default/files/2026-11/Circular%20Externa%20No.%20135%20de%202026.pdf',
    sourceUrl:
      'https://www.finagro.com.co/transparencia-y-acceso-informacion-publica/normativa/circulares/circular-externa-135-de-2026',
  },
  {
    id: 'fondo-mujer-a-pulso',
    initials: 'FM',
    entity: 'Fondo Mujer Libre y Productiva',
    entitySub: 'Convenio Bancóldex / Grupo Bicentenario',
    title: 'Línea de crédito A PULSO',
    summary:
      'Línea de redescuento vigente (Circular 003 de Bancóldex) para micronegocios no agropecuarios, con alivio a capital. Tope por operación: hasta 6 SMMLV. Cupo publicado: $180.000 millones. La Modificación 1 del 18 de noviembre de 2026 mantiene la vigencia hasta el 30 de diciembre de 2026 o hasta agotar recursos.',
    requirement:
      'Micronegocio no agropecuario en Colombia; para el alivio de Fondo Mujer: mujer microempresaria, SISBEN IV A, B o C o ingresos anuales inferiores a 50 SMMLV, y destinar el crédito al negocio.',
    amountLabel: 'Tope por operación',
    amountValue: 'Hasta 6 SMMLV',
    amountHint: 'Cupo $180.000 millones · hasta 30 dic 2026 o agotar recursos',
    funding: 'cofinanciacion',
    stage: 'temprana',
    sector: 'multi',
    region: 'nacional',
    tags: ['Crédito blando', 'Mujeres', 'Microempresa', 'Hasta 30 dic 2026'],
    urgency: 'open',
    urgencyLabel: 'Hasta el 30 de diciembre o agotar recursos',
    keywords: 'fondo mujer a pulso bancoldex credito microempresarias',
    accent: 'black',
    closesAt: '2026-12-30',
    basesUrl: 'https://www.bancoldex.com/credito-traves-de-aliados/linea-de-credito-pulso',
  },
  {
    id: 'ccbucaramanga-gef-2026',
    initials: 'CB',
    entity: 'Cámara de Comercio de Bucaramanga',
    entitySub: 'Global Plan Santander',
    title: 'GEF 2026 — Global Events & Fairs',
    summary:
      'Cofinanciación de ferias, agendas comerciales o misiones de compradores para exportadores de Santander. Hasta 33 cupos y hasta $5.000.000 COP más IVA. Los TDR PDF (HTTP 200) la mantienen abierta hasta el 31 de diciembre de 2026 o hasta agotar cupos.',
    requirement:
      'Empresa exportadora registrada en la Cámara de Comercio de Bucaramanga, matrícula renovada, antigüedad mínima de dos años y demás requisitos de los TDR.',
    amountLabel: 'Cofinanciación por empresa',
    amountValue: 'Hasta $5.000.000 COP + IVA',
    amountHint: '33 cupos · cierra 31 dic 2026 o agotar cupos',
    funding: 'cofinanciacion',
    stage: 'mediana',
    sector: 'comercio',
    region: 'santanderes',
    tags: ['Exportación', 'Santander', 'Cofinanciación', 'Cierra 31 dic 2026'],
    urgency: 'open',
    urgencyLabel: 'Cierra el 31 de diciembre',
    keywords: 'camara bucaramanga gef 2026 ferias exportacion santander',
    accent: 'slate',
    closesAt: '2026-12-31',
    basesUrl: 'https://www.camaradirecta.com/storage/documentos/6dd79b1da4030e02db3c1140f761d41b37f659c7.pdf',
    sourceUrl: 'https://www.camaradirecta.com/convocatorias-basicas/convocatoria-gef-2026',
  },
  {
    id: 'bancoldex-recuperacion-terremoto',
    initials: 'BX',
    entity: 'Bancóldex / MinCIT',
    entitySub: 'Circular 018 de 2026',
    title: 'Línea de crédito — recuperación productiva post terremoto',
    summary:
      'Crédito de redescuento para mipymes no agropecuarias afectadas por el terremoto del 10 de agosto de 2026, con domicilio en 16 departamentos. La ficha de Bancóldex (Circular 018, Modificaciones 1 y 2) publica un cupo de $25.000 millones. Tope: $100 millones (micro), $200 millones (pequeña) o $300 millones (mediana).',
    requirement:
      'Mipyme no agropecuaria con matrícula vigente y domicilio en Antioquia, Caldas, Cauca, Chocó, Quindío, Cundinamarca, Caquetá, Risaralda, Huila, Tolima, Santander, Norte de Santander, Bolívar, Nariño, Sucre o Valle del Cauca, más certificación RUD/UNGRD o de la autoridad de gestión del riesgo.',
    amountLabel: 'Tope por empresa',
    amountValue: 'Hasta $100 / $200 / $300 millones',
    amountHint: 'Cupo $25.000 millones · hasta agotar recursos',
    funding: 'cofinanciacion',
    stage: 'ambas',
    sector: 'multi',
    region: 'nacional',
    tags: ['Crédito blando', 'Terremoto', 'Mipymes', 'Hasta agotar cupo'],
    urgency: 'continuous',
    urgencyLabel: 'Línea activa hasta agotar cupo',
    keywords: 'bancoldex recuperacion productiva terremoto mipymes circular 018',
    accent: 'black',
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
      'Crédito asociativo de hasta 80 SMMLV (hasta $140 millones en 2026), garantía FNG del 90 % y compensación del 14 % del capital por buen pago. El formulario RIT permanece abierto hasta agotar los recursos de colocación.',
    requirement:
      'Unidad productiva asociativa con mínimo tres personas; al menos el 61 % en Sisbén IV A/B/C, RUV o comunidades indígenas, según la ficha del programa.',
    amountLabel: 'Tope del crédito',
    amountValue: 'Hasta 80 SMMLV',
    amountHint: 'Hasta agotar recursos · garantía FNG 90 %',
    funding: 'cofinanciacion',
    stage: 'ambas',
    sector: 'multi',
    region: 'nacional',
    tags: ['Economía popular', 'Crédito asociativo', 'Garantía FNG', 'Ventanilla activa'],
    urgency: 'continuous',
    urgencyLabel: 'Inscripción abierta hasta agotar recursos',
    keywords: 'prosperidad social inclusion financiera economia popular banco agrario',
    accent: 'slate',
    basesUrl:
      'https://prosperidadsocial.gov.co/programas/economia-popular-para-el-cambio/inclusion-financiera-para-la-economia-popular/',
  },
  {
    id: 'innpulsa-logyca-gs1',
    initials: 'iN',
    entity: 'iNNpulsa Colombia / MinCIT',
    entitySub: 'Alianza LOGYCA / GS1',
    title: 'Servicios complementarios logísticos, de colaboración y códigos de barras',
    summary:
      'Alianza MinCIT, iNNpulsa y LOGYCA/ASOCIACIÓN: siete servicios gratuitos bajo el estándar GS1 para identificación, colaboración y logística. Abierta hasta el 31 de octubre de 2027.',
    requirement: 'MiPymes o unidades productivas en Colombia que no sean miembros activos de LOGYCA/ASOCIACIÓN.',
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
]

export function matchesRegion(item: Convocatoria, region: string) {
  if (region === 'all') return true
  if (item.region === 'nacional') return true
  return item.region === region
}

export function isOpenToday(item: Convocatoria) {
  return item.urgency !== 'upcoming' && item.urgency !== 'closed'
}
