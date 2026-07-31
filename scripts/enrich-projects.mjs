import { readFileSync, writeFileSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");

/** Keyed by image filename (shared across ES/US). */
/** @type {Record<string, { es: { description: string; architecture: string; contributions: string[] }; us: { description: string; architecture: string; contributions: string[] } }>} */
const copy = {
  "perulink.webp": {
    es: {
      description:
        "Plataforma de streaming para gestionar y reproducir películas y series. Centraliza catálogo, reproducción y administración de contenidos para operadores del servicio.",
      architecture: "Laravel + Vue/jQuery · API REST · panel de administración.",
      contributions: [
        "Módulos de gestión de catálogo y reproducción",
        "API para consumo de contenidos",
        "Flujos de administración operativa",
      ],
    },
    us: {
      description:
        "Streaming platform to manage and play movies and series. Centralizes catalog, playback, and content administration for service operators.",
      architecture: "Laravel + Vue/jQuery · REST API · admin panel.",
      contributions: [
        "Catalog and playback management modules",
        "Content consumption API",
        "Operational admin workflows",
      ],
    },
  },
  "coches_bebe.webp": {
    es: {
      description:
        "Sistema de inventario y ventas para artículos de coches de bebé. Controla stock, pedidos y operación comercial del negocio.",
      architecture: "Laravel · jQuery · panel web de inventario.",
      contributions: [
        "Control de inventario y ventas",
        "Panel operativo para el negocio",
        "Base para seguimiento de stock",
      ],
    },
    us: {
      description:
        "Inventory and sales system for baby stroller products. Tracks stock, orders, and day-to-day commercial operations.",
      architecture: "Laravel · jQuery · web inventory panel.",
      contributions: [
        "Inventory and sales control",
        "Operational business panel",
        "Stock tracking foundation",
      ],
    },
  },
  "savo.webp": {
    es: {
      description:
        "Plataforma de alquiler de vehículos multiempresa y multisucursal. Gestiona flota, reservas y operación distribuida en distintas sedes.",
      architecture: "Laravel · jQuery · multi-tenant por empresa/sucursal.",
      contributions: [
        "Gestión de flota y alquileres",
        "Soporte multiempresa y multisucursal",
        "Flujos operativos de reservas",
      ],
    },
    us: {
      description:
        "Multi-company, multi-branch vehicle rental platform. Manages fleet, bookings, and distributed operations across locations.",
      architecture: "Laravel · jQuery · multi-tenant by company/branch.",
      contributions: [
        "Fleet and rental management",
        "Multi-company and multi-branch support",
        "Booking operational flows",
      ],
    },
  },
  "actividades.webp": {
    es: {
      description:
        "Aplicación interna para planificar y asignar actividades en planta (KCV). Facilita tareas, seguimiento de empleados y reportes de ejecución.",
      architecture: "Laravel · jQuery · reporting interno.",
      contributions: [
        "Asignación y seguimiento de tareas",
        "Reportes de actividades",
        "Mejora de coordinación operativa",
      ],
    },
    us: {
      description:
        "Internal app to plan and assign plant activities (KCV). Supports tasks, employee tracking, and execution reports.",
      architecture: "Laravel · jQuery · internal reporting.",
      contributions: [
        "Task assignment and tracking",
        "Activity reporting",
        "Improved operational coordination",
      ],
    },
  },
  "cys.webp": {
    es: {
      description:
        "Sistema de control de producción en planta: materia prima, empaquetado y distribución. Da visibilidad al flujo productivo de punta a punta.",
      architecture: "Laravel · jQuery · módulos de producción y logística.",
      contributions: [
        "Trazabilidad de materia prima y empaque",
        "Seguimiento de distribución",
        "Visibilidad del proceso productivo",
      ],
    },
    us: {
      description:
        "Plant production control system: raw materials, packaging, and distribution. Provides end-to-end visibility of the production flow.",
      architecture: "Laravel · jQuery · production and logistics modules.",
      contributions: [
        "Raw material and packaging traceability",
        "Distribution tracking",
        "Production process visibility",
      ],
    },
  },
  "qr.webp": {
    es: {
      description:
        "Control de acceso de personal a áreas de planta mediante códigos QR. Registra ingresos y restringe zonas según permisos.",
      architecture: "Laravel · jQuery · control de acceso por QR.",
      contributions: [
        "Acceso por QR a zonas de planta",
        "Registro de ingresos de personal",
        "Control de permisos por área",
      ],
    },
    us: {
      description:
        "Personnel access control for plant areas via QR codes. Logs entries and restricts zones by permissions.",
      architecture: "Laravel · jQuery · QR-based access control.",
      contributions: [
        "QR access to plant zones",
        "Personnel entry logging",
        "Area-based permission control",
      ],
    },
  },
  "academia_rusa.webp": {
    es: {
      description:
        "Sitio informativo de universidades y cursos en Rusia. Presenta precios, horarios y contenidos para atraer y orientar candidatos.",
      architecture: "Laravel · jQuery · catálogo de cursos/precios.",
      contributions: [
        "Catálogo de universidades y cursos",
        "Gestión de precios y horarios",
        "Experiencia informativa orientada a conversión",
      ],
    },
    us: {
      description:
        "Informational site for universities and courses in Russia. Presents pricing, schedules, and content to guide prospective students.",
      architecture: "Laravel · jQuery · course/pricing catalog.",
      contributions: [
        "University and course catalog",
        "Pricing and schedule management",
        "Conversion-oriented informational UX",
      ],
    },
  },
  "teraminer.webp": {
    es: {
      description:
        "Plataforma fintech/comercial para equipos tecnológicos y servicios de minería digital. Combina catálogo, procesos comerciales y presencia digital.",
      architecture: "Laravel · jQuery · eCommerce/catálogo comercial.",
      contributions: [
        "Catálogo y flujos comerciales",
        "Base digital para operación fintech",
        "Integración de servicios y productos",
      ],
    },
    us: {
      description:
        "Fintech/commercial platform for tech equipment and digital mining services. Combines catalog, sales flows, and digital presence.",
      architecture: "Laravel · jQuery · eCommerce/commercial catalog.",
      contributions: [
        "Catalog and commercial flows",
        "Digital foundation for fintech operations",
        "Product and service integration",
      ],
    },
  },
  "agropatria.webp": {
    es: {
      description:
        "Presencia web para comercialización de productos agrícolas. Canal digital para difundir oferta y captar demanda del sector.",
      architecture: "Laravel · jQuery · sitio comercial.",
      contributions: [
        "Sitio comercial del sector agrícola",
        "Estructura de contenidos de producto",
        "Base para captación de leads",
      ],
    },
    us: {
      description:
        "Web presence for agricultural product commercialization. Digital channel to showcase offer and capture sector demand.",
      architecture: "Laravel · jQuery · commercial site.",
      contributions: [
        "Agricultural commercial website",
        "Product content structure",
        "Lead capture foundation",
      ],
    },
  },
  "tals.webp": {
    es: {
      description:
        "Aplicación web accesible para usuarios con discapacidad visual. Apoya aprendizaje y actividades cotidianas con interfaz adaptativa.",
      architecture: "Laravel · frontend adaptativo · foco en accesibilidad.",
      contributions: [
        "UI adaptada a necesidades de accesibilidad",
        "Flujos de apoyo al aprendizaje",
        "Experiencia usable con tecnologías asistivas",
      ],
    },
    us: {
      description:
        "Accessible web app for visually impaired users. Supports learning and daily activities with an adaptive interface.",
      architecture: "Laravel · adaptive frontend · accessibility focus.",
      contributions: [
        "UI adapted for accessibility needs",
        "Learning support flows",
        "Usable experience with assistive tech",
      ],
    },
  },
  "inmuebles_peru.webp": {
    es: {
      description:
        "Plataforma inmobiliaria para publicar y consultar propiedades en Perú. Conecta oferta con compradores mediante catálogo y registro.",
      architecture: "Laravel · jQuery · listados inmobiliarios.",
      contributions: [
        "Catálogo de inmuebles",
        "Registro de usuarios",
        "Flujos de consulta y contacto",
      ],
    },
    us: {
      description:
        "Real-estate platform to publish and browse properties in Peru. Connects listings with buyers through catalog and registration.",
      architecture: "Laravel · jQuery · property listings.",
      contributions: [
        "Property catalog",
        "User registration",
        "Inquiry and contact flows",
      ],
    },
  },
  "distribuidora_genesis.webp": {
    es: {
      description:
        "eCommerce B2B para venta al mayor de anteojos. Gestiona catálogo, pedidos y operación comercial del distribuidor.",
      architecture: "Laravel · jQuery · eCommerce mayorista.",
      contributions: [
        "Catálogo y pedidos al mayor",
        "Flujos de compra B2B",
        "Base operativa de distribución",
      ],
    },
    us: {
      description:
        "B2B eCommerce for wholesale eyewear sales. Manages catalog, orders, and distributor commercial operations.",
      architecture: "Laravel · jQuery · wholesale eCommerce.",
      contributions: [
        "Wholesale catalog and orders",
        "B2B purchase flows",
        "Distribution operational base",
      ],
    },
  },
  "jaekcv.webp": {
    es: {
      description:
        "Sitio corporativo informativo de productos y servicios. Canal digital de marca para comunicar oferta y presencia institucional.",
      architecture: "Laravel · jQuery · sitio corporativo.",
      contributions: [
        "Presencia web institucional",
        "Estructura de contenidos de producto",
        "Base SEO/informativa de marca",
      ],
    },
    us: {
      description:
        "Corporate informational site for products and services. Brand digital channel to communicate offer and institutional presence.",
      architecture: "Laravel · jQuery · corporate site.",
      contributions: [
        "Institutional web presence",
        "Product content structure",
        "Brand SEO/informational base",
      ],
    },
  },
  "tiendacv.webp": {
    es: {
      description:
        "Tienda online para compra de productos comerciales. Incluye catálogo, registro de usuarios y flujo de pedido.",
      architecture: "Laravel · jQuery · eCommerce.",
      contributions: [
        "Catálogo y carrito/pedido",
        "Registro de clientes",
        "Operación comercial digital",
      ],
    },
    us: {
      description:
        "Online store for commercial product purchases. Includes catalog, user registration, and order flow.",
      architecture: "Laravel · jQuery · eCommerce.",
      contributions: [
        "Catalog and order flow",
        "Customer registration",
        "Digital commercial operations",
      ],
    },
  },
  "fikrea.webp": {
    es: {
      description:
        "Plataforma de firma electrónica y colaboración documental. Permite firmar, verificar y compartir documentos con clientes y proveedores.",
      architecture: "Laravel · Vue · firma electrónica · almacenamiento en nube.",
      contributions: [
        "Flujos de firma y verificación documental",
        "Colaboración con clientes/proveedores",
        "Integración de servicios de almacenamiento",
      ],
    },
    us: {
      description:
        "E-signature and document collaboration platform. Sign, verify, and share documents with clients and suppliers.",
      architecture: "Laravel · Vue · e-signature · cloud storage.",
      contributions: [
        "Document signing and verification flows",
        "Client/supplier collaboration",
        "Storage service integration",
      ],
    },
  },
  "proyect_global.webp": {
    es: {
      description:
        "Plataforma web para servicios de outsourcing de Recursos Humanos. Apoya operación con clientes corporativos y gestión de procesos RR. HH.",
      architecture: "Laravel · Vue · módulos de RR. HH. / operaciones.",
      contributions: [
        "Módulos web de operación RR. HH.",
        "Flujos para clientes corporativos",
        "Base de producto para outsourcing",
      ],
    },
    us: {
      description:
        "Web platform for HR outsourcing services. Supports operations with corporate clients and HR process management.",
      architecture: "Laravel · Vue · HR/operations modules.",
      contributions: [
        "HR operations web modules",
        "Corporate client workflows",
        "Product foundation for outsourcing",
      ],
    },
  },
  "diemar_gestion.webp": {
    es: {
      description:
        "Sistema de gestión de encomiendas con tracking y tarifas. Digitaliza el seguimiento de envíos a lo largo de Argentina.",
      architecture: "Laravel · Vue · tracking de envíos.",
      contributions: [
        "Gestión de encomiendas y tarifas",
        "Tracking de artículos",
        "Operación logística digital",
      ],
    },
    us: {
      description:
        "Parcel management system with tracking and rates. Digitizes shipment follow-up across Argentina.",
      architecture: "Laravel · Vue · shipment tracking.",
      contributions: [
        "Parcel and rate management",
        "Item tracking",
        "Digital logistics operations",
      ],
    },
  },
  "expo_santiago.webp": {
    es: {
      description:
        "Sitio del evento Expo Print Santiago: agenda, contenidos y comunicación híbrida. Canal digital para la industria gráfica latinoamericana.",
      architecture: "Laravel · Vue · sitio de evento multiplataforma.",
      contributions: [
        "Presencia digital del evento",
        "Estructura de contenidos y agenda",
        "Comunicación híbrida multiplataforma",
      ],
    },
    us: {
      description:
        "Expo Print Santiago event site: agenda, content, and hybrid communication. Digital channel for the Latin American print industry.",
      architecture: "Laravel · Vue · multiplatform event site.",
      contributions: [
        "Event digital presence",
        "Content and agenda structure",
        "Hybrid multiplatform communication",
      ],
    },
  },
  "myeart.webp": {
    es: {
      description:
        "Comunidad digital para artistas y creadores. Espacio para compartir proyectos, conectar perfiles y potenciar la red creativa.",
      architecture: "Laravel · Vue · comunidad / perfiles sociales.",
      contributions: [
        "Módulos de comunidad y perfiles",
        "Publicación de proyectos creativos",
        "Flujos de interacción entre usuarios",
      ],
    },
    us: {
      description:
        "Digital community for artists and creators. Space to share projects, connect profiles, and grow the creative network.",
      architecture: "Laravel · Vue · community / social profiles.",
      contributions: [
        "Community and profile modules",
        "Creative project publishing",
        "User interaction flows",
      ],
    },
  },
  "bahia_motors.webp": {
    es: {
      description:
        "Sitio comercial para la representación Honda/Acura en Panamá. Comunica catálogo, postventa y propuesta de valor de la marca.",
      architecture: "Laravel · Vue · sitio comercial automotriz.",
      contributions: [
        "Presencia digital de concesionario",
        "Estructura de catálogo y servicios",
        "Experiencia orientada a captación",
      ],
    },
    us: {
      description:
        "Commercial site for Honda/Acura representation in Panama. Communicates catalog, after-sales, and brand value proposition.",
      architecture: "Laravel · Vue · automotive commercial site.",
      contributions: [
        "Dealership digital presence",
        "Catalog and services structure",
        "Lead-oriented experience",
      ],
    },
  },
  "startup_community.webp": {
    es: {
      description:
        "Plataforma comunitaria que conecta startups, profesionales e inversión. Facilita networking y visibilidad de iniciativas emprendedoras.",
      architecture: "Laravel · Vue · comunidad / networking.",
      contributions: [
        "Módulos de conexión startup–inversión",
        "Flujos de registro y perfiles",
        "Landings y producto web de comunidad",
      ],
    },
    us: {
      description:
        "Community platform connecting startups, professionals, and investment. Enables networking and visibility for entrepreneurial initiatives.",
      architecture: "Laravel · Vue · community / networking.",
      contributions: [
        "Startup–investment connection modules",
        "Registration and profile flows",
        "Community landings and web product",
      ],
    },
  },
  "asesoria_cara.webp": {
    es: {
      description:
        "Sitio de servicios de asesoría empresarial. Presenta soluciones por área y canaliza contacto comercial con profesionales.",
      architecture: "Laravel · Vue · sitio de servicios / leads.",
      contributions: [
        "Estructura de servicios por área",
        "Captación de contacto comercial",
        "Presencia digital profesional",
      ],
    },
    us: {
      description:
        "Business advisory services site. Presents area-specific solutions and channels commercial contact with professionals.",
      architecture: "Laravel · Vue · services / leads site.",
      contributions: [
        "Service structure by area",
        "Commercial contact capture",
        "Professional digital presence",
      ],
    },
  },
  "rotary.webp": {
    es: {
      description:
        "Sitio institucional de Rotary Puerto Banús. Comunica misión, actividades y convocatoria a la comunidad.",
      architecture: "Laravel · Vue · sitio institucional.",
      contributions: [
        "Presencia web institucional",
        "Estructura de contenidos comunitarios",
        "Canal de contacto y difusión",
      ],
    },
    us: {
      description:
        "Institutional site for Rotary Puerto Banús. Communicates mission, activities, and community outreach.",
      architecture: "Laravel · Vue · institutional site.",
      contributions: [
        "Institutional web presence",
        "Community content structure",
        "Contact and outreach channel",
      ],
    },
  },
  "holiday-golf.webp": {
    es: {
      description:
        "eCommerce / vitrina digital para productos de golf. Canal de venta y difusión del catálogo de la marca.",
      architecture: "Laravel · Vue · eCommerce / catálogo.",
      contributions: [
        "Catálogo digital de productos",
        "Flujos de venta online",
        "Presencia comercial de marca",
      ],
    },
    us: {
      description:
        "eCommerce / digital storefront for golf products. Sales and catalog channel for the brand.",
      architecture: "Laravel · Vue · eCommerce / catalog.",
      contributions: [
        "Digital product catalog",
        "Online sales flows",
        "Brand commercial presence",
      ],
    },
  },
  "linklaim.webp": {
    es: {
      description:
        "Plataforma USA para referir abogados y clínicas en casos de accidentes y negligencia médica. Optimiza captación y gestión de leads legales.",
      architecture: "Laravel · Vue · MariaDB · CRM de leads legales.",
      contributions: [
        "Flujos de evaluación y referidos",
        "Gestión de leads abogado/clínica",
        "Base de producto para conversión legal",
      ],
    },
    us: {
      description:
        "US platform to refer lawyers and clinics for accident and medical negligence cases. Optimizes legal lead capture and management.",
      architecture: "Laravel · Vue · MariaDB · legal lead CRM.",
      contributions: [
        "Evaluation and referral flows",
        "Lawyer/clinic lead management",
        "Product base for legal conversion",
      ],
    },
  },
  "townshend.webp": {
    es: {
      description:
        "Sistema de gestión de casos para firma legal: clientes y transportistas. Centraliza seguimiento y operación de expedientes.",
      architecture: "Laravel · Vue · MariaDB · gestión de casos.",
      contributions: [
        "Gestión de casos cliente–transportista",
        "Flujos operativos de expediente",
        "Panel de seguimiento legal",
      ],
    },
    us: {
      description:
        "Case management system for a law firm: clients and carriers. Centralizes case tracking and operational workflows.",
      architecture: "Laravel · Vue · MariaDB · case management.",
      contributions: [
        "Client–carrier case management",
        "Case operational workflows",
        "Legal tracking panel",
      ],
    },
  },
  "702-sport.webp": {
    es: {
      description:
        "Aplicación de gestión productiva para costurería deportiva. Controla planillas, materiales y operación de producción de prendas.",
      architecture: "Laravel · Vue · MariaDB · producción / planillas.",
      contributions: [
        "Planillas de costurería",
        "Control operativo de producción",
        "Digitalización del flujo de taller",
      ],
    },
    us: {
      description:
        "Production management app for sports apparel sewing. Tracks sheets, materials, and garment production operations.",
      architecture: "Laravel · Vue · MariaDB · production / worksheets.",
      contributions: [
        "Sewing worksheets",
        "Production operational control",
        "Workshop flow digitization",
      ],
    },
  },
  "prime-home-fix.webp": {
    es: {
      description:
        "Sitio de servicios de limpieza y mantenimiento del hogar en Chicago. Canal de captación y presentación de oferta de servicios.",
      architecture: "WordPress · Elementor · MariaDB.",
      contributions: [
        "Landing comercial de servicios",
        "Estructura de oferta y contacto",
        "Presencia local orientada a leads",
      ],
    },
    us: {
      description:
        "Home cleaning and maintenance services site in Chicago. Lead channel and service offer presentation.",
      architecture: "WordPress · Elementor · MariaDB.",
      contributions: [
        "Commercial services landing",
        "Offer and contact structure",
        "Local lead-oriented presence",
      ],
    },
  },
  "awore.webp": {
    es: {
      description:
        "Marca chilena de muebles y decoración a medida. Sitio para mostrar catálogo, servicios y captar pedidos personalizados.",
      architecture: "WordPress · Elementor · MariaDB.",
      contributions: [
        "Vitrina de productos y servicios",
        "Experiencia de marca a medida",
        "Canal de contacto comercial",
      ],
    },
    us: {
      description:
        "Chilean custom furniture and décor brand. Site to showcase catalog, services, and capture custom orders.",
      architecture: "WordPress · Elementor · MariaDB.",
      contributions: [
        "Product and services showcase",
        "Custom brand experience",
        "Commercial contact channel",
      ],
    },
  },
  "fiduprevisora.webp": {
    es: {
      description:
        "Plataforma digital fiduciaria (Fiduprevisora S.A. / LinkTIC). Soporte a procesos seguros, escalables y operativos en entorno financiero.",
      architecture: "Laravel · Docker · CI/CD · AWS.",
      contributions: [
        "Evolución backend y APIs productivas",
        "Contenerización y pipelines CI/CD",
        "Despliegue y operación en AWS",
      ],
    },
    us: {
      description:
        "Fiduciary digital platform (Fiduprevisora S.A. / LinkTIC). Supports secure, scalable operational processes in a financial environment.",
      architecture: "Laravel · Docker · CI/CD · AWS.",
      contributions: [
        "Backend and production API evolution",
        "Containerization and CI/CD pipelines",
        "AWS deployment and operations",
      ],
    },
  },
  "klaims.webp": {
    es: {
      description:
        "Plataforma web que conecta personas tras un accidente con abogados y clínicas. Formularios de evaluación, contacto y experiencia orientada a conversión.",
      architecture: "Laravel · Vue · Docker · AWS · CI/CD.",
      contributions: [
        "Flujos de evaluación y contacto",
        "Backend/API y frontend de conversión",
        "Entrega continua con Docker, CI/CD y AWS",
      ],
    },
    us: {
      description:
        "Web platform connecting people after an accident with lawyers and clinics. Evaluation forms, contact flows, and a conversion-focused experience.",
      architecture: "Laravel · Vue · Docker · AWS · CI/CD.",
      contributions: [
        "Evaluation and contact flows",
        "Conversion-focused backend/API and frontend",
        "Continuous delivery with Docker, CI/CD, and AWS",
      ],
    },
  },
};

function apply(projects, key) {
  const missing = [];
  for (const project of projects) {
    const entry = copy[project.image];
    if (!entry) {
      missing.push(`${project.name} (${project.image})`);
      continue;
    }
    const data = entry[key];
    project.description = data.description;
    project.architecture = data.architecture;
    project.contributions = data.contributions;
  }
  return missing;
}

const esPath = resolve(root, "src/API/DB/ES/es.json");
const usPath = resolve(root, "src/API/DB/US/us.json");
const es = JSON.parse(readFileSync(esPath, "utf8"));
const us = JSON.parse(readFileSync(usPath, "utf8"));

const missingEs = apply(es.es.proyectos, "es");
const missingUs = apply(us.us.projects, "us");

if (missingEs.length || missingUs.length) {
  console.error("Missing copy for:", { missingEs, missingUs });
  process.exit(1);
}

writeFileSync(esPath, JSON.stringify(es, null, 2) + "\n");
writeFileSync(usPath, JSON.stringify(us, null, 2) + "\n");
console.log(`Updated ${es.es.proyectos.length} ES and ${us.us.projects.length} US projects.`);
