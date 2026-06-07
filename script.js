/* =========================================================
   CULTURA DIGITAL II · Estudio Interactivo
   script.js — JavaScript Vanilla (sin dependencias)
   ========================================================= */

/* ============================================================
   1) CONTENIDO ACADÉMICO
   ============================================================ */
const DATA = {
  units: [
    /* ===================== UNIDAD I ===================== */
    {
      id: 1,
      tag: "Unidad I",
      title: "Navegando la Nueva-Era Educativa",
      desc: "Herramientas, ecosistema digital, IA, netiqueta y trabajo colaborativo.",
      icon: "🚀",
      grad: "linear-gradient(135deg,#2f80ed,#56ccf2)",
      color: "#2f80ed",
      topics: [
        {
          id: "u1t1", name: "Herramientas digitales",
          def: "Son aplicaciones, programas y recursos en línea que facilitan tareas como comunicar, crear, organizar o aprender en entornos digitales.",
          key: ["Pueden ser de productividad, comunicación, creación o almacenamiento", "Muchas funcionan en la nube y se acceden desde el navegador", "Aumentan la eficiencia y el alcance del trabajo"],
          ex: ["Procesadores de texto y hojas de cálculo", "Plataformas de videollamada como Meet o Zoom", "Gestores de tareas como Trello"],
          cards: [
            { f: "¿Qué es una herramienta digital?", b: "Aplicación o recurso en línea que facilita tareas como comunicar, crear u organizar información." },
            { f: "Menciona tres tipos de herramientas digitales", b: "Productividad, comunicación y creación de contenido." }
          ]
        },
        {
          id: "u1t2", name: "Hardware y software",
          def: "El hardware es la parte física y tangible de un equipo de cómputo; el software es el conjunto de programas e instrucciones que le dicen al hardware qué hacer.",
          key: ["Hardware = componentes físicos (teclado, CPU, RAM)", "Software = programas e instrucciones (intangible)", "El software puede ser de sistema (S.O.) o de aplicación"],
          ex: ["Hardware: monitor, ratón, disco duro, procesador", "Software de sistema: Windows, Android, Linux", "Software de aplicación: navegador, editor de fotos"],
          cards: [
            { f: "Diferencia entre hardware y software", b: "Hardware es lo físico/tangible; software son los programas e instrucciones (intangible)." },
            { f: "¿Qué tipo de software es Windows?", b: "Software de sistema (sistema operativo)." }
          ]
        },
        {
          id: "u1t3", name: "Ecosistema digital",
          def: "Conjunto interconectado de dispositivos, plataformas, servicios y usuarios que interactúan e intercambian información dentro del entorno digital.",
          key: ["Incluye dispositivos, redes, plataformas y personas", "Los elementos se conectan e influyen entre sí", "Permite que datos y servicios fluyan entre aplicaciones"],
          ex: ["El ecosistema de Google: Gmail, Drive, Docs y Android", "Una smart home con celular, foco y bocina conectados", "Redes sociales enlazadas a tiendas en línea"],
          cards: [
            { f: "¿Qué es un ecosistema digital?", b: "Red interconectada de dispositivos, plataformas, servicios y usuarios que intercambian información." },
            { f: "Da un ejemplo de ecosistema digital", b: "El conjunto de servicios de Google (Gmail, Drive, Docs, Android) que trabajan juntos." }
          ]
        },
        {
          id: "u1t4", name: "Literacidad digital",
          def: "Capacidad de buscar, evaluar, usar, crear y comunicar información de forma crítica, segura y responsable mediante tecnologías digitales.",
          key: ["Va más allá de saber usar dispositivos", "Implica pensamiento crítico ante la información", "Incluye seguridad, ética y ciudadanía digital"],
          ex: ["Identificar si una noticia es falsa antes de compartirla", "Citar fuentes al hacer un trabajo escolar", "Configurar la privacidad de tus redes sociales"],
          cards: [
            { f: "¿Qué es la literacidad digital?", b: "Capacidad de buscar, evaluar, crear y comunicar información de forma crítica y responsable con tecnología." },
            { f: "¿Solo es saber usar dispositivos?", b: "No: incluye pensamiento crítico, seguridad y ética digital." }
          ]
        },
        {
          id: "u1t5", name: "TICCAD",
          def: "Tecnologías de la Información, la Comunicación, el Conocimiento y el Aprendizaje Digital. Amplían las TIC al integrar el aprendizaje y la construcción de conocimiento.",
          key: ["Evolución de las TIC y TAC", "Enfocadas en aprender y generar conocimiento", "Promueven un uso reflexivo y educativo de la tecnología"],
          ex: ["Usar IA para resolver dudas de estudio", "Plataformas educativas que adaptan el contenido", "Comunidades en línea para aprender en colaboración"],
          cards: [
            { f: "¿Qué significan las siglas TICCAD?", b: "Tecnologías de la Información, Comunicación, Conocimiento y Aprendizaje Digital." },
            { f: "¿Qué agregan las TICCAD frente a las TIC?", b: "El enfoque en el conocimiento y el aprendizaje digital." }
          ]
        },
        {
          id: "u1t6", name: "Trabajo colaborativo",
          def: "Forma de trabajo en la que varias personas cooperan, comparten responsabilidades y construyen un producto en común usando herramientas digitales.",
          key: ["Se basa en comunicación y metas compartidas", "Las herramientas en la nube permiten edición simultánea", "Cada integrante aporta y asume responsabilidades"],
          ex: ["Editar un documento al mismo tiempo en Google Docs", "Organizar tareas de equipo en un tablero compartido", "Una lluvia de ideas en una pizarra digital colaborativa"],
          cards: [
            { f: "¿Qué es el trabajo colaborativo digital?", b: "Cooperar y construir un producto común usando herramientas digitales compartidas." },
            { f: "Ventaja clave de la nube para colaborar", b: "Permite que varias personas editen un mismo archivo en tiempo real." }
          ]
        },
        {
          id: "u1t7", name: "Google Workspace",
          def: "Conjunto de herramientas de productividad y colaboración en la nube de Google, que incluye correo, documentos, almacenamiento y videollamadas.",
          key: ["Funciona en la nube y en tiempo real", "Integra varias apps en una misma cuenta", "Permite compartir y dar permisos de edición"],
          ex: ["Gmail, Google Docs, Sheets y Slides", "Google Drive para almacenar archivos", "Google Meet para videoconferencias"],
          cards: [
            { f: "¿Qué es Google Workspace?", b: "Suite de herramientas de productividad y colaboración en la nube de Google." },
            { f: "Nombra tres apps de Google Workspace", b: "Gmail, Google Docs y Google Drive (también Sheets, Slides, Meet)." }
          ]
        },
        {
          id: "u1t8", name: "Inteligencia Artificial",
          def: "Rama de la tecnología que crea sistemas capaces de realizar tareas que normalmente requieren inteligencia humana, como aprender, razonar o reconocer patrones.",
          key: ["Aprende a partir de grandes cantidades de datos", "Existe IA para texto, imágenes, voz y más", "Puede tener sesgos y requiere uso ético"],
          ex: ["Asistentes virtuales como Siri o Alexa", "Chatbots que generan texto", "Recomendaciones de videos o música"],
          cards: [
            { f: "¿Qué es la Inteligencia Artificial?", b: "Tecnología que crea sistemas capaces de realizar tareas propias de la inteligencia humana." },
            { f: "¿Cómo 'aprende' una IA?", b: "Analizando grandes cantidades de datos para reconocer patrones." }
          ]
        },
        {
          id: "u1t9", name: "Netiqueta",
          def: "Conjunto de normas de comportamiento y buenos modales para comunicarse de forma respetuosa y adecuada en entornos digitales.",
          key: ["Promueve el respeto en la comunicación en línea", "Evita el spam, mayúsculas excesivas y mensajes ofensivos", "Cuida el tono y el contexto al escribir"],
          ex: ["Saludar y usar lenguaje cortés en correos", "No escribir TODO EN MAYÚSCULAS (equivale a gritar)", "Revisar antes de enviar y respetar opiniones distintas"],
          cards: [
            { f: "¿Qué es la netiqueta?", b: "Normas de buen comportamiento para comunicarse con respeto en entornos digitales." },
            { f: "¿Qué significa escribir en MAYÚSCULAS?", b: "En internet equivale a gritar; rompe la netiqueta." }
          ]
        },
        {
          id: "u1t10", name: "Tecnologías emergentes",
          def: "Innovaciones tecnológicas recientes y en desarrollo que tienen potencial de transformar la sociedad, la economía y la forma de vivir.",
          key: ["Están en crecimiento o adopción reciente", "Pueden cambiar industrias completas", "Incluyen IA, IoT, realidad virtual, blockchain, etc."],
          ex: ["Realidad virtual y aumentada", "Internet de las Cosas (IoT)", "Impresión 3D y blockchain"],
          cards: [
            { f: "¿Qué son las tecnologías emergentes?", b: "Innovaciones recientes con potencial de transformar la sociedad y la economía." },
            { f: "Menciona dos tecnologías emergentes", b: "Realidad virtual e Internet de las Cosas (IoT); también blockchain o IA." }
          ]
        }
      ],
      questions: [
        { q: "¿Qué es el hardware de una computadora?", o: ["Los programas instalados", "La parte física y tangible", "Los archivos del usuario", "La conexión a internet"], a: 1, e: "El hardware son los componentes físicos como el teclado, la CPU o la memoria." },
        { q: "Windows, Android y Linux son ejemplos de:", o: ["Hardware", "Software de aplicación", "Software de sistema (S.O.)", "Periféricos"], a: 2, e: "Son sistemas operativos, es decir, software de sistema." },
        { q: "La literacidad digital implica principalmente:", o: ["Saber escribir rápido", "Tener el último celular", "Usar información de forma crítica y responsable", "Jugar videojuegos"], a: 2, e: "Es la capacidad de buscar, evaluar y usar la información de manera crítica y segura." },
        { q: "Las siglas TICCAD incluyen el Conocimiento y el:", o: ["Comercio Digital", "Aprendizaje Digital", "Almacenamiento Digital", "Acceso Digital"], a: 1, e: "TICCAD: Información, Comunicación, Conocimiento y Aprendizaje Digital." },
        { q: "Editar un documento simultáneamente con tu equipo es un ejemplo de:", o: ["Trabajo individual", "Trabajo colaborativo", "Software de sistema", "Hardware"], a: 1, e: "Varias personas construyen un producto común en tiempo real." },
        { q: "¿Cuál de estas apps pertenece a Google Workspace?", o: ["Photoshop", "Google Docs", "Excel de Microsoft", "Canva"], a: 1, e: "Google Docs es parte de la suite Google Workspace." },
        { q: "Una IA aprende principalmente a partir de:", o: ["Adivinanzas", "Grandes cantidades de datos", "El reloj del sistema", "La velocidad de internet"], a: 1, e: "Analiza datos para reconocer patrones y mejorar sus respuestas." },
        { q: "Escribir TODO EN MAYÚSCULAS en un mensaje se interpreta como:", o: ["Ser amable", "Gritar (mala netiqueta)", "Buena ortografía", "Un saludo formal"], a: 1, e: "En internet las mayúsculas equivalen a gritar y rompen la netiqueta." },
        { q: "El Internet de las Cosas (IoT) se considera una:", o: ["Tecnología obsoleta", "Tecnología emergente", "Red social", "Marca comercial"], a: 1, e: "El IoT es una tecnología emergente que conecta objetos a internet." },
        { q: "El conjunto interconectado de dispositivos, plataformas y usuarios se llama:", o: ["Disco duro", "Ecosistema digital", "Netiqueta", "Hardware"], a: 1, e: "Es la definición de ecosistema digital." },
        { q: "Google Meet y Zoom son herramientas digitales de:", o: ["Almacenamiento", "Comunicación / videollamadas", "Diseño gráfico", "Programación"], a: 1, e: "Sirven para comunicarse mediante videoconferencias." },
        { q: "El software de aplicación sirve para:", o: ["Controlar el hardware básico", "Realizar tareas específicas del usuario", "Encender la computadora", "Almacenar electricidad"], a: 1, e: "Como navegadores o editores; el software de sistema controla el equipo." }
      ]
    },

    /* ===================== UNIDAD II ===================== */
    {
      id: 2,
      tag: "Unidad II",
      title: "Explora y Crea en el Mundo Digital",
      desc: "Color, imágenes, diseño, herramientas creativas y fundamentos de la web.",
      icon: "🎨",
      grad: "linear-gradient(135deg,#eb5757,#f2994a)",
      color: "#eb5757",
      topics: [
        {
          id: "u2t1", name: "Teoría del color",
          def: "Estudio de cómo se forman, combinan y relacionan los colores, y de cómo se perciben para crear armonía visual.",
          key: ["Colores primarios, secundarios y terciarios", "El círculo cromático organiza los colores", "Combinaciones: complementarias, análogas, triádicas"],
          ex: ["Mezclar azul y amarillo para obtener verde", "Usar colores complementarios para contraste", "Una paleta análoga para armonía suave"],
          cards: [
            { f: "¿Qué estudia la teoría del color?", b: "Cómo se forman, combinan y perciben los colores para lograr armonía visual." },
            { f: "¿Qué herramienta organiza los colores?", b: "El círculo cromático." }
          ]
        },
        {
          id: "u2t2", name: "Psicología del color",
          def: "Estudio de cómo los colores influyen en las emociones, percepciones y comportamientos de las personas.",
          key: ["Cada color transmite sensaciones distintas", "Se usa en publicidad y branding", "El significado puede variar según la cultura"],
          ex: ["El rojo transmite energía o urgencia", "El azul transmite confianza y calma", "El verde se asocia con naturaleza y salud"],
          cards: [
            { f: "¿Qué estudia la psicología del color?", b: "Cómo los colores influyen en las emociones y el comportamiento de las personas." },
            { f: "¿Qué suele transmitir el color azul?", b: "Confianza, calma y seriedad." }
          ]
        },
        {
          id: "u2t3", name: "RGB y CMYK",
          def: "RGB es un modelo de color aditivo (luz) usado en pantallas; CMYK es un modelo sustractivo (tinta) usado en impresión.",
          key: ["RGB = Red, Green, Blue (pantallas)", "CMYK = Cyan, Magenta, Yellow, Black (impresión)", "RGB suma luz; CMYK resta luz reflejada"],
          ex: ["Diseñar para web/redes → RGB", "Imprimir un cartel o folleto → CMYK", "Las pantallas de TV y celular usan RGB"],
          cards: [
            { f: "¿Para qué se usa el modelo RGB?", b: "Para pantallas; es un modelo aditivo basado en luz (Rojo, Verde, Azul)." },
            { f: "¿Para qué se usa el modelo CMYK?", b: "Para impresión; es sustractivo (Cian, Magenta, Amarillo, Negro)." }
          ]
        },
        {
          id: "u2t4", name: "Imágenes raster y vectoriales",
          def: "Las imágenes raster se forman con píxeles y pierden calidad al ampliarse; las vectoriales se forman con fórmulas matemáticas y escalan sin perder calidad.",
          key: ["Raster: píxeles (JPG, PNG); se pixelan al ampliar", "Vectorial: líneas y curvas (SVG, AI); escalan sin perder nitidez", "Las fotos son raster; los logos suelen ser vectoriales"],
          ex: ["Una fotografía es una imagen raster", "Un logotipo en SVG es vectorial", "Ampliar un JPG muestra píxeles cuadrados"],
          cards: [
            { f: "¿Qué forma una imagen raster?", b: "Píxeles; pierde calidad al ampliarse (JPG, PNG)." },
            { f: "Ventaja de una imagen vectorial", b: "Escala a cualquier tamaño sin perder calidad (SVG, AI)." }
          ]
        },
        {
          id: "u2t5", name: "Metodología del diseño",
          def: "Proceso ordenado de etapas que se siguen para resolver un problema de diseño, desde la investigación hasta la entrega final.",
          key: ["Suele incluir: investigar, idear, prototipar y evaluar", "Parte de un problema o necesidad", "Ayuda a crear soluciones efectivas y centradas en el usuario"],
          ex: ["Definir el objetivo antes de diseñar un cartel", "Hacer bocetos o prototipos previos", "Probar el diseño con usuarios y corregir"],
          cards: [
            { f: "¿Qué es la metodología del diseño?", b: "Proceso ordenado de etapas para resolver un problema de diseño." },
            { f: "Menciona una etapa de la metodología del diseño", b: "Investigar, idear, prototipar o evaluar." }
          ]
        },
        {
          id: "u2t6", name: "Canva",
          def: "Herramienta de diseño gráfico en línea, fácil de usar, basada en plantillas para crear publicaciones, carteles, presentaciones y más.",
          key: ["Funciona en el navegador y es muy intuitiva", "Ofrece plantillas listas para editar", "Ideal para principiantes y redes sociales"],
          ex: ["Crear un post para Instagram con plantilla", "Diseñar una presentación escolar", "Hacer un cartel de evento"],
          cards: [
            { f: "¿Qué es Canva?", b: "Herramienta de diseño en línea basada en plantillas, fácil de usar." },
            { f: "¿Para qué es ideal Canva?", b: "Para crear diseños rápidos como posts, carteles o presentaciones, especialmente para principiantes." }
          ]
        },
        {
          id: "u2t7", name: "Figma",
          def: "Herramienta de diseño de interfaces (UI/UX) y prototipos que funciona en la nube y permite colaboración en tiempo real.",
          key: ["Especializada en diseño de interfaces y prototipos", "Permite colaborar en tiempo real", "Trabaja con vectores y componentes reutilizables"],
          ex: ["Diseñar la pantalla de una app", "Crear un prototipo navegable de un sitio web", "Trabajar en equipo sobre el mismo diseño"],
          cards: [
            { f: "¿Para qué se usa Figma?", b: "Para diseñar interfaces (UI/UX) y prototipos, con colaboración en la nube." },
            { f: "Diferencia clave de Figma frente a Canva", b: "Figma se especializa en interfaces y prototipos; Canva en diseños gráficos con plantillas." }
          ]
        },
        {
          id: "u2t8", name: "Photoshop",
          def: "Software profesional de edición y retoque de imágenes raster desarrollado por Adobe, usado para fotografía y diseño digital.",
          key: ["Especializado en edición de imágenes raster", "Trabaja con capas, máscaras y filtros", "Estándar profesional en retoque fotográfico"],
          ex: ["Retocar una fotografía", "Quitar fondo de una imagen", "Combinar varias fotos con capas"],
          cards: [
            { f: "¿Qué es Photoshop?", b: "Software profesional de Adobe para editar y retocar imágenes raster." },
            { f: "¿Con qué elemento clave trabaja Photoshop?", b: "Con capas (también máscaras y filtros)." }
          ]
        },
        {
          id: "u2t9", name: "Sitios web",
          def: "Conjunto de páginas web relacionadas y accesibles desde una misma dirección (dominio) a través de internet.",
          key: ["Se construyen con HTML, CSS y JavaScript", "Se alojan en un servidor (hosting)", "Pueden ser estáticos o dinámicos"],
          ex: ["Una tienda en línea", "El portal de una escuela", "Un blog personal"],
          cards: [
            { f: "¿Qué es un sitio web?", b: "Conjunto de páginas relacionadas accesibles desde una misma dirección en internet." },
            { f: "¿Con qué lenguajes se construye un sitio web?", b: "HTML, CSS y JavaScript." }
          ]
        },
        {
          id: "u2t10", name: "Hosting",
          def: "Servicio de alojamiento que guarda los archivos de un sitio web en un servidor para que estén disponibles en internet las 24 horas.",
          key: ["Es el 'lugar' donde viven los archivos del sitio", "Lo proporciona un servidor conectado a internet", "Puede ser gratuito o de pago"],
          ex: ["GitHub Pages, Netlify o Vercel", "Servicios como Hostinger o GoDaddy", "Servidores en la nube de Google o Amazon"],
          cards: [
            { f: "¿Qué es el hosting?", b: "Servicio que aloja los archivos de un sitio web en un servidor para que estén en internet." },
            { f: "Menciona un servicio de hosting", b: "GitHub Pages, Netlify o Vercel (también Hostinger, etc.)." }
          ]
        },
        {
          id: "u2t11", name: "Dominio",
          def: "Nombre único y fácil de recordar que identifica y permite acceder a un sitio web (por ejemplo, www.ejemplo.com).",
          key: ["Es la dirección 'amigable' del sitio", "Reemplaza a la dirección IP numérica", "Tiene extensiones como .com, .mx, .org, .edu"],
          ex: ["google.com", "gob.mx", "wikipedia.org"],
          cards: [
            { f: "¿Qué es un dominio?", b: "Nombre único que identifica y da acceso a un sitio web (ej. ejemplo.com)." },
            { f: "Diferencia entre dominio y hosting", b: "El dominio es la dirección/nombre; el hosting es donde se alojan los archivos." }
          ]
        },
        {
          id: "u2t12", name: "HTML",
          def: "Lenguaje de marcado (HyperText Markup Language) que estructura el contenido de las páginas web mediante etiquetas.",
          key: ["Define la estructura, no el diseño (eso es CSS)", "Usa etiquetas, generalmente de apertura y cierre", "Es la base de toda página web"],
          ex: ["<p> para párrafos", "<h1> para títulos", "<a> para enlaces"],
          cards: [
            { f: "¿Qué significa HTML?", b: "HyperText Markup Language: lenguaje de marcado para estructurar páginas web." },
            { f: "¿HTML define el diseño o la estructura?", b: "La estructura del contenido; el diseño lo da el CSS." }
          ]
        },
        {
          id: "u2t13", name: "Etiquetas H1, P, IMG y A",
          def: "Etiquetas básicas de HTML: <h1> para títulos principales, <p> para párrafos, <img> para insertar imágenes y <a> para crear enlaces.",
          key: ["<h1>: título o encabezado principal", "<p>: párrafo de texto", "<img>: inserta una imagen (etiqueta vacía, usa src)", "<a>: crea un enlace (usa href)"],
          ex: ["<h1>Bienvenido</h1>", "<p>Esto es un párrafo</p>", "<a href=\"https://...\">Ir al sitio</a>"],
          cards: [
            { f: "¿Para qué sirve la etiqueta <a>?", b: "Para crear un enlace (hipervínculo) usando el atributo href." },
            { f: "¿Qué etiqueta inserta una imagen?", b: "<img>, usando el atributo src para indicar la ruta." }
          ]
        }
      ],
      questions: [
        { q: "El modelo de color RGB se utiliza principalmente para:", o: ["Impresión en papel", "Pantallas digitales", "Pintura al óleo", "Documentos de texto"], a: 1, e: "RGB es aditivo (luz) y se usa en pantallas." },
        { q: "El modelo CMYK es ideal para:", o: ["Diseños web", "Impresión", "Videojuegos", "Audio"], a: 1, e: "CMYK es sustractivo (tinta) y se usa en impresión." },
        { q: "Una imagen que se pixela al ampliarse es de tipo:", o: ["Vectorial", "Raster", "SVG", "Tridimensional"], a: 1, e: "Las imágenes raster están hechas de píxeles." },
        { q: "Un logotipo que escala sin perder calidad suele ser:", o: ["Raster", "JPG", "Vectorial", "PNG"], a: 2, e: "Los vectores usan fórmulas matemáticas y escalan sin pixelarse." },
        { q: "La herramienta de diseño en línea basada en plantillas es:", o: ["Photoshop", "Canva", "Figma", "Visual Studio"], a: 1, e: "Canva es intuitiva y trabaja con plantillas." },
        { q: "Figma está especializada en:", o: ["Retoque fotográfico", "Diseño de interfaces y prototipos", "Edición de video", "Hojas de cálculo"], a: 1, e: "Figma se enfoca en UI/UX y prototipos colaborativos." },
        { q: "El software profesional para retoque de imágenes raster es:", o: ["Canva", "Photoshop", "Word", "HTML"], a: 1, e: "Photoshop, de Adobe, es estándar en edición de imágenes." },
        { q: "El servicio que aloja los archivos de un sitio web se llama:", o: ["Dominio", "Hosting", "Navegador", "Pixel"], a: 1, e: "El hosting guarda los archivos en un servidor." },
        { q: "google.com es un ejemplo de:", o: ["Hosting", "Dominio", "Etiqueta HTML", "Pixel"], a: 1, e: "Es el nombre que identifica al sitio: un dominio." },
        { q: "HTML sirve para:", o: ["Dar color y estilo", "Estructurar el contenido de una página", "Editar fotos", "Crear bases de datos"], a: 1, e: "HTML estructura el contenido; el estilo lo da CSS." },
        { q: "¿Qué etiqueta HTML crea un enlace?", o: ["<p>", "<img>", "<a>", "<h1>"], a: 2, e: "La etiqueta <a> con el atributo href crea hipervínculos." },
        { q: "El color rojo en la psicología del color suele transmitir:", o: ["Calma y frío", "Energía o urgencia", "Tristeza", "Neutralidad"], a: 1, e: "El rojo se asocia con energía, pasión o urgencia." }
      ]
    },

    /* ===================== UNIDAD III ===================== */
    {
      id: 3,
      tag: "Unidad III",
      title: "Descubriendo el Universo Digital",
      desc: "Investigación, fuentes, formularios, gráficos y uso responsable de la IA.",
      icon: "🔭",
      grad: "linear-gradient(135deg,#27ae60,#6fcf97)",
      color: "#27ae60",
      topics: [
        {
          id: "u3t1", name: "Investigación online",
          def: "Proceso de buscar, seleccionar y analizar información en internet de manera organizada para responder una pregunta o resolver un problema.",
          key: ["Requiere definir bien qué se busca", "Usa buscadores, operadores y palabras clave", "Implica verificar y comparar fuentes"],
          ex: ["Buscar con palabras clave precisas", "Usar comillas para frases exactas en Google", "Comparar varios sitios antes de concluir"],
          cards: [
            { f: "¿Qué es la investigación online?", b: "Buscar, seleccionar y analizar información en internet de forma organizada y crítica." },
            { f: "¿Para qué sirven las comillas en un buscador?", b: "Para buscar una frase exacta." }
          ]
        },
        {
          id: "u3t2", name: "Fuentes confiables",
          def: "Sitios o documentos cuya información es verificable, actualizada y respaldada por autores o instituciones reconocidas.",
          key: ["Tienen autor, fecha y respaldo identificables", "Provienen de instituciones serias (.gob, .edu)", "Se debe verificar la información en varias fuentes"],
          ex: ["Páginas de universidades o gobiernos", "Artículos científicos revisados", "Enciclopedias y medios reconocidos"],
          cards: [
            { f: "¿Cómo identificar una fuente confiable?", b: "Tiene autor, fecha, respaldo institucional y la información es verificable." },
            { f: "¿Qué extensiones suelen indicar fuentes serias?", b: ".gob (gobierno) y .edu (educativas)." }
          ]
        },
        {
          id: "u3t3", name: "Google Forms",
          def: "Herramienta gratuita de Google para crear formularios, encuestas y cuestionarios en línea que recopilan respuestas automáticamente.",
          key: ["Permite crear encuestas y cuestionarios", "Recopila y organiza respuestas de forma automática", "Genera gráficos y resúmenes de los resultados"],
          ex: ["Encuesta de opinión para un proyecto", "Cuestionario de examen autoevaluable", "Formulario de registro a un evento"],
          cards: [
            { f: "¿Qué es Google Forms?", b: "Herramienta de Google para crear formularios y encuestas que recopilan respuestas en línea." },
            { f: "¿Qué genera automáticamente Google Forms con las respuestas?", b: "Resúmenes y gráficos de los resultados." }
          ]
        },
        {
          id: "u3t4", name: "Encuestas digitales",
          def: "Cuestionarios aplicados a través de medios digitales para recopilar opiniones o datos de un grupo de personas.",
          key: ["Permiten recopilar datos de muchas personas rápidamente", "Pueden ser anónimas", "Sus resultados se analizan con gráficos y estadísticas"],
          ex: ["Encuesta de satisfacción en línea", "Sondeo de opinión en redes", "Formulario para una investigación escolar"],
          cards: [
            { f: "¿Qué es una encuesta digital?", b: "Cuestionario aplicado por medios digitales para recopilar opiniones o datos." },
            { f: "Ventaja de las encuestas digitales", b: "Recopilan datos de muchas personas de forma rápida y, a veces, anónima." }
          ]
        },
        {
          id: "u3t5", name: "Tipos de preguntas",
          def: "Formas en que se plantean las preguntas de una encuesta; pueden ser abiertas (respuesta libre) o cerradas (opciones predefinidas).",
          key: ["Abiertas: respuesta libre del usuario", "Cerradas: opción múltiple, casillas, escala", "Cada tipo se analiza de forma distinta"],
          ex: ["Opción múltiple (elige una)", "Casillas de verificación (varias)", "Escala lineal del 1 al 5"],
          cards: [
            { f: "Diferencia entre pregunta abierta y cerrada", b: "La abierta permite respuesta libre; la cerrada ofrece opciones predefinidas." },
            { f: "Da un ejemplo de pregunta cerrada", b: "Opción múltiple, casillas de verificación o escala lineal." }
          ]
        },
        {
          id: "u3t6", name: "Gráficos de barras",
          def: "Representación gráfica que usa barras de distinta longitud para comparar cantidades entre categorías.",
          key: ["Compara categorías o grupos", "La longitud de la barra representa la cantidad", "Pueden ser verticales u horizontales"],
          ex: ["Comparar ventas por mes", "Mostrar votos por candidato", "Número de alumnos por carrera"],
          cards: [
            { f: "¿Para qué sirve un gráfico de barras?", b: "Para comparar cantidades entre distintas categorías." },
            { f: "¿Qué representa la longitud de cada barra?", b: "La cantidad o valor de esa categoría." }
          ]
        },
        {
          id: "u3t7", name: "Gráficos de pastel",
          def: "Gráfico circular dividido en porciones que representan la proporción de cada parte respecto a un total.",
          key: ["Muestra proporciones o porcentajes de un todo", "Cada rebanada es una parte del 100%", "Ideal para pocas categorías"],
          ex: ["Distribución de un presupuesto", "Porcentaje de respuestas en una encuesta", "Proporción de géneros en un grupo"],
          cards: [
            { f: "¿Qué muestra un gráfico de pastel?", b: "La proporción o porcentaje de cada parte respecto a un total." },
            { f: "¿Cuándo conviene usar un gráfico de pastel?", b: "Cuando hay pocas categorías y se quieren mostrar porcentajes de un todo." }
          ]
        },
        {
          id: "u3t8", name: "Gráficos de dispersión",
          def: "Gráfico que usa puntos en ejes X e Y para mostrar la relación o correlación entre dos variables.",
          key: ["Relaciona dos variables numéricas", "Cada punto es una observación (X, Y)", "Ayuda a detectar tendencias o correlaciones"],
          ex: ["Relación entre horas de estudio y calificación", "Estatura vs. peso de un grupo", "Temperatura vs. ventas de helado"],
          cards: [
            { f: "¿Qué muestra un gráfico de dispersión?", b: "La relación o correlación entre dos variables numéricas (ejes X e Y)." },
            { f: "¿Qué representa cada punto en un gráfico de dispersión?", b: "Una observación con sus valores de X y Y." }
          ]
        },
        {
          id: "u3t9", name: "IA para la investigación",
          def: "Uso de herramientas de inteligencia artificial para apoyar la búsqueda, organización, resumen y análisis de información.",
          key: ["Acelera la búsqueda y el resumen de información", "Puede ayudar a generar ideas y borradores", "Sus resultados deben verificarse siempre"],
          ex: ["Resumir un texto largo con IA", "Generar preguntas para una encuesta", "Organizar ideas en un esquema"],
          cards: [
            { f: "¿Cómo apoya la IA en una investigación?", b: "Ayudando a buscar, resumir, organizar y analizar información más rápido." },
            { f: "¿Qué hay que hacer siempre con los resultados de la IA?", b: "Verificarlos en fuentes confiables." }
          ]
        },
        {
          id: "u3t10", name: "Uso responsable de la IA",
          def: "Empleo ético, crítico y honesto de la inteligencia artificial, verificando la información y dando crédito a las fuentes.",
          key: ["Verificar la información que entrega la IA", "Reconocer su uso y no presentarla como propia sin revisar", "Cuidar la privacidad y evitar usos dañinos"],
          ex: ["Citar o aclarar cuando usaste IA", "Revisar datos antes de confiar en ellos", "No compartir información personal sensible"],
          cards: [
            { f: "¿Qué implica el uso responsable de la IA?", b: "Usarla de forma ética, verificar la información y dar crédito a las fuentes." },
            { f: "¿Por qué hay que verificar lo que dice la IA?", b: "Porque puede cometer errores o 'alucinar' datos falsos." }
          ]
        }
      ],
      questions: [
        { q: "Al investigar en línea, usar comillas \"\" sirve para:", o: ["Cambiar el idioma", "Buscar una frase exacta", "Borrar resultados", "Aumentar la velocidad"], a: 1, e: "Las comillas buscan la frase exactamente como se escribió." },
        { q: "Una fuente confiable normalmente tiene:", o: ["Solo imágenes", "Autor, fecha y respaldo identificables", "Muchos anuncios", "Errores de ortografía"], a: 1, e: "La confiabilidad se basa en autor, fecha y respaldo institucional." },
        { q: "Una extensión típica de fuentes educativas o de gobierno es:", o: [".com", ".edu o .gob", ".xyz", ".net"], a: 1, e: ".edu (educación) y .gob (gobierno) suelen ser más confiables." },
        { q: "Google Forms se usa principalmente para:", o: ["Editar fotos", "Crear formularios y encuestas", "Programar videojuegos", "Diseñar logos"], a: 1, e: "Permite crear formularios y recopilar respuestas en línea." },
        { q: "Una pregunta abierta se caracteriza por:", o: ["Tener opciones fijas", "Permitir respuesta libre", "Ser siempre numérica", "No tener respuesta"], a: 1, e: "Las preguntas abiertas permiten una respuesta libre del usuario." },
        { q: "Para comparar cantidades entre categorías se usa un gráfico de:", o: ["Pastel", "Barras", "Dispersión", "Línea de tiempo"], a: 1, e: "Las barras comparan cantidades entre categorías." },
        { q: "Para mostrar porcentajes de un total conviene un gráfico de:", o: ["Barras", "Pastel", "Dispersión", "Tabla"], a: 1, e: "El gráfico de pastel muestra proporciones de un todo." },
        { q: "Para ver la relación entre dos variables se usa un gráfico de:", o: ["Pastel", "Dispersión", "Barras", "Columnas"], a: 1, e: "El gráfico de dispersión relaciona dos variables con puntos." },
        { q: "Un buen uso de la IA en la investigación incluye:", o: ["Copiar sin leer", "Verificar siempre la información", "Ocultar las fuentes", "Confiar ciegamente"], a: 1, e: "La información de la IA debe verificarse en fuentes confiables." },
        { q: "El uso responsable de la IA implica:", o: ["Presentarla como propia sin revisar", "Usarla de forma ética y verificar datos", "Compartir datos personales", "Evitar dar crédito"], a: 1, e: "Implica ética, verificación y dar crédito a las fuentes." },
        { q: "Cada punto en un gráfico de dispersión representa:", o: ["Un porcentaje", "Una observación con valores X e Y", "Una categoría", "Un color"], a: 1, e: "Cada punto cruza un valor de X con uno de Y." },
        { q: "Una encuesta digital permite principalmente:", o: ["Editar videos", "Recopilar opiniones o datos rápidamente", "Imprimir carteles", "Crear dominios"], a: 1, e: "Sirven para recopilar datos de muchas personas de forma ágil." }
      ]
    }
  ],

  /* Definición de insignias */
  badges: [
    { id: "first_step", ico: "👣", name: "Primer paso", desc: "Abre tu primer resumen" },
    { id: "reader", ico: "📚", name: "Lector ávido", desc: "Completa 10 temas" },
    { id: "scholar", ico: "🧠", name: "Erudito", desc: "Completa todos los temas" },
    { id: "first_quiz", ico: "🎯", name: "Primer quiz", desc: "Termina un quiz" },
    { id: "perfect", ico: "💯", name: "Puntaje perfecto", desc: "100% en un quiz" },
    { id: "all_quiz", ico: "🏅", name: "Triple corona", desc: "Aprueba los 3 quizzes" },
    { id: "exam_pass", ico: "🎓", name: "Examen superado", desc: "Aprueba el examen general" },
    { id: "level5", ico: "⭐", name: "Estrella", desc: "Alcanza el nivel 5" },
    { id: "level10", ico: "👑", name: "Leyenda digital", desc: "Alcanza el nivel 10" }
  ]
};

/* ============================================================
   2) ESTADO + PERSISTENCIA (LocalStorage)
   ============================================================ */
const STORE_KEY = "cd2_progreso_v1";
const defaultState = () => ({
  points: 0,
  completedTopics: [],   // ids de temas vistos/completados
  quizScores: {},        // { "1": 8, "2": 10, ... } mejor puntaje por unidad
  examScores: [],        // historial de exámenes [{score, total, date}]
  badges: [],            // ids de insignias desbloqueadas
  theme: "light"
});

let state = loadState();

function loadState(){
  try{
    const raw = localStorage.getItem(STORE_KEY);
    if(!raw) return defaultState();
    return Object.assign(defaultState(), JSON.parse(raw));
  }catch(e){ return defaultState(); }
}
function saveState(){
  try{ localStorage.setItem(STORE_KEY, JSON.stringify(state)); }catch(e){}
}

/* ============================================================
   3) GAMIFICACIÓN: niveles, puntos, insignias
   ============================================================ */
const POINTS_PER_LEVEL = 120;
function levelFromPoints(p){ return Math.floor(p / POINTS_PER_LEVEL) + 1; }
function levelProgress(p){ return (p % POINTS_PER_LEVEL) / POINTS_PER_LEVEL; }

function addPoints(n, reason){
  const before = levelFromPoints(state.points);
  state.points += n;
  const after = levelFromPoints(state.points);
  saveState();
  if(n > 0) toast("⭐", `+${n} puntos`, reason || "¡Bien hecho!");
  if(after > before){
    toast("🎉", `¡Nivel ${after}!`, "Has subido de nivel", true);
    checkBadges();
  }
  refreshHUD();
}

function unlockBadge(id){
  if(state.badges.includes(id)) return;
  const b = DATA.badges.find(x => x.id === id);
  if(!b) return;
  state.badges.push(id);
  saveState();
  toast(b.ico, "¡Insignia desbloqueada!", b.name, true);
  refreshHUD();
}

function checkBadges(){
  const totalTopics = DATA.units.reduce((s,u)=>s+u.topics.length,0);
  const done = state.completedTopics.length;
  if(done >= 1) unlockBadge("first_step");
  if(done >= 10) unlockBadge("reader");
  if(done >= totalTopics) unlockBadge("scholar");
  if(Object.keys(state.quizScores).length >= 1) unlockBadge("first_quiz");
  // perfecto: algún quiz con 10/10
  if(Object.values(state.quizScores).some(v => v >= 10)) unlockBadge("perfect");
  // 3 quizzes aprobados (>=6)
  const approved = DATA.units.filter(u => (state.quizScores[u.id] || 0) >= 6).length;
  if(approved >= 3) unlockBadge("all_quiz");
  // examen aprobado (>=60%)
  if(state.examScores.some(e => e.score / e.total >= 0.6)) unlockBadge("exam_pass");
  const lvl = levelFromPoints(state.points);
  if(lvl >= 5) unlockBadge("level5");
  if(lvl >= 10) unlockBadge("level10");
}

/* ============================================================
   4) UTILIDADES
   ============================================================ */
const $ = sel => document.querySelector(sel);
const $$ = sel => Array.from(document.querySelectorAll(sel));

function shuffle(arr){
  const a = arr.slice();
  for(let i = a.length - 1; i > 0; i--){
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
function esc(s){ return String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }

let toastTimers = [];
function toast(ico, title, sub, gold){
  const wrap = $("#toastWrap");
  const el = document.createElement("div");
  el.className = "toast" + (gold ? " gold" : "");
  el.innerHTML = `<span class="t-ico">${ico}</span><div><div>${esc(title)}</div>${sub?`<small>${esc(sub)}</small>`:""}</div>`;
  wrap.appendChild(el);
  const t = setTimeout(()=>{
    el.style.animation = "toastOut .35s ease forwards";
    setTimeout(()=>el.remove(), 350);
  }, 2600);
  toastTimers.push(t);
}

/* ============================================================
   5) NAVEGACIÓN ENTRE VISTAS
   ============================================================ */
function showView(name){
  $$(".view").forEach(v => v.classList.remove("active"));
  const v = $("#view-" + name);
  if(v) v.classList.add("active");
  $$(".tab").forEach(t => t.classList.toggle("active", t.dataset.view === name));
  window.scrollTo({ top: 0, behavior: "smooth" });
  // refrescar contenido dinámico
  if(name === "home") renderHome();
  if(name === "units") renderUnitList();
  if(name === "exam") renderExamIntro();
  if(name === "badges") renderBadges();
}

/* ============================================================
   6) RENDER: INICIO
   ============================================================ */
function renderHome(){
  const totalTopics = DATA.units.reduce((s,u)=>s+u.topics.length,0);
  const done = state.completedTopics.length;
  const lvl = levelFromPoints(state.points);

  $("#statPoints").textContent = state.points;
  $("#statTopics").textContent = done;
  $("#statBadges").textContent = state.badges.length;
  $("#ringLevel").textContent = lvl;

  // anillo
  const circ = 2 * Math.PI * 52; // ≈ 327
  const off = circ * (1 - levelProgress(state.points));
  const ring = $("#ringFg");
  ring.style.strokeDasharray = circ;
  ring.style.strokeDashoffset = off;

  // avance general (temas + quizzes)
  const quizTotal = DATA.units.length;
  const quizDone = Object.keys(state.quizScores).length;
  const pct = Math.round(((done + quizDone) / (totalTopics + quizTotal)) * 100);
  $("#overallPct").textContent = pct + "%";
  setTimeout(()=>{ $("#overallBar").style.width = pct + "%"; }, 60);

  $("#homeUnits").innerHTML = DATA.units.map(unitCardHTML).join("");
  bindUnitCards("#homeUnits");
}

/* ============================================================
   7) RENDER: LISTA DE UNIDADES
   ============================================================ */
function renderUnitList(){
  $("#unitList").innerHTML = DATA.units.map(unitCardHTML).join("");
  bindUnitCards("#unitList");
}

function unitProgress(u){
  const totalT = u.topics.length;
  const doneT = u.topics.filter(t => state.completedTopics.includes(t.id)).length;
  const quizDone = state.quizScores[u.id] != null ? 1 : 0;
  const pct = Math.round(((doneT + quizDone) / (totalT + 1)) * 100);
  return { doneT, totalT, pct, quiz: state.quizScores[u.id] };
}

function unitCardHTML(u){
  const p = unitProgress(u);
  return `
    <button class="unit-card" data-unit="${u.id}">
      <div class="ucard-top">
        <div class="ucard-badge" style="background:${u.grad}">${u.icon}</div>
        <div>
          <div class="ucard-tag">${u.tag}</div>
          <h3>${esc(u.title)}</h3>
        </div>
      </div>
      <div class="u-meta">
        <span>📖 <b>${p.doneT}/${p.totalT}</b> temas</span>
        <span>🎯 ${p.quiz != null ? "<b>"+p.quiz+"/10</b>" : "<b>—</b>"} quiz</span>
      </div>
      <div class="mini-bar"><i style="width:${p.pct}%;background:${u.grad}"></i></div>
      <span class="u-pct">${p.pct}% completado</span>
    </button>`;
}

function bindUnitCards(container){
  $$(`${container} .unit-card`).forEach(c=>{
    c.addEventListener("click", ()=> openUnit(parseInt(c.dataset.unit)));
  });
}

/* ============================================================
   8) RENDER: DETALLE DE UNIDAD
   ============================================================ */
let currentUnit = null;

function openUnit(id){
  currentUnit = DATA.units.find(u => u.id === id);
  if(!currentUnit) return;
  showView("unit");

  $("#unitHero").style.background = currentUnit.grad;
  $("#unitHero").innerHTML = `
    <span class="uh-ico">${currentUnit.icon}</span>
    <div>
      <div class="ucard-tag" style="color:rgba(255,255,255,.85)">${currentUnit.tag}</div>
      <h2>${esc(currentUnit.title)}</h2>
      <p>${esc(currentUnit.desc)}</p>
    </div>`;

  // reset subtabs
  $$("#unitSubtabs .subtab").forEach((t,i)=> t.classList.toggle("active", i===0));
  $$(".sub-panel").forEach((p,i)=> p.classList.toggle("active", i===0));

  renderSummary();
  renderCards();
  renderQuizStart();
}

/* ---- Resúmenes ---- */
function renderSummary(){
  $("#panel-summary").innerHTML = currentUnit.topics.map(t=>{
    const isDone = state.completedTopics.includes(t.id);
    return `
    <div class="summary-card ${isDone?"done":""}" id="card-${t.id}">
      <h3>${esc(t.name)}</h3>
      <p class="def">${esc(t.def)}</p>
      <h4>Conceptos clave</h4>
      <ul>${t.key.map(k=>`<li>${esc(k)}</li>`).join("")}</ul>
      <h4>Ejemplos prácticos</h4>
      <ul class="ex">${t.ex.map(e=>`<li>${esc(e)}</li>`).join("")}</ul>
      <div class="summary-foot">
        <button class="chk-done ${isDone?"is-done":""}" data-done="${t.id}">
          ${isDone ? "✓ Tema completado" : "Marcar como leído"}
        </button>
      </div>
    </div>`;
  }).join("");

  $$("#panel-summary .chk-done").forEach(btn=>{
    btn.addEventListener("click", ()=> toggleTopic(btn.dataset.done));
  });
}

function toggleTopic(id){
  const idx = state.completedTopics.indexOf(id);
  if(idx === -1){
    state.completedTopics.push(id);
    saveState();
    addPoints(5, "Tema completado");
    checkBadges();
  } else {
    state.completedTopics.splice(idx,1);
    saveState();
    refreshHUD();
  }
  renderSummary();
}

/* ---- Flashcards ---- */
let cardIndex = 0;
function renderCards(){
  cardIndex = 0;
  // recopila todas las flashcards de la unidad
  currentUnit._cards = [];
  currentUnit.topics.forEach(t=>{
    t.cards.forEach(c => currentUnit._cards.push({ topic: t.name, ...c }));
  });
  $("#panel-cards").innerHTML = `
    <div class="cards-head">
      <span class="pill">🃏 ${currentUnit._cards.length} tarjetas</span>
      <button class="btn btn-ghost" id="shuffleCards">🔀 Mezclar</button>
    </div>
    <div class="flash-stage">
      <div class="flashcard" id="flashcard">
        <div class="flash-face flash-front">
          <span class="ftag" id="cardTopic"></span>
          <p id="cardFront"></p>
          <span class="flash-hint">Toca la tarjeta para girar 🔄</span>
        </div>
        <div class="flash-face flash-back">
          <span class="ftag">Respuesta</span>
          <p id="cardBack"></p>
        </div>
      </div>
    </div>
    <div class="flash-nav">
      <button class="round-btn" id="prevCard">←</button>
      <span class="counter" id="cardCounter"></span>
      <button class="round-btn" id="nextCard">→</button>
    </div>`;

  const fc = $("#flashcard");
  fc.addEventListener("click", ()=> fc.classList.toggle("flipped"));
  $("#prevCard").addEventListener("click", ()=> moveCard(-1));
  $("#nextCard").addEventListener("click", ()=> moveCard(1));
  $("#shuffleCards").addEventListener("click", ()=>{
    currentUnit._cards = shuffle(currentUnit._cards);
    cardIndex = 0; paintCard();
    toast("🔀","Tarjetas mezcladas");
  });
  paintCard();
}
function moveCard(dir){
  const n = currentUnit._cards.length;
  cardIndex = (cardIndex + dir + n) % n;
  $("#flashcard").classList.remove("flipped");
  setTimeout(paintCard, 120);
}
function paintCard(){
  const c = currentUnit._cards[cardIndex];
  $("#cardTopic").textContent = c.topic;
  $("#cardFront").textContent = c.f;
  $("#cardBack").textContent = c.b;
  $("#cardCounter").textContent = `${cardIndex+1} / ${currentUnit._cards.length}`;
}

/* ---- Quiz por unidad ---- */
function renderQuizStart(){
  const best = state.quizScores[currentUnit.id];
  $("#panel-quiz").innerHTML = `
    <div class="quiz-start">
      <h3>🎯 Quiz de ${esc(currentUnit.tag)}</h3>
      <p>10 preguntas aleatorias con retroalimentación inmediata.</p>
      <div class="quiz-meta">
        <span class="pill">📋 10 preguntas</span>
        <span class="pill">⚡ Feedback inmediato</span>
        <span class="pill">${best!=null?"🏆 Mejor: "+best+"/10":"🆕 Sin intentos"}</span>
      </div>
      <button class="btn btn-primary" id="startQuiz">Comenzar quiz</button>
    </div>`;
  $("#startQuiz").addEventListener("click", ()=> startQuiz(currentUnit));
}

/* ============================================================
   9) MOTOR DE QUIZ / EXAMEN
   ============================================================ */
function buildRunner(questions, opts){
  // opts: { container, scope:'unit'|'exam', unitId, onFinish }
  let i = 0, score = 0, answered = false;
  const cont = opts.container;

  function renderQuestion(){
    answered = false;
    const q = questions[i];
    const letters = ["A","B","C","D","E"];
    cont.innerHTML = `
      <div class="q-progress">
        <div class="bar"><i style="width:${(i/questions.length)*100}%"></i></div>
        <span class="num">${i+1}/${questions.length}</span>
      </div>
      <div class="question-card">
        <div class="q-text">${esc(q.q)}</div>
        <div class="options" id="opts">
          ${q.o.map((op,idx)=>`
            <button class="opt" data-idx="${idx}">
              <span class="key">${letters[idx]}</span>
              <span>${esc(op)}</span>
            </button>`).join("")}
        </div>
        <div class="feedback" id="fb"></div>
        <div class="quiz-foot">
          <button class="btn btn-primary" id="nextQ" style="display:none">
            ${i === questions.length-1 ? "Ver resultado" : "Siguiente →"}
          </button>
        </div>
      </div>`;

    $$("#opts .opt").forEach(b=>{
      b.addEventListener("click", ()=> answer(parseInt(b.dataset.idx), q));
    });
    $("#nextQ").addEventListener("click", ()=>{
      i++;
      if(i < questions.length) renderQuestion();
      else finish();
    });
  }

  function answer(idx, q){
    if(answered) return;
    answered = true;
    const correct = q.a;
    const btns = $$("#opts .opt");
    btns.forEach(b=>{
      b.disabled = true;
      const bi = parseInt(b.dataset.idx);
      if(bi === correct) b.classList.add("correct");
      else if(bi === idx) b.classList.add("wrong");
    });
    const fb = $("#fb");
    if(idx === correct){
      score++;
      fb.className = "feedback ok show";
      fb.innerHTML = `✅ ¡Correcto! <small>${esc(q.e)}</small>`;
    } else {
      fb.className = "feedback bad show";
      fb.innerHTML = `❌ Incorrecto. La respuesta correcta es <b>${letters(correct)}</b>. <small>${esc(q.e)}</small>`;
    }
    $("#nextQ").style.display = "inline-flex";
    function letters(n){ return ["A","B","C","D","E"][n]; }
  }

  function finish(){
    const total = questions.length;
    const pct = Math.round((score/total)*100);
    let emoji = "🎉", msg = "¡Excelente trabajo!";
    if(pct < 60){ emoji = "💪"; msg = "Sigue practicando, ¡tú puedes!"; }
    else if(pct < 80){ emoji = "👍"; msg = "¡Buen trabajo! Vas por buen camino."; }
    else if(pct < 100){ emoji = "🌟"; msg = "¡Muy bien! Casi perfecto."; }
    else { emoji = "🏆"; msg = "¡Puntaje perfecto!"; }

    cont.innerHTML = `
      <div class="result-card">
        <div class="result-emoji">${emoji}</div>
        <div class="result-score">${score}/${total}</div>
        <div class="msg">${msg} (${pct}%)</div>
        <div class="result-actions">
          <button class="btn btn-primary" id="retry">🔁 Reintentar</button>
          <button class="btn btn-ghost" id="leave">Volver</button>
        </div>
      </div>`;
    $("#retry").addEventListener("click", opts.onRetry);
    $("#leave").addEventListener("click", opts.onLeave);

    opts.onFinish(score, total);
  }

  renderQuestion();
}

function startQuiz(unit){
  const qs = shuffle(unit.questions).slice(0, 10);
  buildRunner(qs, {
    container: $("#panel-quiz"),
    onFinish: (score, total)=>{
      addPoints(score * 8, "Quiz completado");
      const prev = state.quizScores[unit.id] || 0;
      if(score > prev){ state.quizScores[unit.id] = score; saveState(); }
      checkBadges();
    },
    onRetry: ()=> startQuiz(unit),
    onLeave: ()=> renderQuizStart()
  });
}

/* ============================================================
   10) EXAMEN GENERAL
   ============================================================ */
function renderExamIntro(){
  $("#examRunner").innerHTML = "";
  const allQ = DATA.units.reduce((s,u)=> s + u.questions.length, 0);
  const last = state.examScores[state.examScores.length-1];
  $("#examIntro").innerHTML = `
    <div class="quiz-start">
      <h3>📝 Examen General</h3>
      <p>Banco de ${allQ} preguntas de las 3 unidades. Se eligen 20 al azar y se califican automáticamente.</p>
      <div class="quiz-meta">
        <span class="pill">📋 20 preguntas</span>
        <span class="pill">🎲 Selección aleatoria</span>
        <span class="pill">${last ? "📊 Último: "+last.score+"/"+last.total : "🆕 Sin intentos"}</span>
      </div>
      <button class="btn btn-primary" id="startExam">Iniciar examen general</button>
    </div>`;
  $("#startExam").addEventListener("click", startExam);
}

function startExam(){
  $("#examIntro").innerHTML = "";
  let pool = [];
  DATA.units.forEach(u => u.questions.forEach(q => pool.push(q)));
  const qs = shuffle(pool).slice(0, 20);
  buildRunner(qs, {
    container: $("#examRunner"),
    onFinish: (score, total)=>{
      addPoints(score * 6, "Examen general");
      state.examScores.push({ score, total, date: Date.now() });
      saveState();
      checkBadges();
    },
    onRetry: startExam,
    onLeave: renderExamIntro
  });
}

/* ============================================================
   11) RENDER: LOGROS / INSIGNIAS
   ============================================================ */
function renderBadges(){
  const lvl = levelFromPoints(state.points);
  const prog = Math.round(levelProgress(state.points) * 100);
  const toNext = POINTS_PER_LEVEL - (state.points % POINTS_PER_LEVEL);
  $("#levelSummary").innerHTML = `
    <div class="lv-num">${lvl}</div>
    <div class="lv-info">
      <b>Nivel ${lvl}</b> · ${state.points} puntos totales
      <div class="lv-bar"><i style="width:${prog}%"></i></div>
      <small style="color:var(--ink-soft)">${toNext} puntos para el nivel ${lvl+1}</small>
    </div>
    <div class="pill">${state.badges.length}/${DATA.badges.length} insignias</div>`;

  $("#badgeGrid").innerHTML = DATA.badges.map(b=>{
    const on = state.badges.includes(b.id);
    return `
    <div class="badge ${on?"unlocked":""}">
      <div class="b-ico">${on?b.ico:"🔒"}</div>
      <b>${esc(b.name)}</b>
      <small>${esc(b.desc)}</small>
    </div>`;
  }).join("");
}

/* ============================================================
   12) HUD + TEMA
   ============================================================ */
function refreshHUD(){
  $("#hudPoints").textContent = state.points;
  $("#hudLevel").textContent = "Nv " + levelFromPoints(state.points);
  $("#hudBadges").textContent = state.badges.length;
  // si la vista de inicio está activa, refrescar anillo/stats
  if($("#view-home").classList.contains("active")) renderHome();
}

function applyTheme(){
  document.documentElement.setAttribute("data-theme", state.theme);
  $("#themeToggle").textContent = state.theme === "dark" ? "☀️" : "🌙";
}
function toggleTheme(){
  state.theme = state.theme === "dark" ? "light" : "dark";
  saveState(); applyTheme();
}

/* ============================================================
   13) INICIALIZACIÓN + EVENTOS
   ============================================================ */
function init(){
  // tema (respeta preferencia del sistema la primera vez)
  if(!localStorage.getItem(STORE_KEY) && window.matchMedia &&
     window.matchMedia("(prefers-color-scheme: dark)").matches){
    state.theme = "dark";
  }
  applyTheme();
  refreshHUD();
  renderHome();

  // tabs principales
  $$(".tab").forEach(t=> t.addEventListener("click", ()=> showView(t.dataset.view)));
  // botones [data-go]
  $$("[data-go]").forEach(b=> b.addEventListener("click", ()=> showView(b.dataset.go)));
  // logo -> inicio
  const goHome = ()=> showView("home");
  $("#brandHome").addEventListener("click", goHome);
  $("#brandHome").addEventListener("keydown", e=>{ if(e.key==="Enter"||e.key===" ") goHome(); });

  // subtabs de unidad
  $$("#unitSubtabs .subtab").forEach(t=>{
    t.addEventListener("click", ()=>{
      $$("#unitSubtabs .subtab").forEach(x=> x.classList.remove("active"));
      t.classList.add("active");
      $$(".sub-panel").forEach(p=> p.classList.remove("active"));
      $("#panel-" + t.dataset.sub).classList.add("active");
    });
  });

  // tema
  $("#themeToggle").addEventListener("click", toggleTheme);

  // reiniciar progreso
  $("#resetBtn").addEventListener("click", ()=>{
    if(confirm("¿Seguro que quieres borrar todo tu progreso? Esta acción no se puede deshacer.")){
      const theme = state.theme;
      state = defaultState();
      state.theme = theme;
      saveState();
      refreshHUD();
      renderBadges();
      toast("🗑️","Progreso reiniciado","Empieza de nuevo cuando quieras");
    }
  });
}

document.addEventListener("DOMContentLoaded", init);
