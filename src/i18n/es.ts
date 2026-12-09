import type { LocaleContent } from './types';
import { faqItemsEs } from '../data/faq.es';

export const es: LocaleContent = {
  locale: 'es',
  htmlLang: 'es',
  ogLocale: 'es_ES',
  pathPrefix: '/es',
  flag: 'es',
  languageName: 'Español',
  meta: {
    title: 'Ynaia Yleran Lelis | Operaciones y Entregas de Tecnología',
    description:
      'Ynaia Yleran Lelis (Lelis) lidera operaciones y entregas de tecnología: sistemas críticos en aviación, productos digitales desde cero e IA aplicada.',
    jobTitle: 'Líder de Operaciones y Entregas de Tecnología',
    ogImageAlt: 'Ynaia Yleran Lelis, Líder de Operaciones y Entregas de Tecnología',
    personDescription:
      'Ynaia Yleran Lelis es un profesional con más de 15 años en tecnología, líder de operaciones y entregas de tecnología que actúa en el ciclo completo: operación de sistemas críticos y gestión de contratos en el sector aéreo, entrega de punta a punta de productos digitales desde cero (como una plataforma de deportes y un proyecto de energía solar) y consultoría paralela con IA aplicada a la atención al cliente y a la rutina de las empresas, con la decisión final siempre en manos humanas.',
  },
  ui: {
    mainNav: 'Navegación principal',
    navPillars: 'Pilares',
    navArticles: 'Artículos y Casos',
    navFaq: 'FAQ',
    themeToggle: 'Cambiar tema claro/oscuro',
    languageSwitcher: 'Idioma',
    allTag: '#todos',
  },
  hero: {
    name: 'Ynaia Yleran Lelis',
    paragraphs: [
      'Desde hace más de 15 años garantizo que la tecnología trabaje a favor del negocio, desde la creación de nuevos productos hasta la operación de sistemas que no pueden parar.',
      'Construyo el puente entre lo que la empresa necesita y lo que el equipo de tecnología entrega. Mi trabajo es garantizar que los sistemas esenciales sigan en el aire sin sustos, que los proyectos nuevos salgan del papel en el plazo acordado y que la Inteligencia Artificial entre en la rutina para quitarle trabajo repetitivo al equipo. Quien resuelve en el día a día es el equipo; mi papel es dar dirección, proceso, claridad en los números y mantener clientes y operaciones funcionando con previsibilidad.',
    ],
  },
  cards: [
    { label: 'Experiencia', text: 'Más de 15 años en tecnología, operaciones y entregas' },
    { label: 'Operación actual', text: 'Sistemas críticos en el sector aéreo: SLA, costo y equipo de soporte' },
    { label: 'Proyectos desde cero', text: 'Apps y sistemas de punta a punta (deportes y energía solar)' },
    { label: 'Consultoría e IA', text: 'IA aplicada a la atención al cliente y a la rutina de negocio de las empresas' },
  ],
  articles: {
    kicker: 'Artículos y Detrás de Escena',
    title: 'Detrás de Escena de la Operación y las Entregas',
    subtitle: 'Lo que pasa en la práctica llevando una operación crítica, productos desde cero e IA aplicada a negocios.',
    items: [
      {
        date: 'Próximamente',
        category: 'Gestión de Incidentes',
        title: 'Un informe regulatorio salió en cero durante un mes: ¿por qué el sistema no avisó?',
        summary:
          'Un informe regulatorio de carga por vuelo salió en cero para todos los aeropuertos durante un mes, sin un solo error en el log. Por qué cuatro reclamos no se convirtieron en un incidente, qué escondía la configuración de producción y qué quedó como estándar en el equipo.',
        tags: ['#operaciones', '#gobernanza', '#sector-aereo'],
      },
      {
        date: 'Próximamente',
        category: 'Gobernanza y Alcance',
        title: '¿Bug o mejora? La pelea clásica de quien lleva un contrato de soporte de sistemas',
        summary:
          'Cuando un comportamiento existe hace años en producción y se convierte en incidente urgente un viernes. Cómo usar criterio técnico para transformar retrabajo en propuesta de mejora sin quemar la relación con el cliente.',
        tags: ['#gobernanza', '#alcance', '#operaciones'],
      },
      {
        date: 'Próximamente',
        category: 'Productos desde Cero',
        title: 'Del papel a producción: qué cambia entre sostener un sistema legado y entregar una app desde cero',
        summary:
          'Lecciones prácticas entregando una plataforma de deportes y un proyecto de energía solar de punta a punta, controlando alcance, plazo y expectativa de negocio desde el día uno.',
        tags: ['#productos-digitales', '#entregas', '#operaciones'],
      },
      {
        date: 'Próximamente',
        category: 'IA y Legado',
        title: 'Cómo sacamos cientos de reglas de negocio de un código legado sin documentación',
        summary:
          'Un sistema antiguo casi nunca tiene manual actualizado. Lo que hicimos usando IA para mapear el comportamiento real directo del código y dejar de depender de la memoria de una o dos personas del equipo.',
        tags: ['#ia-aplicada', '#sistemas-legados'],
      },
      {
        date: 'Próximamente',
        category: 'Negocios e IA',
        title: 'IA en la atención al cliente y en la rutina: lo que funciona fuera del laboratorio',
        summary:
          'En la operación crítica de aviación y en la consultoría paralela con empresas, una alucinación cuesta caro. Cómo diseñar flujos prácticos manteniendo la decisión final siempre en manos humanas.',
        tags: ['#ia-aplicada', '#consultoria', '#sector-aereo'],
      },
    ],
  },
  pillars: {
    kicker: 'Ciclo completo',
    title: 'Los 3 pilares de la entrega',
    items: [
      {
        number: '01',
        title: 'Operación crítica y gestión de contratos',
        subtitle: 'SLA, plazo, costo y alcance bajo control',
        description:
          'En la operación principal del sector aéreo, respondo por que los sistemas críticos sigan en pie y por que el contrato dé resultado todos los meses. Me ocupo del SLA, el plazo, el costo, la capacidad contratada, el informe mensual de resultados y la alineación con el liderazgo del cliente. Conozco código, logs y base de datos lo suficiente para priorizar, medir riesgo y separar bug de mejora sin depender de traducción. Quien investiga y resuelve es el equipo: yo estructuro el análisis de causa raíz, destrabo bloqueos y garantizo que el aprendizaje se convierta en proceso.',
        items: [
          'Gestión de SLA, plazo, costo, capacidad contratada y dimensionamiento del equipo de soporte',
          'Informe mensual de resultados y conversación directa con el liderazgo del cliente',
          'Criterio técnico para prioridad, riesgo, análisis de causa raíz como proceso y defensa del alcance',
        ],
      },
      {
        number: '02',
        title: 'Entrega de productos digitales desde cero',
        subtitle: 'Del relevamiento de negocio hasta producción',
        description:
          'Con más de 15 años en el área, mi experiencia no se limita a mantener sistemas legados funcionando. Ya lideré y entregué aplicaciones y sistemas completos desde cero, conectando reglas de negocio, arquitectura, equipo de desarrollo y fecha real de lanzamiento. Entre las entregas de punta a punta están una plataforma de deportes y un proyecto de energía solar.',
        items: [
          'Concepción, alcance, ejecución y salida a producción de punta a punta',
          'Plataforma de deportes: producto digital construido desde cero hasta el usuario final',
          'Proyecto de energía solar: sistema diseñado para la operación y el control real del negocio',
        ],
      },
      {
        number: '03',
        title: 'Liderazgo de negocios e IA aplicada',
        subtitle: 'En la operación crítica y en la consultoría paralela',
        description:
          'Uso IA donde quita fricción a la operación y genera resultado de negocio medible, con la decisión final siempre en manos humanas. En la operación crítica, estructuré el diagnóstico de tickets asistido por IA, el triaje de entrada entre bug y mejora y el mapeo de cientos de reglas de negocio directo del código legado sin documentación. En paralelo, llevo una consultoría que ayuda a empresas a poner IA en la atención al cliente y en la rutina diaria.',
        items: [
          'Diagnóstico de tickets asistido por IA y triaje de entrada, con la decisión final siempre en manos humanas',
          'Base de cientos de reglas de negocio extraída del código, usada por todo el equipo',
          'Consultoría paralela: IA aplicada a la atención al cliente y a la rutina operativa de las empresas',
        ],
      },
    ],
  },
  faq: {
    kicker: 'FAQ',
    title: 'Preguntas frecuentes',
    items: faqItemsEs,
  },
  allTags: [
    '#operaciones',
    '#gobernanza',
    '#productos-digitales',
    '#ia-aplicada',
    '#consultoria',
    '#sistemas-legados',
    '#sector-aereo',
    '#alcance',
    '#entregas',
  ],
};
