class ApiService {
  constructor() {
    this.BASE_URL = './data';
    this.endpoints = {
      config: '/siteConfig.json',
      projects: '/projects.json'
    };
  }

  async request(endpoint, fallbackData) {
    const url = `${this.BASE_URL}${endpoint}`;
    try {
      const response = await fetch(url, {
        method: 'GET',
        headers: { 'Accept': 'application/json' },
        cache: 'no-store'
      });
      if (!response.ok) throw new Error(`HTTP Error ${response.status}`);
      const data = await response.json();
      if (data === null || data === undefined) {
        throw new Error('La respuesta JSON está vacía');
      }
      if (endpoint === this.endpoints.projects && !Array.isArray(data)) {
        throw new Error('El archivo de proyectos no contiene una lista válida');
      }
      return data;
    } catch (error) {
      console.warn(`[ApiService] Usando fallback local para ${endpoint}:`, error.message);
      return fallbackData;
    }
  }

  async getSiteConfig() {
    return this.request(this.endpoints.config, FALLBACK_SITE_CONFIG);
  }

  async getProjects(category = 'all') {
    const allProjects = await this.request(this.endpoints.projects, FALLBACK_PROJECTS);
    if (!category || category === 'all') return allProjects;
    return Array.isArray(allProjects)
      ? allProjects.filter((item) => item.category === category)
      : [];
  }

  async getProjectById(projectId) {
    const allProjects = await this.request(this.endpoints.projects, FALLBACK_PROJECTS);
    return Array.isArray(allProjects)
      ? allProjects.find((item) => item.id === projectId) || null
      : null;
  }
}

const FALLBACK_SITE_CONFIG = {
  "artistName": "STEPHAN WOLFGANG DEICHERT IÑIGUEZ",
  "shortName": "STEPHAN DEICHERT",
  "roleTitle": "Environment Artist • 3D & 2D Artist • Tech Artist",
  "tagline": "Crafting atmospheric worlds, modular 3D environments, technical art & narrative illustrations.",
  "availability": "OPEN FOR STUDIO ROLES & FREELANCE 2026",
  "location": "Guadalajara, MX (Remote Worldwide)",
  "email": "contact@stephandeichert.com",
  "logo": {
    "type": "svg",
    "text": "SWD//3D",
    "subtitle": "WORLD-BUILDING LAB"
  },
  "heroShowcase": {
    "title": "Comida para Pichones — Environment & Prop Kit",
    "note": "In-Engine Unity + Blender Stylized Assets (2026)",
    "image": "./assets/projects/comida-para-pichones/gameplay-pichon.jpg",
    "specs": "Unity • Blender • Substance Painter"
  },
  "bio": {
    "headline": "Building playable worlds from rough thumbnail sketches to real-time 3D scenes.",
    "paragraphs": [
      "Soy Stephan Wolfgang Deichert Iñiguez, Environment Artist, Artista 3D/2D, Tech Artist e Ilustrador enfocado en la creación de escenarios narrativos, arquitectura estilizada y composición atmosférica para videojuegos y experiencias visuales.",
      "Mi flujo de trabajo combina la espontaneidad de la ilustración y el sketchbook tradicional con pipelines técnicos de modelado modular, arte técnico en motor y dirección visual."
    ],
    "stats": [
      {
        "label": "Years Worldbuilding",
        "value": "3+"
      },
      {
        "label": "Shipped Titles / Mods",
        "value": "8"
      },
      {
        "label": "Coffee & Ink",
        "value": "100%"
      }
    ]
  },
  "toolkit": [
    {
      "name": "Blender",
      "category": "3D Modeling & Environment",
      "tag": "MAIN"
    },
    {
      "name": "Unity",
      "category": "Level Art, Lighting & Tech Art",
      "tag": "REAL-TIME"
    },
    {
      "name": "Substance Painter",
      "category": "3D Texturing & Materials",
      "tag": "TEXTURES"
    },
    {
      "name": "Nomad Sculpt",
      "category": "3D Organic & Character Sculpt",
      "tag": "SCULPT"
    },
    {
      "name": "Procreate",
      "category": "Thumbnails & Sketchbook",
      "tag": "SKETCH"
    },
    {
      "name": "Unreal Engine 5",
      "category": "Basic Scene Setup & Lighting",
      "tag": "BASIC"
    }
  ],
  "experience": [
    {
      "period": "2026 — A la fecha",
      "role": "3D & 2D Artist, Tech Artist & Environment Artist",
      "studio": "Comida para Pichones (Videojuego)",
      "details": "Desarrollo visual integral: diseño y armado de entornos (Environment Art), creación de assets 3D y 2D, e implementación técnica, iluminación y optimización en motor."
    },
    {
      "period": "2025 — 2026",
      "role": "3D Artist & Project Manager (Servicio Social)",
      "studio": "Auralab (Videomapping)",
      "details": "Modelado y preparación de activos 3D para proyección arquitectónica/videomapping, además de coordinación de entregas, tiempos y flujo de producción como Project Manager."
    },
    {
      "period": "2022 — A la fecha",
      "role": "Freelance Illustrator",
      "studio": "Proyectos Independientes & Encargos",
      "details": "Creación de ilustraciones originales por cuenta propia, estudios de color, diseño de escenarios 2D y arte narrativo."
    }
  ],
  "socials": [
    {
      "name": "ArtStation",
      "url": "https://artstation.com"
    },
    {
      "name": "Behance",
      "url": "https://behance.net"
    },
    {
      "name": "Instagram",
      "url": "https://instagram.com"
    },
    {
      "name": "LinkedIn",
      "url": "https://linkedin.com"
    }
  ]
};

const FALLBACK_PROJECTS = [
  {
    "id": "cpp-env-01",
    "section": "comida-para-pichones",
    "sectionLabel": "Comida para Pichones",
    "title": "Escenario & Level Art en Unity",
    "category": "environments",
    "categoryLabel": "Comida para Pichones • Environment",
    "year": "2026",
    "software": [
      "Unity",
      "Blender",
      "Substance Painter"
    ],
    "thumbnail": "./assets/projects/comida-para-pichones/gameplay-pichon.jpg",
    "palette": [
      "#A36A3E",
      "#87A4B6",
      "#6D7C72",
      "#C98B4B",
      "#2F2A26"
    ],
    "description": "Dirección ambiental, armado de niveles e integración de assets 3D y 2D en Unity para el videojuego Comida para Pichones, combinando muros de ladrillo pintados a mano, tuberías modulares, sogas y plataformas a escala de paloma.",
    "breakdown": [
      "Integración de escenarios en Unity cuidando lectura de siluetas y contraste con el personaje.",
      "Combinación de texturas estilizadas con iluminación cálida urbana.",
      "Diseño de bloques de obstáculo y plataformas jugables."
    ]
  },
  {
    "id": "cpp-prop-02",
    "section": "comida-para-pichones",
    "sectionLabel": "Comida para Pichones",
    "title": "Kit Modular de Tuberías & Bloqueos",
    "category": "3d-assets",
    "categoryLabel": "Comida para Pichones • Props",
    "year": "2026",
    "software": [
      "Blender",
      "Substance Painter",
      "Unity"
    ],
    "thumbnail": "./assets/projects/comida-para-pichones/Render_bloqueo01.jpg",
    "gallery": [
      "./assets/projects/comida-para-pichones/Render_PuenteTuberia01.jpg"
    ],
    "palette": [
      "#8BAAC0",
      "#9E5B36",
      "#747D84",
      "#C98552",
      "#D5CEC6"
    ],
    "description": "Conjunto modular de tuberías metálicas desgastadas (tramos rectos, codos, puentes y barricadas con tablones y clavos) diseñado para construir rutas y obstáculos en los niveles de Comida para Pichones.",
    "breakdown": [
      "Modelado modular en Blender con uniones estandarizadas para ensamblaje rápido en Unity.",
      "Texturizado estilizado en Substance Painter con pátina azulada, óxido en juntas y desgaste en bordes.",
      "Variaciones de piezas: tramo recto, curva en S, arco puente y bloqueo reforzado con madera."
    ]
  },
  {
    "id": "cpp-prop-03",
    "section": "comida-para-pichones",
    "sectionLabel": "Comida para Pichones",
    "title": "Farola Clásica",
    "category": "3d-assets",
    "categoryLabel": "Comida para Pichones • Prop",
    "year": "2026",
    "software": [
      "Blender",
      "Substance Painter",
      "Unity"
    ],
    "thumbnail": "./assets/projects/comida-para-pichones/Render_Farola01.jpg",
    "palette": [
      "#7E472D",
      "#2E2C2B",
      "#E6C79C",
      "#593524",
      "#CFC7BE"
    ],
    "description": "Farola urbana de hierro fundido con globo luminoso, diseñada a escala monumental respecto al jugador para Comida para Pichones.",
    "breakdown": [
      "Modelado estilizado en Blender con silueta clásica.",
      "Acabado de metal envejecido y preparación de material emissive en Substance Painter."
    ]
  },
  {
    "id": "cpp-prop-03b",
    "section": "comida-para-pichones",
    "sectionLabel": "Comida para Pichones",
    "title": "Banca de Parque",
    "category": "3d-assets",
    "categoryLabel": "Comida para Pichones • Prop",
    "year": "2026",
    "software": [
      "Blender",
      "Substance Painter",
      "Unity"
    ],
    "thumbnail": "./assets/projects/comida-para-pichones/Render_Banca01.jpg",
    "palette": [
      "#7E472D",
      "#2E2C2B",
      "#E6C79C",
      "#593524",
      "#CFC7BE"
    ],
    "description": "Banca urbana con listones de madera cálida y herrería curva, diseñada a escala monumental para Comida para Pichones.",
    "breakdown": [
      "Modelado estilizado en Blender enfatizando proporciones y silueta.",
      "Acabado de madera vetada y herrería envejecida en Substance Painter."
    ]
  },
  {
    "id": "cpp-prop-04",
    "section": "comida-para-pichones",
    "sectionLabel": "Comida para Pichones",
    "title": "Tablones de Madera",
    "category": "3d-assets",
    "categoryLabel": "Comida para Pichones • Prop",
    "year": "2026",
    "software": [
      "Blender",
      "Substance Painter",
      "Unity"
    ],
    "thumbnail": "./assets/projects/comida-para-pichones/Render_Tablon01.jpg",
    "palette": [
      "#965432",
      "#D79E43",
      "#6C7780",
      "#4A3A24",
      "#C8C1B8"
    ],
    "description": "Props de madera astillada para construir elementos y obstáculos del escenario de Comida para Pichones.",
    "breakdown": [
      "Modelado de tablones con facetas marcadas para lectura a distancia.",
      "Texturas pintadas a mano en Substance Painter."
    ]
  },
  {
    "id": "cpp-prop-04b",
    "section": "comida-para-pichones",
    "sectionLabel": "Comida para Pichones",
    "title": "Clavos Metálicos",
    "category": "3d-assets",
    "categoryLabel": "Comida para Pichones • Prop",
    "year": "2026",
    "software": [
      "Blender",
      "Substance Painter",
      "Unity"
    ],
    "thumbnail": "./assets/projects/comida-para-pichones/Render_clavo02.jpg",
    "palette": [
      "#965432",
      "#D79E43",
      "#6C7780",
      "#4A3A24",
      "#C8C1B8"
    ],
    "description": "Clavos metálicos faceteados con reflejos estilizados, utilizados como detalle constructivo y elemento de obstáculos.",
    "breakdown": [
      "Modelado de geometría faceteada.",
      "Texturizado metálico con reflejos estilizados."
    ]
  },
  {
    "id": "cpp-prop-04c",
    "section": "comida-para-pichones",
    "sectionLabel": "Comida para Pichones",
    "title": "Nidos de Paja",
    "category": "3d-assets",
    "categoryLabel": "Comida para Pichones • Prop",
    "year": "2026",
    "software": [
      "Blender",
      "Substance Painter",
      "Unity"
    ],
    "thumbnail": "./assets/projects/comida-para-pichones/paja.jpg",
    "palette": [
      "#965432",
      "#D79E43",
      "#6C7780",
      "#4A3A24",
      "#C8C1B8"
    ],
    "description": "Cúmulos de paja construidos con planos alfa para ambientar los niveles de Comida para Pichones.",
    "breakdown": [
      "Construcción mediante tarjetas (alpha cards).",
      "Optimización con variaciones de tamaño."
    ]
  },
  {
    "id": "cpp-prop-05",
    "section": "comida-para-pichones",
    "sectionLabel": "Comida para Pichones",
    "title": "Tubería Modular Recta",
    "category": "3d-assets",
    "categoryLabel": "Comida para Pichones • Prop",
    "year": "2026",
    "software": [
      "Blender",
      "Substance Painter"
    ],
    "thumbnail": "./assets/projects/comida-para-pichones/Render_Tuberia01.jpg",
    "palette": [
      "#8AA9BF",
      "#B66F45",
      "#6B8294",
      "#D8D1C9",
      "#4E5B66"
    ],
    "description": "Tramo recto del sistema modular de tuberías de Comida para Pichones, pensado para recorridos horizontales y verticales.",
    "breakdown": [
      "Topología limpia y UVs optimizadas en Blender.",
      "Detalle pictórico de pinceladas, rayones y óxido en bridas en Substance Painter."
    ]
  },
  {
    "id": "cpp-prop-05b",
    "section": "comida-para-pichones",
    "sectionLabel": "Comida para Pichones",
    "title": "Tubería Modular Curva",
    "category": "3d-assets",
    "categoryLabel": "Comida para Pichones • Prop",
    "year": "2026",
    "software": [
      "Blender",
      "Substance Painter"
    ],
    "thumbnail": "./assets/projects/comida-para-pichones/Render_TuberiaCurva01.jpg",
    "palette": [
      "#8AA9BF",
      "#B66F45",
      "#6B8294",
      "#D8D1C9",
      "#4E5B66"
    ],
    "description": "Pieza curva del sistema modular de tuberías de Comida para Pichones, diseñada para conectar recorridos y cambios de dirección.",
    "breakdown": [
      "Topología limpia y UVs optimizadas en Blender.",
      "Detalle pictórico de pinceladas, rayones y óxido en bridas en Substance Painter."
    ]
  },
  {
    "id": "cpp-prop-06",
    "section": "comida-para-pichones",
    "sectionLabel": "Comida para Pichones",
    "title": "Prop Hero: Clavo Estilizado",
    "category": "3d-assets",
    "categoryLabel": "Comida para Pichones • Prop Hero",
    "year": "2026",
    "software": [
      "Blender",
      "Substance Painter"
    ],
    "thumbnail": "./assets/projects/comida-para-pichones/Render_clavo02.jpg",
    "palette": [
      "#6C7882",
      "#A9896B",
      "#98B3C4",
      "#454D54",
      "#D6CFC7"
    ],
    "description": "Detalle de prop utilizado tanto como elemento constructivo en barricadas como plataforma/obstáculo incrustado en muros dentro de Comida para Pichones.",
    "breakdown": [
      "Geometría low-poly con biseles marcados para capturar brillos estilizados.",
      "Textura metálica con variación cálida-fría en Substance Painter."
    ]
  },
  {
    "id": "auralab-env-01",
    "section": "auralab",
    "sectionLabel": "Auralab",
    "title": "Videomapping Catedral de Guadalajara — Día de Muertos",
    "category": "environments",
    "categoryLabel": "Auralab • Mapping 3D",
    "year": "2025",
    "software": [
      "Blender",
      "Project Management",
      "Videomapping"
    ],
    "thumbnail": "./assets/projects/auralab/Screenshot_20251026_005106_TikTok.jpg",
    "gallery": [
      "./assets/projects/auralab/IMG-20251018-WA0006.jpg",
      "./assets/projects/auralab/23_sin_titulo_20251004205312.jpg"
    ],
    "palette": [
      "#D91E63",
      "#8BC34A",
      "#F5B82E",
      "#283593",
      "#121212"
    ],
    "description": "Producción 3D y gestión de proyecto (Auralab) para videomapping monumental sobre la fachada de la Catedral de Guadalajara: modelado arquitectónico de referencia, montaje de papel picado y calaveras 3D, storyboard de animación con xoloitzcuintle y flores de cempasúchil, y proyección nocturna en vivo.",
    "breakdown": [
      "Levantamiento y preparación de malla 3D de la fachada de Catedral en Blender para mapeo exacto.",
      "Storyboard secuencial de animación (xoloitzcuintle y transición de cempasúchil) y coordinación de entregas como Project Manager.",
      "Validación en proyección arquitectónica nocturna a gran escala."
    ]
  },
  {
    "id": "auralab-env-02",
    "section": "auralab",
    "sectionLabel": "Auralab",
    "title": "Experiencia Gastronómica Inmersiva — Table Mapping 3D",
    "category": "environments",
    "categoryLabel": "Auralab • Table Mapping",
    "year": "2025",
    "software": [
      "Blender",
      "Substance Painter",
      "Project Management"
    ],
    "thumbnail": "./assets/projects/auralab/32_sin_titulo_20251029200046.jpg",
    "gallery": [
      "./assets/projects/auralab/32_sin_titulo_20251029200101.jpg",
      "./assets/projects/auralab/Views3.jpg",
      "./assets/projects/auralab/mesa-sin-proyeccion.jpg"
    ],
    "palette": [
      "#2E221B",
      "#7FA8A3",
      "#6B8E23",
      "#C58F5D",
      "#161618"
    ],
    "description": "Previsualización arquitectónica y diseño de escena 3D en Blender para instalación de videomapping sobre mesa de madera orgánica, simulando secuencias temáticas (glifos prehispánicos luminosos y narrativa de selva) antes del montaje físico.",
    "breakdown": [
      "Modelado del espacio, mobiliario (mesa de parota y sillas tejidas) e iluminación volumétrica en Blender.",
      "Simulación de proyección cenital para validar perspectiva y lectura desde el punto de vista de los comensales.",
      "Coordinación de activos visuales y tiempos de entrega del equipo."
    ]
  },
  {
    "id": "auralab-prop-03",
    "section": "auralab",
    "sectionLabel": "Auralab",
    "title": "Aro de Juego de Pelota",
    "category": "3d-assets",
    "categoryLabel": "Auralab • Asset 3D",
    "year": "2025",
    "software": [
      "Blender",
      "Nomad Sculpt",
      "Substance Painter"
    ],
    "thumbnail": "./assets/projects/auralab/aro-juego-pelota.jpg",
    "palette": [
      "#9C6B4E",
      "#E91E63",
      "#4CAF50",
      "#1E88E5",
      "#2B2B2B"
    ],
    "description": "Asset 3D cultural: aro monolítico de juego de pelota con relieves erosionados en piedra, creado para integrarse en escenas de videomapping.",
    "breakdown": [
      "Modelado y esculpido de relieves prehispánicos.",
      "Acabado pétreo texturizado para integración en escenas narrativas."
    ]
  },
  {
    "id": "auralab-prop-03b",
    "section": "auralab",
    "sectionLabel": "Auralab",
    "title": "Calaveras Estilizadas",
    "category": "3d-assets",
    "categoryLabel": "Auralab • Assets 3D",
    "year": "2025",
    "software": [
      "Blender",
      "Nomad Sculpt",
      "Substance Painter"
    ],
    "thumbnail": "./assets/projects/auralab/calaveras-estilizadas.jpg",
    "palette": [
      "#9C6B4E",
      "#E91E63",
      "#4CAF50",
      "#1E88E5",
      "#2B2B2B"
    ],
    "description": "Colección independiente de calaveras 3D con ornamentación neón, preparadas para proyección de alto contraste.",
    "breakdown": [
      "Creación de variantes cromáticas.",
      "Optimización visual para proyección de alto contraste sobre fachada."
    ]
  },
  {
    "id": "illus-01",
    "section": "ilustracion",
    "sectionLabel": "Ilustración",
    "title": "Las Noticias Son la Única Corriente",
    "category": "illustrations",
    "categoryLabel": "Ilustración • Cartel",
    "year": "2025",
    "software": [
      "Procreate"
    ],
    "thumbnail": "./assets/projects/illustrations/pez-noticiero-poster.jpg",
    "palette": [
      "#3D529E",
      "#8B2635",
      "#C73E3A",
      "#E6D3A7",
      "#232B52"
    ],
    "description": "Ilustración editorial de corte surrealista y satírico protagonizada por un presentador antropomorfo con cabeza de pez, explorando el consumo mediático con paleta contrastada en azul cobalto, carmesí y tipografía gótica.",
    "breakdown": [
      "Pintura digital con pinceles texturizados en Procreate y composición de cartel vertical.",
      "Contraste cromático entre rojos profundos y azules fríos para reforzar el tono narrativo."
    ]
  },
  {
    "id": "illus-02",
    "section": "ilustracion",
    "sectionLabel": "Ilustración",
    "title": "O+ // Reliquia & Transfusión",
    "category": "illustrations",
    "categoryLabel": "Ilustración",
    "year": "2025",
    "software": [
      "Procreate"
    ],
    "thumbnail": "./assets/projects/illustrations/bolsa-sangre-rosario.jpg",
    "palette": [
      "#5E1216",
      "#A6262C",
      "#B8A99A",
      "#26080A",
      "#3B429F"
    ],
    "description": "Pieza simbólica centrada en una bolsa de sangre tipo O+ rodeada por un rosario carmesí sobre fondo texturizado, combinando estética gótica, sombreado pictórico y destellos sutiles.",
    "breakdown": [
      "Trabajo de volumen, transparencias del líquido y brillos metálicos en Procreate.",
      "Acabado de papel envejecido y salpicaduras atmosféricas."
    ]
  },
  {
    "id": "illus-03",
    "section": "ilustracion",
    "sectionLabel": "Ilustración",
    "title": "Humo Violeta — Estudio de Atmósfera Nocturna",
    "category": "illustrations",
    "categoryLabel": "Ilustración • Color Key",
    "year": "2025",
    "software": [
      "Procreate"
    ],
    "thumbnail": "./assets/projects/illustrations/IMG_0160.jpg",
    "palette": [
      "#271B4B",
      "#6D346C",
      "#9E547F",
      "#D96B43",
      "#141024"
    ],
    "description": "Estudio de iluminación crepuscular y atmósfera introspectiva con trazo suelto, contraluz violeta y degradado cálido en el horizonte.",
    "breakdown": [
      "Exploración de temperatura de color nocturna y sombras en tonos magenta e índigo.",
      "Línea expresiva estilo sketchbook digital."
    ]
  },
  {
    "id": "illus-04",
    "section": "ilustracion",
    "sectionLabel": "Ilustración",
    "title": "Diseño de Personaje: Punk Bomb",
    "category": "character-design",
    "categoryLabel": "Ilustración • Diseño de personaje",
    "year": "2025",
    "software": [
      "Procreate"
    ],
    "thumbnail": "./assets/projects/illustrations/personaje-punk-bomba.jpg",
    "palette": [
      "#991414",
      "#D96B27",
      "#23252B",
      "#4FB3D9",
      "#F5EFE6"
    ],
    "description": "Ilustración independiente de personaje femenino con estética cartoon-punk, silueta angular y acabado tipo sticker.",
    "breakdown": [
      "Diseño de silueta y proporciones estilizadas.",
      "Aplicación de acentos de color y acabado tipo sticker en Procreate."
    ]
  },
  {
    "id": "illus-04b",
    "section": "ilustracion",
    "sectionLabel": "Ilustración",
    "title": "Ilustración: Trama Halftone",
    "category": "character-design",
    "categoryLabel": "Ilustración • Estudio gráfico",
    "year": "2025",
    "software": [
      "Procreate"
    ],
    "thumbnail": "./assets/projects/illustrations/IMG_0148.jpg",
    "palette": [
      "#991414",
      "#D96B27",
      "#23252B",
      "#4FB3D9",
      "#F5EFE6"
    ],
    "description": "Estudio gráfico monocromático independiente que explora tramas halftone, tinta chorreada y textura de papel.",
    "breakdown": [
      "Experimentación con pinceles de semitono (halftone).",
      "Texturas de tinta y papel arrugado en Procreate."
    ]
  },
  {
    "id": "illus-05",
    "section": "ilustracion",
    "sectionLabel": "Ilustración",
    "title": "Taiyaki de Fresa",
    "category": "illustrations",
    "categoryLabel": "Ilustración • Food art",
    "year": "2025",
    "software": [
      "Procreate"
    ],
    "thumbnail": "./assets/projects/illustrations/IMG_0321.jpg",
    "gallery": [
      "./assets/projects/illustrations/IMG_0318.jpg"
    ],
    "palette": [
      "#E69D35",
      "#C92A3E",
      "#F7F3EB",
      "#D95D9B",
      "#4A2E2B"
    ],
    "description": "Ilustración gastronómica de helado taiyaki con fresa y chocolate, con un render pictórico de texturas dulces.",
    "breakdown": [
      "Renderizado pictórico de barquillo dorado, crema y glaseado brillante."
    ]
  },
  {
    "id": "illus-05b",
    "section": "ilustracion",
    "sectionLabel": "Ilustración",
    "title": "Pastel Gore — Creepy-Cute",
    "category": "illustrations",
    "categoryLabel": "Ilustración • Creepy-cute",
    "year": "2025",
    "software": [
      "Procreate"
    ],
    "thumbnail": "./assets/projects/illustrations/IMG_0513.jpg",
    "gallery": [
      "./assets/projects/illustrations/IMG_0516.jpg"
    ],
    "palette": [
      "#E69D35",
      "#C92A3E",
      "#F7F3EB",
      "#D95D9B",
      "#4A2E2B"
    ],
    "description": "Concepto creepy-cute independiente de un peluche con fauces sobre encaje rosa, que contrasta una estética pastel con elementos de horror surrealista.",
    "breakdown": [
      "Contraste conceptual entre estética kawaii/pastel y elementos de horror surrealista."
    ]
  },
  {
    "id": "p3d-env-01",
    "section": "3d-personal",
    "sectionLabel": "3D Personal",
    "title": "Callejón Nocturno Cyberpunk — Lighting & LookDev",
    "category": "environments",
    "categoryLabel": "3D Personal • Environment",
    "year": "2026",
    "software": [
      "Blender"
    ],
    "thumbnail": "./assets/projects/personal-3d/callejon-cyberpunk-render.jpg",
    "video": "./assets/projects/personal-3d/Timeline 1 (1)_1 (1).mp4",
    "palette": [
      "#D92B3A",
      "#181B22",
      "#E8A864",
      "#2D4A53",
      "#0D0E12"
    ],
    "description": "Escenario urbano nocturno construido desde cero en Blender, enfocándose en densidad arquitectónica, tendido eléctrico aéreo, reflejos sobre pavimento húmedo e iluminación dramática con acentos de neón carmesí y anuncios holográficos.",
    "breakdown": [
      "Modelado arquitectónico modular y composición de perspectiva urbana en Blender.",
      "Desarrollo de materiales con rugosidad variada para simular charcos y reflejos nocturnos.",
      "Transición de iluminación desde clay render hasta atmósfera volumétrica final."
    ]
  },
  {
    "id": "p3d-env-02",
    "section": "3d-personal",
    "sectionLabel": "3D Personal",
    "title": "Santuario del Bosque & Cascada Estilizada",
    "category": "environments",
    "categoryLabel": "3D Personal • Environment",
    "year": "2026",
    "software": [
      "Blender"
    ],
    "thumbnail": "./assets/projects/personal-3d/bosque-fuente-estilizada.jpg",
    "video": "./assets/projects/personal-3d/85378.mp4",
    "palette": [
      "#3E8E41",
      "#36A9E1",
      "#6B5344",
      "#A4D65E",
      "#1F3A26"
    ],
    "description": "Diorama natural estilizado en Blender con esculturas monolíticas en forma de oso que vierten agua sobre un estanque cel-shaded, rodeado de vegetación densa y profundidad de campo cinematográfica.",
    "breakdown": [
      "Shaders procedurales estilizados para agua cáustica y caídas de espuma.",
      "Iluminación solar filtrada entre copas de árboles y desenfoque focal."
    ]
  },
  {
    "id": "p3d-char-03",
    "section": "3d-personal",
    "sectionLabel": "3D Personal",
    "title": "Personaje 3D: Sunset Rooftop (Modelado, Rig & Animación)",
    "category": "character-design",
    "categoryLabel": "3D Personal • Character",
    "year": "2026",
    "software": [
      "Blender"
    ],
    "thumbnail": "./assets/projects/personal-3d/personaje-atardecer-final.jpg",
    "video": "./assets/projects/personal-3d/16370.mp4",
    "palette": [
      "#3E4A7B",
      "#E08E6D",
      "#232433",
      "#A66E9E",
      "#F5C79B"
    ],
    "description": "Desarrollo completo de personaje estilizado en Blender —desde el bloqueado anatómico y ropa holgada hasta el esqueleto (rigging), pose y animación ambiental sentado en una azotea frente al atardecer.",
    "breakdown": [
      "Modelado completo de personaje, cabello y accesorios de escena (malteada y hamburguesa).",
      "Construcción de armature y pesos para animación de postura relajada.",
      "Composición atmosférica con cielo crepuscular e iluminación cálida."
    ]
  },
  {
    "id": "p3d-prop-04",
    "section": "3d-personal",
    "sectionLabel": "3D Personal",
    "title": "Gramófono Estilizado — Cel-Shading & Outline",
    "category": "3d-assets",
    "categoryLabel": "3D Personal • Toon Prop",
    "year": "2026",
    "software": [
      "Blender"
    ],
    "thumbnail": "./assets/projects/personal-3d/image-143.jpg",
    "gallery": [
      "./assets/projects/personal-3d/image-59.jpg",
      "./assets/projects/personal-3d/image-96.jpg",
      "./assets/projects/personal-3d/image-61.png",
      "./assets/projects/personal-3d/image-62.png",
      "./assets/projects/personal-3d/image-93.png"
    ],
    "palette": [
      "#D9822B",
      "#A8C6D6",
      "#D92B2B",
      "#1A1A1A",
      "#ECEFF1"
    ],
    "description": "Prop hero estilizado con renderizado no fotorrealista (NPR) en Blender, combinando pinceladas pictóricas en la bocina de latón, base celeste y delineado de tinta negra.",
    "breakdown": [
      "Modelado estilizado con silueta curva expresiva.",
      "Shader toon con sombras escalonadas y contorno tipo ilustración."
    ]
  },
  {
    "id": "p3d-prop-05",
    "section": "3d-personal",
    "sectionLabel": "3D Personal",
    "title": "Máscara Teatral",
    "category": "3d-assets",
    "categoryLabel": "3D Personal • Escultura 3D",
    "year": "2026",
    "software": [
      "Nomad Sculpt",
      "Blender"
    ],
    "thumbnail": "./assets/projects/personal-3d/mascara-teatral-3d.jpg",
    "palette": [
      "#E8C8A0",
      "#3E3BB5",
      "#1E8E9E",
      "#B8323A",
      "#D9A63A"
    ],
    "description": "Escultura 3D de una máscara teatral de porcelana con mejillas en espiral, creada en Nomad Sculpt.",
    "breakdown": [
      "Esculpido orgánico en Nomad Sculpt.",
      "Pintura de vértices y acabado de porcelana."
    ]
  },
  {
    "id": "p3d-prop-05b",
    "section": "3d-personal",
    "sectionLabel": "3D Personal",
    "title": "Llavero Coleccionable",
    "category": "3d-assets",
    "categoryLabel": "3D Personal • Escultura 3D",
    "year": "2026",
    "software": [
      "Nomad Sculpt",
      "Blender"
    ],
    "thumbnail": "./assets/projects/personal-3d/llavero-coleccionable.jpg",
    "palette": [
      "#E8C8A0",
      "#3E3BB5",
      "#1E8E9E",
      "#B8323A",
      "#D9A63A"
    ],
    "description": "Diseño de llavero coleccionable tipo designer toy con cadena metálica, esculpido y pintado en Nomad Sculpt.",
    "breakdown": [
      "Esculpido de formas tipo designer toy.",
      "Vertex painting y acabado metálico de la cadena."
    ]
  },
  {
    "id": "p3d-prop-05c",
    "section": "3d-personal",
    "sectionLabel": "3D Personal",
    "title": "Rifle Sci-Fi",
    "category": "3d-assets",
    "categoryLabel": "3D Personal • Hard-surface",
    "year": "2026",
    "software": [
      "Nomad Sculpt",
      "Blender"
    ],
    "thumbnail": "./assets/projects/personal-3d/rifle-scifi.jpg",
    "palette": [
      "#E8C8A0",
      "#3E3BB5",
      "#1E8E9E",
      "#B8323A",
      "#D9A63A"
    ],
    "description": "Prop hard-surface de rifle de ciencia ficción con acabado desgastado, desarrollado en Nomad Sculpt y Blender.",
    "breakdown": [
      "Modelado hard-surface.",
      "Pintura de desgaste y materiales metálicos."
    ]
  },
  {
    "id": "p3d-prop-06",
    "section": "3d-personal",
    "sectionLabel": "3D Personal",
    "title": "Candelabro Gótico",
    "category": "3d-assets",
    "categoryLabel": "3D Personal • Prop",
    "year": "2026",
    "software": [
      "Nomad Sculpt",
      "Blender"
    ],
    "thumbnail": "./assets/projects/personal-3d/IMG_0383.jpg",
    "palette": [
      "#5E636B",
      "#C97A3D",
      "#EFE6D5",
      "#3A3D42",
      "#8C4A4A"
    ],
    "description": "Candelabro estilizado de tres brazos con ojo central y cera derretida, diseñado como prop de fantasía oscura.",
    "breakdown": [
      "Formas biseladas y proporciones cartoon.",
      "Pintura de desgaste y detalles de cera."
    ]
  },
  {
    "id": "p3d-prop-06b",
    "section": "3d-personal",
    "sectionLabel": "3D Personal",
    "title": "Antorcha de Muro",
    "category": "3d-assets",
    "categoryLabel": "3D Personal • Prop",
    "year": "2026",
    "software": [
      "Nomad Sculpt",
      "Blender"
    ],
    "thumbnail": "./assets/projects/personal-3d/IMG_0384.jpg",
    "palette": [
      "#5E636B",
      "#C97A3D",
      "#EFE6D5",
      "#3A3D42",
      "#8C4A4A"
    ],
    "description": "Antorcha de pared construida con madera y hierro forjado, como prop ambiental de fantasía oscura.",
    "breakdown": [
      "Modelado de estructura de madera y hierro.",
      "Pintura de vetas y degradados cálidos."
    ]
  },
  {
    "id": "p3d-prop-06c",
    "section": "3d-personal",
    "sectionLabel": "3D Personal",
    "title": "Lápida de Piedra",
    "category": "3d-assets",
    "categoryLabel": "3D Personal • Prop",
    "year": "2026",
    "software": [
      "Nomad Sculpt",
      "Blender"
    ],
    "thumbnail": "./assets/projects/personal-3d/IMG_0385.jpg",
    "palette": [
      "#5E636B",
      "#C97A3D",
      "#EFE6D5",
      "#3A3D42",
      "#8C4A4A"
    ],
    "description": "Lápida de piedra grabada con una huella, diseñada como prop ambiental de fantasía oscura.",
    "breakdown": [
      "Modelado de silueta estilizada y grabado.",
      "Pintura de desgaste y degradados."
    ]
  }
];

window.apiService = new ApiService();