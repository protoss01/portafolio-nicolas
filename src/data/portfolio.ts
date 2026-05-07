import {
  Code2,
  Database,
  FileText,
  Layers,
  type LucideIcon,
} from "lucide-react";

export type Lang = "es" | "en";

export type Textos = {
  nav: {
    sobreMi: string;
    areas: string;
    skills: string;
    proyectos: string;
    cursos: string;
    contacto: string;
  };
  hero: {
    etiqueta: string;
    titulo: string;
    subtitulo: string;
    descripcion: string;
    botonPrincipal: string;
    botonSecundario: string;
    cv: string;
  };
  sobreMi: {
    titulo: string;
    texto: string;
  };
  areasTitulo: string;
  skillsTitulo: string;
  proyectosTitulo: string;
  cursosTitulo: string;
  contactoTitulo: string;
  contactoTexto: string;
  footer: string;
};

export type AreaTrabajo = {
  icono: LucideIcon;
  titulo: string;
  descripcion: string;
};

export type SkillGrupo = {
  categoria: string;
  items: string[];
};

export type Proyecto = {
  titulo: string;
  tipo: string;
  descripcion: string;
  tech: string[];
  imagen: string;
  objetivo: string;
  funcionalidades: string[];
  modulos: string[];
  resultado: string;
};

export const textos: Record<Lang, Textos> = {
  es: {
    nav: {
      sobreMi: "Sobre mí",
      areas: "Áreas",
      skills: "Skills",
      proyectos: "Proyectos",
      cursos: "Cursos",
      contacto: "Contacto",
    },
    hero: {
      etiqueta: "Portafolio profesional TI",
      titulo: "Nicolás Pizarro",
      subtitulo:
        "Desarrollo soluciones digitales para procesos, datos y gestión TI.",
      descripcion:
        "Construyo sistemas web, dashboards, integraciones, plataformas internas y herramientas orientadas a mejorar la operación, la trazabilidad y la toma de decisiones.",
      botonPrincipal: "Ver proyectos",
      botonSecundario: "Contactarme",
      cv: "Descargar CV",
    },
    sobreMi: {
      titulo: "Sobre mí",
      texto:
        "Soy un profesional del área TI con experiencia en desarrollo de sistemas internos, integración con bases de datos, dashboards, documentación funcional, automatización de procesos y soporte tecnológico. Me enfoco en crear soluciones claras, ordenadas y escalables.",
    },
    areasTitulo: "Áreas de trabajo",
    skillsTitulo: "Tecnologías y conocimientos",
    proyectosTitulo: "Proyectos destacados",
    cursosTitulo: "Cursos y certificaciones",
    contactoTitulo: "Trabajemos juntos",
    contactoTexto:
      "Si necesitas una solución web, dashboard, sistema interno o apoyo técnico para un proyecto, podemos conversar y levantar una propuesta clara.",
    footer: "Desarrollado con React, TypeScript y Tailwind CSS.",
  },
  en: {
    nav: {
      sobreMi: "About",
      areas: "Areas",
      skills: "Skills",
      proyectos: "Projects",
      cursos: "Courses",
      contacto: "Contact",
    },
    hero: {
      etiqueta: "Professional IT portfolio",
      titulo: "Nicolás Pizarro",
      subtitulo:
        "I build digital solutions for processes, data and IT management.",
      descripcion:
        "I develop web systems, dashboards, integrations, internal platforms and tools focused on improving operations, traceability and decision-making.",
      botonPrincipal: "View projects",
      botonSecundario: "Contact me",
      cv: "Download CV",
    },
    sobreMi: {
      titulo: "About me",
      texto:
        "I am an IT professional with experience in internal systems development, database integrations, dashboards, functional documentation, process automation and technical support. I focus on creating clear, organized and scalable solutions.",
    },
    areasTitulo: "Work areas",
    skillsTitulo: "Technologies and knowledge",
    proyectosTitulo: "Featured projects",
    cursosTitulo: "Courses and certifications",
    contactoTitulo: "Let’s work together",
    contactoTexto:
      "If you need a web solution, dashboard, internal system or technical support for a project, we can discuss it and define a clear proposal.",
    footer: "Built with React, TypeScript and Tailwind CSS.",
  },
};

export const areasTrabajo: AreaTrabajo[] = [
  {
    icono: Code2,
    titulo: "Desarrollo Web",
    descripcion:
      "Aplicaciones web modernas, portales internos, interfaces responsivas y componentes reutilizables.",
  },
  {
    icono: Layers,
    titulo: "Dashboards & KPI",
    descripcion:
      "Paneles de gestión, indicadores, gráficos y visualización de estados para toma de decisiones.",
  },
  {
    icono: Database,
    titulo: "Integraciones BD",
    descripcion:
      "Conexión con bases de datos, APIs y sistemas internos para centralizar información operacional.",
  },
  {
    icono: FileText,
    titulo: "Gestión y documentación",
    descripcion:
      "Levantamiento funcional, documentación técnica, flujos, requerimientos y gestión de procesos.",
  },
];

export const skills: SkillGrupo[] = [
  {
    categoria: "Frontend",
    items: ["React", "TypeScript", "JavaScript", "HTML", "CSS", "Tailwind CSS"],
  },
  {
    categoria: "Backend",
    items: [".NET", "C#", "ASP.NET", "APIs REST", "Python", "Flask"],
  },
  {
    categoria: "Bases de datos",
    items: ["Oracle", "Firebase", "SQL Server", "MySQL", "JSON", "CSV"],
  },
  {
    categoria: "Herramientas",
    items: ["VS Code", "Git", "IIS", "Postman", "Mainsail", "Klipper"],
  },
];

export const proyectos: Proyecto[] = [
  {
    titulo: "Sistema Turnomático",
    tipo: "Sistema de atención",
    descripcion:
      "Solución compuesta por monitor de visualización, tótem de emisión de turnos y sistema de atención para gestionar el flujo de usuarios, módulos, estados y llamados.",
    tech: ["React", "TypeScript", ".NET", "Oracle", "APIs REST"],
    imagen: "/img/projects/turnomatico.jpg",
    objetivo:
      "Optimizar la atención presencial mediante un sistema centralizado que permita emitir turnos, administrar módulos de atención y visualizar llamados en tiempo real.",
    funcionalidades: [
      "Emisión de tickets desde tótem de autoservicio.",
      "Visualización de llamados en monitor principal.",
      "Gestión de módulos y estados de atención.",
      "Panel administrativo para operación y configuración.",
      "Control de flujo de usuarios por tipo de trámite.",
      "Registro de atención y trazabilidad de tickets.",
    ],
    modulos: [
      "Tótem de emisión de turnos",
      "Monitor de llamados",
      "Sistema de atención por módulo",
      "Panel administrativo",
      "Gestión de tickets",
      "Reportes operacionales",
    ],
    resultado:
      "Sistema orientado a mejorar la experiencia de atención, reducir desorden operacional y entregar mayor control sobre los tiempos y estados de atención.",
  },
  {
    titulo: "Sitio Web Automotora + Gestión de Vehículos",
    tipo: "Sitio web y sistema administrativo",
    descripcion:
      "Sitio web para automotora con frontend público, backend administrativo y sistema de gestión de vehículos para publicar, editar y administrar inventario automotriz.",
    tech: ["React", "TypeScript", ".NET", "SQL", "Tailwind CSS"],
    imagen: "/img/projects/automotora.jpg",
    objetivo:
      "Crear una plataforma web para exhibir vehículos disponibles y administrar internamente el inventario, publicaciones, características, precios y estados comerciales.",
    funcionalidades: [
      "Catálogo público de vehículos.",
      "Filtros por marca, modelo, año, precio y estado.",
      "Panel administrativo para crear y editar vehículos.",
      "Carga de imágenes y datos técnicos.",
      "Gestión de disponibilidad y estado comercial.",
      "Formulario de contacto o solicitud de información.",
    ],
    modulos: [
      "Home automotora",
      "Catálogo de vehículos",
      "Detalle de vehículo",
      "Administrador de vehículos",
      "Gestión de imágenes",
      "Gestión de consultas comerciales",
    ],
    resultado:
      "Plataforma preparada para fortalecer la presencia digital de la automotora y facilitar la administración de vehículos desde un backend ordenado.",
  },
  {
    titulo: "Sitio Web de Trekking",
    tipo: "Sitio web informativo",
    descripcion:
      "Plataforma web orientada a la presentación de rutas, experiencias, información turística, contenido visual y servicios relacionados con trekking y actividades outdoor.",
    tech: ["React", "TypeScript", "Tailwind CSS", "Responsive Design"],
    imagen: "/img/projects/trekking.jpg",
    objetivo:
      "Diseñar una experiencia web visual e informativa para presentar rutas, actividades outdoor, servicios turísticos y contenido asociado a trekking.",
    funcionalidades: [
      "Presentación de rutas y experiencias.",
      "Sección de servicios turísticos.",
      "Galería visual de destinos.",
      "Diseño responsive para móviles y escritorio.",
      "Bloques informativos por dificultad o categoría.",
      "Llamados a la acción para reservas o contacto.",
    ],
    modulos: [
      "Home principal",
      "Rutas destacadas",
      "Detalle de ruta",
      "Galería",
      "Servicios",
      "Contacto",
    ],
    resultado:
      "Sitio orientado a transmitir confianza, aventura y claridad visual, facilitando que los usuarios exploren rutas y soliciten información.",
  },
  {
    titulo: "Sitio Web Constructora",
    tipo: "Sitio web y backend",
    descripcion:
      "Sitio web corporativo para constructora con frontend público y backend administrativo para gestionar contenido, proyectos, servicios y datos relevantes del negocio.",
    tech: ["React", "TypeScript", ".NET", "APIs REST", "SQL"],
    imagen: "/img/projects/constructora.jpg",
    objetivo:
      "Desarrollar una presencia web corporativa para mostrar servicios, proyectos, obras y capacidades de una constructora, junto con un backend de administración.",
    funcionalidades: [
      "Sitio corporativo con información institucional.",
      "Listado de proyectos y obras destacadas.",
      "Backend para administrar contenido.",
      "Gestión de servicios y categorías.",
      "Formulario de contacto para cotizaciones.",
      "Diseño adaptable a diferentes dispositivos.",
    ],
    modulos: [
      "Home constructora",
      "Nosotros",
      "Proyectos",
      "Servicios",
      "Panel administrativo",
      "Contacto y cotización",
    ],
    resultado:
      "Solución web enfocada en fortalecer la imagen corporativa de la constructora y simplificar la actualización de contenidos y proyectos.",
  },
  {
    titulo: "Sistema de Inventario, Facturación y RRHH",
    tipo: "Sistema de gestión empresarial",
    descripcion:
      "Sistema interno para control de inventario, emisión y gestión de facturación, administración de recursos humanos y centralización de procesos operacionales.",
    tech: [".NET", "C#", "SQL Server", "React", "APIs REST"],
    imagen: "/img/projects/inventario.jpg",
    objetivo:
      "Centralizar procesos internos de inventario, facturación y recursos humanos en una plataforma única para mejorar el control operacional y administrativo.",
    funcionalidades: [
      "Control de productos y stock.",
      "Registro de movimientos de inventario.",
      "Gestión de facturación y documentos.",
      "Administración de colaboradores.",
      "Módulos de RRHH y asistencia.",
      "Reportes generales para administración.",
    ],
    modulos: [
      "Dashboard general",
      "Inventario",
      "Facturación",
      "Clientes y proveedores",
      "Recursos Humanos",
      "Reportes",
    ],
    resultado:
      "Sistema orientado a reducir la dispersión de información, mejorar la trazabilidad de operaciones y facilitar la administración diaria de la empresa.",
  },
  {
    titulo: "Sitio Web Inmobiliaria + RRHH + Gestión Comercial",
    tipo: "Portal inmobiliario y sistema interno",
    descripcion:
      "Sitio web inmobiliario con módulos de recursos humanos y gestión comercial para administrar propiedades, clientes, procesos internos y seguimiento de oportunidades.",
    tech: ["React", "TypeScript", ".NET", "SQL", "Tailwind CSS"],
    imagen: "/img/projects/inmobiliaria.jpg",
    objetivo:
      "Construir una plataforma inmobiliaria que combine vitrina pública de propiedades con herramientas internas para gestión comercial y administración de recursos humanos.",
    funcionalidades: [
      "Publicación de propiedades disponibles.",
      "Búsqueda y filtros por tipo, ubicación y precio.",
      "Panel comercial para seguimiento de oportunidades.",
      "Gestión de clientes y contactos.",
      "Módulo de RRHH para administración interna.",
      "Dashboard de indicadores comerciales.",
    ],
    modulos: [
      "Portal público inmobiliario",
      "Detalle de propiedad",
      "Gestión comercial",
      "Clientes y oportunidades",
      "Recursos Humanos",
      "Dashboard interno",
    ],
    resultado:
      "Plataforma integral que une presencia digital, administración comercial y procesos internos para apoyar la operación de una inmobiliaria.",
  },
];

export const cursos = [
  "Desarrollo Web y Frontend",
  "Backend con .NET / C#",
  "Bases de Datos y SQL",
  "Gestión de Proyectos TI",
  "Documentación funcional ERS",
  "Automatización y soporte tecnológico",
];