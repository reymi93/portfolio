export type Lang = 'es' | 'en';

export const LANG_KEY = 'reymi-portfolio-lang';
export const DEFAULT_LANG: Lang = 'es';

export const I18N: Record<Lang, Record<string, string>> = {
  es: {
    'nav.home': 'Inicio',
    'nav.work': 'Trabajo',
    'nav.stack': 'Stack',
    'nav.about': 'Sobre mí',
    'nav.contact': 'Contacto',
    'nav.works': 'Proyectos',
    'a11y.mainNav': 'Navegación principal',
    'a11y.language': 'Idioma',
    'a11y.theme': 'Cambiar tema',
    'a11y.brandHome': 'Inicio de Reymi López',
    'a11y.selectedWorks': 'Proyectos seleccionados',
    'a11y.primaryLinks': 'Enlaces principales',
    'a11y.atAGlance': 'Resumen',
    'footer.email': 'Correo',
    'hero.eyebrow': 'Web / Mobile',
    'hero.headline': 'Ingeniería de software fullstack',
    'hero.kicker': 'Ingeniero de software · Fullstack',
    'hero.role':
      'Ingeniero de software creando productos web y móvil con TypeScript — de la UI a producción.',
    'hero.ctaPrimary': 'Escribirme',
    'hero.ctaSecondary': 'Ver proyectos',
    'principles.eyebrow': 'Principios',
    'principles.title': 'Primero lo legible, después lo decorativo.',
    'work.indexTitle': 'Trabajos recientes',
    'work.allWorks': 'Todos los proyectos',
    'work.eyebrow': 'Proyecto',
    'work.visit': 'Ver producto',
    'work.viewRepo': 'Ver repositorio',
    'work.stackAside': 'Stack',
    'stack.label': 'Tecnologías',
    'stack.title': 'Herramientas del día a día',
    'stack.lede':
      'Las piezas con las que construyo web, móvil y backend hasta producción.',
    'stack.frontend': 'Frontend',
    'stack.mobile': 'Móvil',
    'stack.backend': 'Backend / Fullstack',
    'stack.backendAuth': 'Auth y datos',
    'stack.backendServerless': 'Serverless / edge',
    'stack.devops': 'DevOps',
    'stack.devopsCloud': 'Deploy en la nube',
    'work.label': 'Proyectos',
    'work.title': 'Proyectos destacados',
    'work.lede':
      'Casos reales de entrega end-to-end — web, móvil y producto multiplataforma.',
    'work.filterAll': 'Todos',
    'work.problem': 'Problema',
    'work.solution': 'Solución',
    'work.live': 'Ver producto →',
    'work.case': 'Ver caso →',
    'work.linkPending': 'Link live pendiente',
    'work.swiftmoney.summary':
      'Negocio de remesas multiplataforma — envíos y seguimiento para usuarios en web y móvil.',
    'work.swiftmoney.problem':
      'Mover dinero de forma clara y confiable a través de canales web y app, sin fricción entre plataformas.',
    'work.swiftmoney.solution':
      'Producto multiplataforma con experiencia unificada: flujos de envío, estado y seguimiento — TypeScript en web (Next.js) y móvil (React Native / Expo).',
    'work.ecostock.summary':
      'App móvil para negocios: inventario y operaciones del día a día, construida con Expo y React Native.',
    'work.ecostock.problem':
      'Negocios que necesitan gestionar stock desde el móvil, sin depender de herramientas de escritorio.',
    'work.ecostock.solution':
      'App nativa multiplataforma con Expo: listados, control de inventario y flujos pensados para operación en campo.',
    'work.joinmarket.summary':
      'E-commerce de moda y lifestyle — catálogo, carrito y checkout en la web.',
    'work.joinmarket.problem':
      'Vender en línea con un catálogo claro, precios visibles y un flujo de compra sin fricción.',
    'work.joinmarket.solution':
      'Tienda web con listados, detalle de producto, carrito y señales de confianza (envíos, devoluciones, pagos), desplegada en Vercel.',
    'about.label': 'Sobre mí',
    'about.title': 'Sobre mí',
    'about.p1':
      'Soy Reymi López, ingeniero de software enfocado en el ecosistema React. Construyo productos web con Next.js y experiencias móviles con React Native y Expo.',
    'about.p2':
      'Trabajo como fullstack: desde la interfaz hasta APIs, auth y el camino a producción con prácticas de DevOps. Me interesa entregar software que se pueda mantener y desplegar con confianza.',
    'about.asideTitle': 'En resumen',
    'about.focus': 'Foco',
    'about.delivery': 'Entrega',
    'about.availability': 'Disponibilidad',
    'about.availabilityValue': '[pendiente]',
    'about.focusValue': 'Ecosistema React — Next.js, React Native, Expo.',
    'about.deliveryValue': 'Fullstack web y móvil, de la UI a producción.',
    'about.contactHeading': 'Contacto',
    'contact.title': '¿Hablamos de tu próximo producto?',
    'contact.lede':
      'Abierto a roles full-time y proyectos freelance. Escríbeme y te respondo con disponibilidad y siguientes pasos.',
    'contact.cta': 'lopezreymi917@gmail.com',
    'footer.note': 'Portfolio · TypeScript · React · Expo',
    'meta.homeDescription':
      'Reymi López — ingeniero de software en React, Next.js, React Native y Expo. Fullstack web y móvil.',
    'meta.worksTitle': 'Proyectos',
    'meta.worksDescription':
      'Proyectos seleccionados de Reymi López — web, móvil y entrega fullstack.',
    'meta.aboutTitle': 'Sobre mí',
    'meta.aboutDescription':
      'Reymi López — ingeniero de software en el ecosistema React: Next.js, React Native y Expo.',
  },
  en: {
    'nav.home': 'Home',
    'nav.work': 'Work',
    'nav.stack': 'Stack',
    'nav.about': 'About',
    'nav.contact': 'Contact',
    'nav.works': 'Works',
    'a11y.mainNav': 'Main navigation',
    'a11y.language': 'Language',
    'a11y.theme': 'Toggle color theme',
    'a11y.brandHome': 'Reymi López home',
    'a11y.selectedWorks': 'Selected works',
    'a11y.primaryLinks': 'Primary links',
    'a11y.atAGlance': 'At a glance',
    'footer.email': 'Email',
    'hero.eyebrow': 'Web / Mobile',
    'hero.headline': 'Fullstack software engineer',
    'hero.kicker': 'Software Engineer · Fullstack',
    'hero.role':
      'Software Engineer building web & mobile products with TypeScript — from UI to production.',
    'hero.ctaPrimary': 'Email me',
    'hero.ctaSecondary': 'See projects',
    'principles.eyebrow': 'Principles',
    'principles.title': 'Readable first, decorative last.',
    'work.indexTitle': 'Recent work',
    'work.allWorks': 'All works',
    'work.eyebrow': 'Work',
    'work.visit': 'Visit project',
    'work.viewRepo': 'View repository',
    'work.stackAside': 'Stack',
    'stack.label': 'Technologies',
    'stack.title': 'Day-to-day tools',
    'stack.lede':
      'The pieces I use to build web, mobile, and backend through to production.',
    'stack.frontend': 'Frontend',
    'stack.mobile': 'Mobile',
    'stack.backend': 'Backend / Fullstack',
    'stack.backendAuth': 'Auth & data',
    'stack.backendServerless': 'Serverless / edge',
    'stack.devops': 'DevOps',
    'stack.devopsCloud': 'Cloud deploy',
    'work.label': 'Projects',
    'work.title': 'Featured projects',
    'work.lede': 'Real end-to-end delivery — web, mobile, and multiplatform products.',
    'work.filterAll': 'All',
    'work.problem': 'Problem',
    'work.solution': 'Solution',
    'work.live': 'View product →',
    'work.case': 'View case →',
    'work.linkPending': 'Live link pending',
    'work.swiftmoney.summary':
      'Cross-platform remittance business — send and track transfers on web and mobile.',
    'work.swiftmoney.problem':
      'Move money clearly and reliably across web and app channels without platform friction.',
    'work.swiftmoney.solution':
      'Multiplatform product with a unified experience: send flows, status, and tracking — TypeScript across web (Next.js) and mobile (React Native / Expo).',
    'work.ecostock.summary':
      'Mobile app for businesses: day-to-day inventory and operations, built with Expo and React Native.',
    'work.ecostock.problem':
      'Businesses that need to manage stock from a phone — without depending on desktop tools.',
    'work.ecostock.solution':
      'Cross-platform native app with Expo: lists, inventory control, and field-ready flows.',
    'work.joinmarket.summary':
      'Fashion and lifestyle e-commerce — catalog, cart, and checkout on the web.',
    'work.joinmarket.problem':
      'Sell online with a clear catalog, visible pricing, and a low-friction purchase flow.',
    'work.joinmarket.solution':
      'Web storefront with listings, product detail, cart, and trust signals (shipping, returns, payments), deployed on Vercel.',
    'about.label': 'About',
    'about.title': 'About me',
    'about.p1':
      "I'm Reymi López, a software engineer focused on the React ecosystem. I build web products with Next.js and mobile experiences with React Native and Expo.",
    'about.p2':
      'I work fullstack: from UI to APIs, auth, and the path to production with DevOps practices. I care about shipping software that stays maintainable and deployable.',
    'about.asideTitle': 'At a glance',
    'about.focus': 'Focus',
    'about.delivery': 'Delivery',
    'about.availability': 'Availability',
    'about.availabilityValue': '[pending]',
    'about.focusValue': 'React ecosystem — Next.js, React Native, Expo.',
    'about.deliveryValue': 'Web + Mobile fullstack, from UI to production.',
    'about.contactHeading': 'Contact',
    'contact.title': "Let's talk about your next product",
    'contact.lede':
      "Open to full-time roles and freelance projects. Email me and I'll reply with availability and next steps.",
    'contact.cta': 'lopezreymi917@gmail.com',
    'footer.note': 'Portfolio · TypeScript · React · Expo',
    'meta.homeDescription':
      'Reymi López — Software Engineer specializing in React, Next.js, React Native & Expo. Fullstack web & mobile.',
    'meta.worksTitle': 'Works',
    'meta.worksDescription':
      'Selected projects by Reymi López — web, mobile, and fullstack delivery.',
    'meta.aboutTitle': 'About',
    'meta.aboutDescription':
      'Reymi López — Software Engineer focused on the React ecosystem: Next.js, React Native, and Expo.',
  },
};
