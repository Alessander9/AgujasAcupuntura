const fs = require("fs");
const path = require("path");

const root = process.cwd();
const sourceFile = path.join(root, "curso-la-acupuntura-en-peru.html");
const INSCRIPCIONES = "+51 939 371 250";
const WHATSAPP_NUMBER = "51939371250";
const CONTACT_EMAIL = "ecabanillasbardales@gmail.com";

const STATIC_DATA = {
  presenciales: [
    {
      id: "curso-formacion-de-auriculoterapia",
      slug: "curso-formacion-de-auriculoterapia",
      fileName: "curso-formacion-de-auriculoterapia.html",
      kind: "presencial",
      title: "Formación de Auriculoterapia",
      tipo: "Formación / Curso largo",
      categoria: "formacion",
      modalidad: "Presencial",
      duracion: "2 meses · Domingos",
      horario: "10:00 a.m. – 1:00 p.m.",
      lugar: "Lince, Lima",
      docente: "Emanuel Cabanillas B.",
      resumen: "Formación práctica de auriculoterapia con técnicas efectivas para obtener resultados reales con tus pacientes.",
      descripcion: `Equilibra el cuerpo a través de la oreja y transforma vidas.

Formación práctica de Auriculoterapia con técnicas 100% efectivas para obtener resultados reales con tus pacientes.

Incluye:
• Kit de auriculoterapia
• Manual de auriculoterapia
• Caja original de auriculoterapia
• Cartograma plastificado A4
• Certificado al finalizar

Inversión:
• Matrícula: S/ 30.00
• Mensualidad: S/ 260.00`,
      precio: "Matrícula: S/ 30.00 · Mensualidad: S/ 260.00",
      inscripciones: INSCRIPCIONES,
      image: "https://static.wixstatic.com/media/3c52e9_0d64c49213cc461aa9f39643baf9bb7d~mv2.png",
      url: "https://agujasacupunturaperu.com/about-1-6",
      ctaHref: `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hola, quiero inscribirme en la Formación de Auriculoterapia")}`,
      ctaLabel: "Inscribirme por WhatsApp",
      sheet: "Cursos Presenciales",
      formato: "",
      onlineDisponible: false,
    },
    {
      id: "curso-formacion-anual-de-acupuntura",
      slug: "curso-formacion-anual-de-acupuntura",
      fileName: "curso-formacion-anual-de-acupuntura.html",
      kind: "presencial",
      title: "Formación Anual de Acupuntura",
      tipo: "Formación / Curso largo",
      categoria: "formacion",
      modalidad: "Presencial / Semi presencial / On line",
      duracion: "12 meses · 20 horas de capacitación mensual",
      horario: "10:00 a.m. – 5:00 p.m.",
      lugar: "Lince, Lima",
      docente: "Lic. Lázaro Regalado Ponte",
      resumen: "El programa más completo de acupuntura en Perú, con 20 horas mensuales de capacitación y apertura una sola vez al año.",
      descripcion: `Convocatoria abierta. Solo se abre una vez al año.

El programa más completo de acupuntura en Perú. 20 horas de capacitación mensual combinando clases virtuales con prácticas presenciales.

Bloque 1 - 6 meses de Acupuntura:
• Meridianos energéticos
• Teoría de los 5 elementos
• Ventosaterapia
• Moxibustión
• Aplicación de zonas acupunturales

Bloque 2 - 6 meses de Microsistemas:
• Reflexología
• Auriculoterapia
• Craneopuntura
• Acupuntura abdominal
• Electroacupuntura
• Manopuntura

Inversión:
• Matrícula: S/ 40.00
• Mensualidad: S/ 290.00`,
      precio: "Matrícula: S/ 40.00 · Mensualidad: S/ 290.00",
      inscripciones: INSCRIPCIONES,
      image: "https://static.wixstatic.com/media/3c52e9_c5290a53462a4673ba55543bdbd6f106~mv2.png",
      url: "https://agujasacupunturaperu.com/about-1-7",
      ctaHref: `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hola, quiero inscribirme en la Formación Anual de Acupuntura China")}`,
      ctaLabel: "Inscribirme por WhatsApp",
      sheet: "Cursos Presenciales",
      formato: "",
      onlineDisponible: true,
    },
    {
      id: "curso-formacion-de-masaje-terapeutico-y-digitopresion-mecanica",
      slug: "curso-formacion-de-masaje-terapeutico-y-digitopresion-mecanica",
      fileName: "curso-formacion-de-masaje-terapeutico-y-digitopresion-mecanica.html",
      kind: "presencial",
      title: "Formación de Masaje Terapéutico y Digitopresión Mecánica",
      tipo: "Formación / Curso largo",
      categoria: "formacion",
      modalidad: "Presencial",
      duracion: "2 meses",
      horario: "2:00 p.m. – 5:00 p.m.",
      lugar: "Lince, Lima",
      docente: "Emanuel Cabanillas B.",
      resumen: "Curso 100% práctico de abordaje manual e instrumental para mejorar el bienestar y la salud integral.",
      descripcion: `Aprende técnicas efectivas con resultados sorprendentes.

Curso 100% práctico de abordaje manual e instrumental para mejorar el bienestar y la salud integral.

Aprenderás:
• Masajes terapéuticos
• Uso de herramientas de digitopresión
• Ventosa terapia
• Técnicas de estiramiento
• Tratamientos deportivos
• Descarga muscular
• Relajación profunda

Inversión:
• Matrícula: S/ 30.00
• Mensualidad: S/ 250.00`,
      precio: "Matrícula: S/ 30.00 · Mensualidad: S/ 250.00",
      inscripciones: INSCRIPCIONES,
      image: "https://static.wixstatic.com/media/3c52e9_81d1be71838a49bc8cc1f867470aaf57~mv2.png",
      url: "https://agujasacupunturaperu.com/about-1-8",
      ctaHref: `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hola, quiero inscribirme en la Formación de Masaje Terapéutico y Digitopresión Mecánica")}`,
      ctaLabel: "Inscribirme por WhatsApp",
      sheet: "Cursos Presenciales",
      formato: "",
      onlineDisponible: false,
    },
    {
      id: "curso-taller-reflexologia-podal",
      slug: "curso-taller-reflexologia-podal",
      fileName: "curso-taller-reflexologia-podal.html",
      kind: "presencial",
      title: "Taller: Reflexología Podal",
      tipo: "Taller",
      categoria: "taller",
      modalidad: "Presencial",
      duracion: "1 día full day",
      horario: "10:00 a.m. – 5:00 p.m.",
      lugar: "Lince, Lima",
      docente: "Lic. Lázaro Regalado Ponte",
      resumen: "Aprende a ubicar puntos reflejos en los pies, aplicar técnicas de masaje y usar protocolos para estrés, digestión y dolor.",
      descripcion: `Un día completo de aprendizaje práctico y certificado.

Aprende a ubicar puntos reflejos en los pies, técnicas de masaje reflexológico, cómo equilibrar el organismo y aplicar protocolos para estrés, problemas digestivos, dolores musculares y alteraciones del sueño.

Aprenderás:
• Ubicación de puntos reflejos
• Técnicas de estimulación y masaje
• Equilibrio del organismo
• Aplicaciones para estrés, digestión, dolores y sueño
• Práctica guiada`,
      precio: "Inversión: S/ 130.00",
      inscripciones: INSCRIPCIONES,
      image: "https://static.wixstatic.com/media/3c52e9_b2de76db251743c9aa92c8efd7c6369d~mv2.png",
      url: "",
      ctaHref: `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hola, quiero reservar mi cupo para el Taller de Reflexología Podal")}`,
      ctaLabel: "Reservar cupo",
      sheet: "Cursos Presenciales",
      formato: "",
      onlineDisponible: false,
    },
    {
      id: "curso-taller-acupuntura-en-paralisis-facial",
      slug: "curso-taller-acupuntura-en-paralisis-facial",
      fileName: "curso-taller-acupuntura-en-paralisis-facial.html",
      kind: "presencial",
      title: "Taller: Acupuntura en Parálisis Facial",
      tipo: "Taller",
      categoria: "taller",
      modalidad: "Presencial",
      duracion: "1 día full day",
      horario: "10:00 a.m. – 6:00 p.m.",
      lugar: "Lince, Lima",
      docente: "Emanuel Cabanillas B.",
      resumen: "Auriculoterapia para equilibrio emocional y fisioterapia aplicada al abordaje práctico de la parálisis facial.",
      descripcion: `Aborda la Parálisis Facial desde la Fisioterapia y Terapias Complementarias.

Contenido:
• Auriculoterapia para el aspecto emocional del paciente
• Métodos de fisioterapia para parálisis facial

Nota:
• Fecha por confirmar
• Cupos limitados`,
      precio: "Inversión: S/ 180.00",
      inscripciones: INSCRIPCIONES,
      image: "https://static.wixstatic.com/media/3c52e9_ae00558b36f44e5b950b8b18698b8e6c~mv2.png",
      url: "",
      ctaHref: `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hola, quiero reservar mi cupo para el Taller de Acupuntura en Parálisis Facial")}`,
      ctaLabel: "Reservar cupo",
      sheet: "Cursos Presenciales",
      formato: "",
      onlineDisponible: false,
    },
    {
      id: "curso-taller-moxibustion-y-ventosas",
      slug: "curso-taller-moxibustion-y-ventosas",
      fileName: "curso-taller-moxibustion-y-ventosas.html",
      kind: "presencial",
      title: "Taller: Moxibustión y Ventosas",
      tipo: "Taller",
      categoria: "taller",
      modalidad: "Presencial",
      duracion: "1 día full day",
      horario: "10:00 a.m. – 4:00 p.m.",
      lugar: "Lince, Lima",
      docente: "Lic. Lázaro Regalado Ponte (Universidad de La Habana, Cuba)",
      resumen: "Ventosaterapia y moxibustión en un taller práctico de Medicina Tradicional China orientado a aplicación clínica.",
      descripcion: `Ventosaterapia + Moxibustión — técnicas de Medicina Tradicional China.

Contenido:
• Ventosaterapia
• Moxibustión
• Aplicación práctica de técnicas de Medicina Tradicional China

Fecha:
• 20 de febrero`,
      precio: "Inversión: S/ 130.00",
      inscripciones: INSCRIPCIONES,
      image: "https://static.wixstatic.com/media/3c52e9_48626c73287b4310bc96ec3df68850d6~mv2.png",
      url: "",
      ctaHref: `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hola, quiero reservar mi cupo para el Taller de Moxibustión y Ventosas")}`,
      ctaLabel: "Reservar cupo",
      sheet: "Cursos Presenciales",
      formato: "",
      onlineDisponible: false,
    },
    {
      id: "curso-taller-acupuntura-estetica",
      slug: "curso-taller-acupuntura-estetica",
      fileName: "curso-taller-acupuntura-estetica.html",
      kind: "presencial",
      title: "Taller: Acupuntura Estética",
      tipo: "Taller",
      categoria: "taller",
      modalidad: "Presencial",
      duracion: "1 día full day",
      horario: "10:00 a.m. – 4:00 p.m.",
      lugar: "Lince, Lima",
      docente: "Lic. Lázaro Regalado Ponte",
      resumen: "Rejuvenece de forma natural armonizando belleza, energía y técnicas orientadas al rostro.",
      descripcion: `Rejuvenece de forma natural, armonizando belleza y energía.

Técnicas:
• Acupuntura estética
• Moxibustión
• Masajes anti-age
• Ventosaterapia facial

Beneficios:
• Estimula colágeno y elasticidad
• Mejora circulación y luminosidad
• Reduce líneas de expresión y flacidez
• Promueve relajación y equilibrio energético

Reserva:
• Separa con S/ 30.00
• Fecha referencial: viernes 27 de marzo`,
      precio: "Inversión: S/ 130.00 · Reserva: S/ 30.00",
      inscripciones: INSCRIPCIONES,
      image: "https://static.wixstatic.com/media/3c52e9_020893d81a1a48eb93258d7917d3e9c5~mv2.png",
      url: "",
      ctaHref: `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hola, quiero reservar mi cupo para el Taller de Acupuntura Estética")}`,
      ctaLabel: "Reservar cupo",
      sheet: "Cursos Presenciales",
      formato: "",
      onlineDisponible: false,
    },
    {
      id: "curso-taller-strecing-terapeutico",
      slug: "curso-taller-strecing-terapeutico",
      fileName: "curso-taller-strecing-terapeutico.html",
      kind: "presencial",
      title: "Taller: Stretching Terapéutico",
      tipo: "Taller",
      categoria: "taller",
      modalidad: "Presencial",
      duracion: "1 día full day",
      horario: "10:00 a.m. – 4:00 p.m.",
      lugar: "Lince, Lima",
      docente: "Emanuel Cabanillas B.",
      resumen: "Técnicas de estiramiento terapéutico para mejorar movilidad, descargar tensión y optimizar el bienestar corporal.",
      descripcion: `Técnica de estiramiento y relajación muscular. Ideal para terapeutas, masajistas, fisioterapeutas y personas interesadas en bienestar corporal.

Aprenderás:
• Técnicas de estiramiento muscular seguro
• Ejercicios para mejorar la movilidad articular
• Cómo reducir tensiones y contracturas
• Métodos para relajar el cuerpo y mejorar la postura`,
      precio: "Inversión: S/ 130.00",
      inscripciones: INSCRIPCIONES,
      image: "https://static.wixstatic.com/media/3c52e9_7544b89f880244e893f7c5ec5b58fed7~mv2.png",
      url: "",
      ctaHref: `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hola, quiero reservar mi cupo para el Taller de Stretching Terapéutico")}`,
      ctaLabel: "Reservar cupo",
      sheet: "Cursos Presenciales",
      formato: "",
      onlineDisponible: false,
    },
  ],
  online: [
    {
      id: "curso-online-auriculoterapia",
      slug: "curso-online-auriculoterapia",
      fileName: "curso-online-auriculoterapia.html",
      kind: "online",
      title: "Curso de Auriculoterapia",
      tipo: "Curso",
      categoria: "curso",
      modalidad: "Online",
      duracion: "12 meses",
      horario: "Disponibilidad inmediata",
      lugar: "Acceso online desde cualquier lugar",
      docente: "Emanuel Cabanillas B.",
      resumen: "Fundamentos y práctica de la auriculoterapia, con acceso por 12 meses y disponibilidad inmediata.",
      descripcion: `Curso online con disponibilidad inmediata.

Ficha del curso:
• Tipo: Curso
• Acceso: 12 meses
• Duración académica: 10 h
• Docente: Emanuel Cabanillas B.
• Contenido base: fundamentos, localización de puntos auriculares y aplicación clínica`,
      precio: "S/ 150.00",
      inscripciones: INSCRIPCIONES,
      image: "https://static.wixstatic.com/media/3c52e9_17f2acd3a3e44e5788766f6d264a43a8~mv2.png",
      url: "",
      ctaHref: `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hola, quiero información sobre el Curso de Auriculoterapia online")}`,
      ctaLabel: "Comprar por WhatsApp",
      sheet: "Cursos Online",
      formato: "10 h",
      onlineDisponible: true,
    },
    {
      id: "curso-online-masaje-terapeutico-y-digitopresion",
      slug: "curso-online-masaje-terapeutico-y-digitopresion",
      fileName: "curso-online-masaje-terapeutico-y-digitopresion.html",
      kind: "online",
      title: "Curso de Masaje Terapéutico y Digitopresión",
      tipo: "Curso",
      categoria: "curso",
      modalidad: "Online",
      duracion: "12 meses",
      horario: "Disponibilidad inmediata",
      lugar: "Acceso online desde cualquier lugar",
      docente: "Emanuel Cabanillas B.",
      resumen: "Técnicas de masaje terapéutico y digitopresión con acceso por 12 meses y disponibilidad inmediata.",
      descripcion: `Curso online con disponibilidad inmediata.

Ficha del curso:
• Tipo: Curso
• Acceso: 12 meses
• Duración académica: 10 h
• Docente: Emanuel Cabanillas B.
• Contenido base: masaje terapéutico, digitopresión y recursos de aplicación práctica`,
      precio: "S/ 150.00",
      inscripciones: INSCRIPCIONES,
      image: "https://static.wixstatic.com/media/3c52e9_dab2a6b3753b491fa85f100d30217fd4~mv2.png",
      url: "",
      ctaHref: `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hola, quiero información sobre el Curso de Masaje Terapéutico y Digitopresión online")}`,
      ctaLabel: "Comprar por WhatsApp",
      sheet: "Cursos Online",
      formato: "10 h",
      onlineDisponible: true,
    },
    {
      id: "curso-online-formacion-de-acupuntura",
      slug: "curso-online-formacion-de-acupuntura",
      fileName: "curso-online-formacion-de-acupuntura.html",
      kind: "online",
      title: "Formación de Acupuntura",
      tipo: "Curso",
      categoria: "curso",
      modalidad: "Online",
      duracion: "12 meses",
      horario: "Disponibilidad inmediata",
      lugar: "Acceso online desde cualquier lugar",
      docente: "Lic. Lázaro Regalado Ponte",
      resumen: "Formación online de acupuntura con acceso anual y carga académica de 144 horas.",
      descripcion: `Formación online con disponibilidad inmediata.

Ficha del programa:
• Tipo: curso
• Modalidad: Online
• Acceso: 12 meses
• Duración académica: 144 h
• Docente: Lic. Lázaro Regalado Ponte`,
      precio: "S/ 600.00",
      inscripciones: INSCRIPCIONES,
      image: "https://static.wixstatic.com/media/3c52e9_40e747e5541c494d99b86a4d839f785f~mv2.png",
      url: "",
      ctaHref: `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hola, quiero información sobre la Formación de Acupuntura online")}`,
      ctaLabel: "Comprar por WhatsApp",
      sheet: "Cursos Online",
      formato: "144 h",
      onlineDisponible: true,
    },
    {
      id: "curso-online-taller-paralisis-facial-terapia-manual",
      slug: "curso-online-taller-paralisis-facial-terapia-manual",
      fileName: "curso-online-taller-paralisis-facial-terapia-manual.html",
      kind: "online",
      title: "Taller Parálisis Facial con Terapia Manual",
      tipo: "Taller",
      categoria: "taller",
      modalidad: "Online",
      duracion: "12 meses",
      horario: "Disponibilidad inmediata",
      lugar: "Acceso online desde cualquier lugar",
      docente: "Emanuel Cabanillas B.",
      resumen: "Taller online de terapia manual para parálisis facial, con acceso por 12 meses y 2 h de contenido.",
      descripcion: `Taller online con disponibilidad inmediata.

Ficha del taller:
• Tipo: Taller
• Acceso: 12 meses
• Duración académica: 2 h
• Docente: Emanuel Cabanillas B.
• Enfoque: terapia manual aplicada a parálisis facial`,
      precio: "S/ 90.00",
      inscripciones: INSCRIPCIONES,
      image: "https://static.wixstatic.com/media/3c52e9_35d941a5ffb24ba6bc36acd02ec67e55~mv2.png",
      url: "",
      ctaHref: `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hola, quiero información sobre el Taller de Parálisis Facial con Terapia Manual online")}`,
      ctaLabel: "Comprar por WhatsApp",
      sheet: "Cursos Online",
      formato: "2 h",
      onlineDisponible: true,
    },
    {
      id: "curso-online-taller-paralisis-facial-acupuntura-y-fisioterapia",
      slug: "curso-online-taller-paralisis-facial-acupuntura-y-fisioterapia",
      fileName: "curso-online-taller-paralisis-facial-acupuntura-y-fisioterapia.html",
      kind: "online",
      title: "Taller Parálisis Facial con Acupuntura y Fisioterapia",
      tipo: "Taller",
      categoria: "taller",
      modalidad: "Online",
      duracion: "12 meses",
      horario: "Disponibilidad inmediata",
      lugar: "Acceso online desde cualquier lugar",
      docente: "Lázaro Regalado / Cabanillas",
      resumen: "Taller online con enfoque combinado de acupuntura y fisioterapia para parálisis facial.",
      descripcion: `Taller online con disponibilidad inmediata.

Ficha del taller:
• Tipo: Taller
• Acceso: 12 meses
• Duración académica: 2 h
• Docentes: Lázaro Regalado / Cabanillas
• Enfoque: acupuntura y fisioterapia aplicadas a parálisis facial`,
      precio: "S/ 90.00",
      inscripciones: INSCRIPCIONES,
      image: "https://static.wixstatic.com/media/3c52e9_898994c682e548ff90029b2f37cca2d5~mv2.png",
      url: "",
      ctaHref: `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hola, quiero información sobre el Taller de Parálisis Facial con Acupuntura y Fisioterapia online")}`,
      ctaLabel: "Comprar por WhatsApp",
      sheet: "Cursos Online",
      formato: "2 h",
      onlineDisponible: true,
    },
    {
      id: "curso-online-taller-acupuntura-estetica",
      slug: "curso-online-taller-acupuntura-estetica",
      fileName: "curso-online-taller-acupuntura-estetica.html",
      kind: "online",
      title: "Taller de Acupuntura Estética",
      tipo: "Taller",
      categoria: "taller",
      modalidad: "Online",
      duracion: "12 meses",
      horario: "Disponibilidad inmediata",
      lugar: "Acceso online desde cualquier lugar",
      docente: "Lic. Lázaro Regalado Ponte",
      resumen: "Taller online de acupuntura estética con acceso por 12 meses y 2 h de contenido.",
      descripcion: `Taller online con disponibilidad inmediata.

Ficha del taller:
• Tipo: Taller
• Acceso: 12 meses
• Duración académica: 2 h
• Docente: Lic. Lázaro Regalado Ponte
• Enfoque: acupuntura estética`,
      precio: "S/ 90.00",
      inscripciones: INSCRIPCIONES,
      image: "https://static.wixstatic.com/media/3c52e9_b3988be8bd8747168139a0350d7abbed~mv2.png",
      url: "",
      ctaHref: `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hola, quiero información sobre el Taller de Acupuntura Estética online")}`,
      ctaLabel: "Comprar por WhatsApp",
      sheet: "Cursos Online",
      formato: "2 h",
      onlineDisponible: true,
    },
    {
      id: "curso-online-seminario-de-acupuntura-tung",
      slug: "curso-online-seminario-de-acupuntura-tung",
      fileName: "curso-online-seminario-de-acupuntura-tung.html",
      kind: "online",
      title: "Seminario de Acupuntura Tung",
      tipo: "Seminario",
      categoria: "seminario",
      modalidad: "Online",
      duracion: "12 meses",
      horario: "Disponibilidad inmediata",
      lugar: "Acceso online desde cualquier lugar",
      docente: "Lic. Lázaro Regalado Ponte",
      resumen: "Seminario online especializado en acupuntura Tung con acceso anual y 6 horas de duración.",
      descripcion: `Seminario online con disponibilidad inmediata.

Ficha del seminario:
• Tipo: Seminario
• Acceso: 12 meses
• Duración académica: 6 h
• Docente: Lic. Lázaro Regalado Ponte`,
      precio: "S/ 250.00",
      inscripciones: INSCRIPCIONES,
      image: "https://static.wixstatic.com/media/3c52e9_d9d111a7d1c547c796558fbe5a84037c~mv2.png",
      url: "",
      ctaHref: `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hola, quiero información sobre el Seminario de Acupuntura Tung online")}`,
      ctaLabel: "Comprar por WhatsApp",
      sheet: "Cursos Online",
      formato: "6 h",
      onlineDisponible: true,
    },
    {
      id: "curso-online-seminario-auriculoterapia-y-acupuntura-control-de-peso",
      slug: "curso-online-seminario-auriculoterapia-y-acupuntura-control-de-peso",
      fileName: "curso-online-seminario-auriculoterapia-y-acupuntura-control-de-peso.html",
      kind: "online",
      title: "Seminario Auriculoterapia y Acupuntura en Control de Peso",
      tipo: "Seminario",
      categoria: "seminario",
      modalidad: "Online",
      duracion: "12 meses",
      horario: "Disponibilidad inmediata",
      lugar: "Acceso online desde cualquier lugar",
      docente: "Lic. Lázaro Regalado Ponte",
      resumen: "Seminario online orientado a control de peso con protocolos de auriculoterapia y acupuntura.",
      descripcion: `Seminario online con disponibilidad inmediata.

Ficha del seminario:
• Tipo: Seminario
• Acceso: 12 meses
• Duración académica: 8 h
• Docente: Lic. Lázaro Regalado Ponte`,
      precio: "S/ 180.00",
      inscripciones: INSCRIPCIONES,
      image: "https://static.wixstatic.com/media/3c52e9_84f806effb824c61a533a66a2cc1e137~mv2.png",
      url: "",
      ctaHref: `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hola, quiero información sobre el Seminario de Auriculoterapia y Acupuntura en Control de Peso online")}`,
      ctaLabel: "Comprar por WhatsApp",
      sheet: "Cursos Online",
      formato: "8 h",
      onlineDisponible: true,
    },
    {
      id: "curso-online-reflexologia",
      slug: "curso-online-reflexologia",
      fileName: "curso-online-reflexologia.html",
      kind: "online",
      title: "Curso de Reflexología",
      tipo: "Curso",
      categoria: "curso",
      modalidad: "Online",
      duracion: "12 meses",
      horario: "Disponibilidad inmediata",
      lugar: "Acceso online desde cualquier lugar",
      docente: "Lic. Lázaro Regalado Ponte",
      resumen: "Curso online de reflexología con acceso por 12 meses y una carga de 2 horas.",
      descripcion: `Curso online con disponibilidad inmediata.

Ficha del curso:
• Tipo: Curso
• Acceso: 12 meses
• Duración académica: 2 h
• Docente: Lic. Lázaro Regalado Ponte`,
      precio: "S/ 120.00",
      inscripciones: INSCRIPCIONES,
      image: "https://static.wixstatic.com/media/3c52e9_0fac17bb91b8409f894d4ef5fbfd8119~mv2.png",
      url: "",
      ctaHref: `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hola, quiero información sobre el Curso de Reflexología online")}`,
      ctaLabel: "Comprar por WhatsApp",
      sheet: "Cursos Online",
      formato: "2 h",
      onlineDisponible: true,
    },
    {
      id: "curso-online-taller-de-strecing-terapeutico",
      slug: "curso-online-taller-de-strecing-terapeutico",
      fileName: "curso-online-taller-de-strecing-terapeutico.html",
      kind: "online",
      title: "Taller de Stretching Terapéutico",
      tipo: "Taller",
      categoria: "taller",
      modalidad: "Online",
      duracion: "12 meses",
      horario: "Disponibilidad inmediata",
      lugar: "Acceso online desde cualquier lugar",
      docente: "Emanuel Cabanillas B.",
      resumen: "Taller online de stretching terapéutico con acceso por 12 meses y 2 h de contenido.",
      descripcion: `Taller online con disponibilidad inmediata.

Ficha del taller:
• Tipo: Taller
• Acceso: 12 meses
• Duración académica: 2 h
• Docente: Emanuel Cabanillas B.
• Enfoque: stretching terapéutico`,
      precio: "S/ 90.00",
      inscripciones: INSCRIPCIONES,
      image: "https://static.wixstatic.com/media/3c52e9_97e2a99c708c41e08d91b37d0030ed35~mv2.png",
      url: "",
      ctaHref: `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hola, quiero información sobre el Taller de Stretching Terapéutico online")}`,
      ctaLabel: "Comprar por WhatsApp",
      sheet: "Cursos Online",
      formato: "2 h",
      onlineDisponible: true,
    },
    {
      id: "curso-online-seminario-de-reflexologia",
      slug: "curso-online-seminario-de-reflexologia",
      fileName: "curso-online-seminario-de-reflexologia.html",
      kind: "online",
      title: "Seminario de Reflexología",
      tipo: "Seminario",
      categoria: "seminario",
      modalidad: "Online",
      duracion: "12 meses",
      horario: "Disponibilidad inmediata",
      lugar: "Acceso online desde cualquier lugar",
      docente: "Lic. Lázaro Regalado Ponte",
      resumen: "Seminario online de reflexología con acceso anual y 8 horas de contenido.",
      descripcion: `Seminario online con disponibilidad inmediata.

Ficha del seminario:
• Tipo: Seminario
• Acceso: 12 meses
• Duración académica: 8 h
• Docente: Lic. Lázaro Regalado Ponte`,
      precio: "S/ 150.00",
      inscripciones: INSCRIPCIONES,
      image: "https://static.wixstatic.com/media/3c52e9_0fac17bb91b8409f894d4ef5fbfd8119~mv2.png",
      url: "",
      ctaHref: `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hola, quiero información sobre el Seminario de Reflexología online")}`,
      ctaLabel: "Comprar por WhatsApp",
      sheet: "Cursos Online",
      formato: "8 h",
      onlineDisponible: true,
    },
  ],
};

function decodeHtml(value) {
  return String(value ?? "")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&amp;/g, "&");
}

function readSourceData() {
  return STATIC_DATA;
}

function matchOne(html, regex, fallback = "") {
  const match = html.match(regex);
  return match ? decodeHtml(match[1]).trim() : fallback;
}

function collectMatches(html, regex) {
  return Array.from(html.matchAll(regex)).map((match) => decodeHtml(match[1]).trim()).filter(Boolean);
}

function blockValue(html, label) {
  const re = new RegExp(`<span class="meta-label">${label}</span>\\s*<div class="meta-value">(.*?)</div>`, "is");
  const raw = matchOne(html, re, "");
  return decodeHtml(raw.replace(/<a[^>]*href="([^"]+)"[^>]*>.*?<\/a>/is, "$1").replace(/<[^>]+>/g, " "));
}

function contentText(html) {
  const match = html.match(/<div class="content-copy[^"]*">([\s\S]*?)<\/div>\s*<\/article>/i)
    || html.match(/<article class="content-panel">[\s\S]*?<p class="section-intro">.*?<\/p>([\s\S]*?)<\/article>/i);
  if (!match) return "";
  const segment = match[1];
  const parts = [];
  for (const para of segment.matchAll(/<p>([\s\S]*?)<\/p>/gi)) {
    parts.push(decodeHtml(para[1].replace(/<[^>]+>/g, " ")).trim());
  }
  for (const list of segment.matchAll(/<ul class="detail-list">([\s\S]*?)<\/ul>/gi)) {
    const items = Array.from(list[1].matchAll(/<li>([\s\S]*?)<\/li>/gi)).map((m) => `• ${decodeHtml(m[1].replace(/<[^>]+>/g, " ")).trim()}`);
    parts.push(items.join("\n"));
  }
  return parts.filter(Boolean).join("\n");
}

function readDataFromStaticPages() {
  const files = fs.readdirSync(root).filter((file) => /^curso-.*\.html$/i.test(file));
  const all = files.map((file) => {
    const html = fs.readFileSync(path.join(root, file), "utf8");
    const title = matchOne(html, /<h1[^>]*>([\s\S]*?)<\/h1>/i, slugToLabel(file).replace(/\.Html$/i, ""));
    const chips = collectMatches(html, /<span class="glass inline-flex[\s\S]*?<span class="material-symbols-outlined text-\[16px\]">verified<\/span>([\s\S]*?)<\/span>/gi);
    const tipo = chips[0] || "Programa";
    const url = blockValue(html, "Referencia") || blockValue(html, "Ver contenido") || matchOne(html, /href="(https?:\/\/(?:youtu\.be|www\.youtube\.com)[^"]+)"/i, "");
    const isYoutube = /youtu\.?be|youtube\.com/i.test(url);
    const modalidad = chips[1] || matchOne(html, /Modalidad<\/p><p[^>]*>([\s\S]*?)<\/p>/i, "No especificada");
    const duracion = chips[2] || (isYoutube ? "Video YouTube" : "");
    const precio = chips[chips.length - 1] || blockValue(html, "Precio / inversión") || "Consultar";
    const docente = matchOne(html, /Docente<\/p><p[^>]*>([\s\S]*?)<\/p>/i, "Equipo INSTEIP");
    const lugar = matchOne(html, /Lugar \/ acceso<\/p><p[^>]*>([\s\S]*?)<\/p>/i, isYoutube ? "YouTube" : "Lince, Lima");
    const resumen = matchOne(html, /<p class="mt-4 max-w-3xl text-\[15px\] leading-8 text-white\/78 md:text-\[17px\]">([\s\S]*?)<\/p>/i, "");
    const descripcion = contentText(html);
    const inscripciones = blockValue(html, "Inscripciones");
    const categoria = /taller/i.test(tipo)
      ? "taller"
      : isYoutube
        ? (/master class|conferencia/i.test(tipo) ? "masterclass" : "tutorial")
        : "formacion";
    const onlineDisponible = /online/i.test(modalidad) || isYoutube;
    const sheet = isYoutube ? "Tutoriales - Master Class" : "Cursos Presenciales";
    return {
      id: file.replace(/\.html$/i, ""),
      slug: file.replace(/\.html$/i, ""),
      fileName: file,
      title,
      tipo,
      categoria,
      modalidad,
      duracion,
      horario: matchOne(html, /Duración y horario<\/p><p[^>]*>([\s\S]*?)<\/p>/i, ""),
      lugar,
      docente,
      descripcion,
      resumen,
      precio,
      inscripciones,
      url,
      ctaHref: isYoutube ? url : `https://wa.me/51939371250?text=${encodeURIComponent(`Hola, quiero información sobre ${title}`)}`,
      ctaLabel: isYoutube ? "Ver contenido" : "Inscribirme por WhatsApp",
      sheet,
      formato: isYoutube ? "Video YouTube" : "",
      onlineDisponible,
    };
  });

  return {
    presenciales: all.filter((item) => !/youtu\.?be/i.test(item.url || "") && !/online/i.test(item.modalidad || "")),
    online: all.filter((item) => /youtu\.?be/i.test(item.url || "") || /online/i.test(item.modalidad || "")),
  };
}

function esc(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function slugToLabel(value) {
  return value
    .replace(/^curso-/, "")
    .replace(/\.html$/i, "")
    .replace(/-/g, " ")
    .replace(/\b\w/g, (m) => m.toUpperCase());
}

function cleanText(value) {
  return String(value ?? "")
    .replace(/\s+/g, " ")
    .replace(/\s+([,:;.])/g, "$1")
    .trim();
}

function normalizeTitle(title) {
  return cleanText(title)
    .replace(/^Taller\s+:/i, "Taller:")
    .replace(/\bStrecing\b/gi, "Stretching");
}

function normalizeDuration(value) {
  return cleanText(value)
    .replace(/\b12 mes\b/i, "12 meses")
    .replace(/\b2 mes\b/i, "2 meses");
}

function normalizeModalidad(value) {
  const text = cleanText(value);
  if (/presencial\s*\/\s*semi presencial\s*\/\s*on line/i.test(text)) {
    return "Presencial / Semi presencial / On line";
  }
  if (/semi presencial|on line/i.test(text) || (/presencial/i.test(text) && /online/i.test(text))) {
    return "Presencial / Semi presencial / On line";
  }
  return text || "No especificada";
}

function normalizePrice(value) {
  return cleanText(value)
    .replace(/^Inversion\b/i, "Inversión")
    .replace(/^Matricula\b/i, "Matrícula")
    .replace(/\bMensualidadad\b/gi, "Mensualidad")
    .replace(/\s*:\s*/g, ": ")
    .replace(/\s{2,}/g, " ");
}

function normalizeSummary(value) {
  return cleanText(value)
    .replace(/\.\.\.$/, "");
}

function normalizeDocente(value) {
  return cleanText(value)
    .replace(/^Ponente\.?\s*/i, "")
    .replace(/^Mgtr\.\s+Lic\.\s+/i, "Mgtr. Lic. ");
}

function excerptFromDescription(value, maxLength = 180) {
  const plain = cleanText(String(value || "").replace(/\n+/g, " "));
  if (plain.length <= maxLength) return plain;
  const slice = plain.slice(0, maxLength);
  const safe = slice.slice(0, Math.max(slice.lastIndexOf(" "), 120));
  return `${safe.trim()}...`;
}

function normalizeHorario(value, duracion = "") {
  let text = cleanText(value);
  if (!text) return "";
  if (/video youtube/i.test(text)) return "";
  const durationText = cleanText(duracion);
  while (durationText && text.toLowerCase().startsWith(durationText.toLowerCase())) {
    text = text.slice(durationText.length).replace(/^[·\-–\s]+/, "").trim();
  }
  return text;
}

function parseDescription(text) {
  const lines = String(text || "")
    .split(/\n+/)
    .map((line) => line.trim())
    .filter(Boolean);

  const blocks = [];
  let list = [];

  const flushList = () => {
    if (list.length) {
      blocks.push({ type: "list", items: list.slice() });
      list = [];
    }
  };

  for (const line of lines) {
    if (/^[•✔✅🔸🔹▪📌📅📚💰💳📲🙌🧘👐🦶💆👨‍🏫⏰🎓✨🔥🌬️⚠👉🔹🏃💪-]/.test(line)) {
      list.push(line.replace(/^[•✔✅🔸🔹▪📌📅📚💰💳📲🙌🧘👐🦶💆👨‍🏫⏰🎓✨🔥🌬️⚠👉🔹🏃💪-]+\s*/, "").trim());
    } else {
      flushList();
      blocks.push({ type: "paragraph", text: line });
    }
  }
  flushList();
  return blocks;
}

function makeDisplayItem(item) {
  const title = normalizeTitle(item.title);
  const summary = normalizeSummary(excerptFromDescription(item.resumen || item.descripcion || title));
  const tipo = cleanText(item.tipo || "Programa");
  const isYoutube = /youtu\.?be/i.test(item.url || item.ctaHref || "");
  const kind = item.kind || (isYoutube ? "online" : "presencial");
  const modalidad = isYoutube ? "Online" : normalizeModalidad(item.modalidad);
  const duracion = isYoutube ? (cleanText(item.formato || "Video YouTube")) : normalizeDuration(item.duracion || item.formato || "");
  const horario = isYoutube ? "" : normalizeHorario(item.horario || "", duracion);
  const precio = normalizePrice(item.precio || "Consultar");
  const docente = normalizeDocente(item.docente || "Equipo INSTEIP");
  const lugar = cleanText(item.lugar || "Lince, Lima");
  const descripcion = String(item.descripcion || "").trim();
  const section = kind === "online"
    ? /seminario/i.test(tipo)
      ? "Seminario online"
      : /taller/i.test(tipo)
        ? "Taller online"
        : "Curso online"
    : /taller/i.test(tipo)
      ? "Taller presencial"
      : "Formación presencial";
  const backLink = kind === "online" ? "./cursos-online.html" : "./cursos-presenciales.html";
  const backLabel = kind === "online" ? "Volver a cursos online" : "Volver a cursos presenciales";
  return {
    ...item,
    kind,
    title,
    summary,
    tipo,
    modalidad,
    duracion,
    horario,
    precio,
    docente,
    lugar,
    descripcion,
    blocks: parseDescription(descripcion),
    isYoutube,
    section,
    backLink,
    backLabel,
    displayUrl: item.url || "",
    image: item.image || imageForItem(item),
    imageAlt: item.imageAlt || `${title} - imagen referencial`,
  };
}

function makeTheme(item) {
  if (item.isYoutube) {
    return {
      accent: "#d4553b",
      accentSoft: "rgba(212,85,59,.14)",
      badgeBg: "rgba(212,85,59,.14)",
      badgeColor: "#a63d28",
    };
  }
  if (/taller/i.test(item.tipo)) {
    return {
      accent: "#c8973a",
      accentSoft: "rgba(200,151,58,.16)",
      badgeBg: "rgba(200,151,58,.14)",
      badgeColor: "#8d6620",
    };
  }
  return {
    accent: "#1a3a5c",
    accentSoft: "rgba(26,58,92,.12)",
    badgeBg: "rgba(26,58,92,.09)",
    badgeColor: "#1a3a5c",
  };
}

function imageForItem(item) {
  const text = cleanText([item.title, item.tipo, item.categoria, item.modalidad, item.descripcion].join(" ")).toLowerCase();
  if (/auriculoterapia|oreja/.test(text)) {
    return "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=1400&q=80";
  }
  if (/control de peso|peso|metab/.test(text)) {
    return "https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&w=1400&q=80";
  }
  if (/moxib|ventosa/.test(text)) {
    return "https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&w=1400&q=80";
  }
  if (/est[eé]tica|facial/.test(text)) {
    return "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=1400&q=80";
  }
  if (/masaje|digitopresi|stretching|par[aá]lisis facial|reflexolog/.test(text)) {
    return "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=1400&q=80";
  }
  if (/tung|seminario/.test(text)) {
    return "https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&w=1400&q=80";
  }
  if (/acupuntura/.test(text)) {
    return "https://images.unsplash.com/photo-1505751172876-fa1923c5c528?auto=format&fit=crop&w=1400&q=80";
  }
  return "https://images.unsplash.com/photo-1516321497487-e288fb19713f?auto=format&fit=crop&w=1400&q=80";
}

function relatedItems(allItems, current) {
  return allItems
    .filter((item) => item.fileName !== current.fileName)
    .filter((item) => item.categoria === current.categoria || item.sheet === current.sheet)
    .slice(0, 3)
    .map(makeDisplayItem);
}

function renderBlocks(blocks) {
  return blocks.map((block) => {
    if (block.type === "list") {
      return `<ul class="detail-list space-y-3 rounded-[24px] border border-slate-200/80 bg-slate-50/90 p-5 md:p-6">${block.items.map((item) => `<li class="flex gap-3 text-[15px] leading-7 text-slate-700"><span class="material-symbols-outlined mt-0.5 text-[18px] text-[#1a4f70]">check_circle</span><span>${esc(item)}</span></li>`).join("")}</ul>`;
    }
    return `<p class="text-[15px] leading-8 text-slate-700 md:text-[16px]">${esc(block.text)}</p>`;
  }).join("\n");
}

function detailPage(item, allItems) {
  const entry = makeDisplayItem(item);
  const chips = [entry.tipo, entry.modalidad, entry.duracion, entry.precio].filter(Boolean);
  const related = relatedItems(allItems, entry);
  const urlLabel = entry.isYoutube ? "Ver contenido" : "Referencia";
  const ctaLabel = entry.isYoutube ? "Abrir contenido" : "Inscribirme por WhatsApp";
  const isOnlineDetail = entry.kind === "online";
  const heroIcon = entry.isYoutube
    ? "smart_display"
    : /seminario/i.test(entry.tipo)
      ? "cast_for_education"
      : /taller/i.test(entry.tipo)
        ? "construction"
        : "workspace_premium";
  const heroKicker = /seminario/i.test(entry.tipo)
    ? "Seminario online con acceso inmediato"
    : /taller/i.test(entry.tipo)
      ? "Taller online con acceso inmediato"
      : "Curso online con acceso inmediato";
  const durationStat = cleanText(entry.formato || entry.duracion || "Consultar disponibilidad")
    .replace(/\b(\d+)\s*h\b/gi, "$1 horas")
    .replace(/\b(\d+)\s*hr?s?\b/gi, "$1 horas");
  const modalidadStat = /online/i.test(entry.modalidad || "") && /disponibilidad inmediata/i.test(entry.horario || "")
    ? "Online y disponible de inmediato"
    : entry.modalidad || "Online";
  const accessStat = entry.lugar || [entry.duracion, entry.horario].filter(Boolean).join(" · ") || "Acceso online desde cualquier lugar";
  const idealAudience = /seminario/i.test(entry.tipo)
    ? "Profesionales que buscan profundizar en un tema específico con aplicación clínica directa."
    : /taller/i.test(entry.tipo)
      ? "Profesionales y estudiantes que quieren aplicar recursos puntuales con un enfoque práctico."
      : "Profesionales y estudiantes que quieren aplicar el contenido con una base clara y ordenada.";
  const startNote = /disponibilidad inmediata/i.test(entry.horario || "")
    ? `Disponibilidad inmediata y acceso por ${entry.duracion || "tiempo limitado"}.`
    : [entry.horario, entry.duracion].filter(Boolean).join(" · ") || "Consultar disponibilidad de inicio.";
  return `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${esc(entry.title)} | INSTEIP</title>
  <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap" rel="stylesheet">
  <link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@24,500,0,0" rel="stylesheet">
  <script src="https://cdn.jsdelivr.net/npm/gsap@3.13.0/dist/gsap.min.js"></script>
  <style>
    html, body { font-family:"Inter",sans-serif; background:#f8fafc; color:#0f172a; overflow-x:hidden; scroll-behavior:smooth; margin:0; min-width:0; width:100%; }
    * { box-sizing:border-box; }
    img { display:block; max-width:100%; }
    a, button { touch-action:manipulation; }
    .material-symbols-outlined { vertical-align:middle; line-height:1; font-variation-settings:"FILL" 0,"wght" 500,"GRAD" 0,"opsz" 24; }
    .glass { background:rgba(255,255,255,.08); backdrop-filter:blur(14px); -webkit-backdrop-filter:blur(14px); border:1px solid rgba(255,255,255,.12); }
    .card-modern { position:relative; overflow:hidden; border-radius:1.5rem; border:1px solid rgba(226,232,240,.9); background:#fff; box-shadow:0 16px 40px rgba(15,23,42,.06); transition:transform .35s ease, box-shadow .35s ease; }
    .card-modern:hover { transform:translateY(-8px); box-shadow:0 24px 60px rgba(15,23,42,.12); }
    .card-modern::before { content:""; position:absolute; inset:0; background:linear-gradient(180deg, rgba(26,79,112,.03), transparent 35%); pointer-events:none; }
    .course-hero { background:radial-gradient(circle at 14% 18%, rgba(249,115,22,.22), transparent 22%), radial-gradient(circle at 82% 14%, rgba(96,165,250,.18), transparent 24%), linear-gradient(135deg, #0b1624 0%, #133250 48%, #1b5276 100%); }
    .accent-ring { box-shadow:0 0 0 1px rgba(255,255,255,.08) inset; }
    .hero-shell { position:relative; z-index:1; display:grid; gap:1.5rem; align-items:start; }
    .hero-copy-panel { display:flex; flex-direction:column; justify-content:space-between; gap:1.5rem; }
    .hero-kicker { display:inline-flex; align-items:center; gap:.65rem; width:max-content; max-width:100%; padding:.78rem 1.05rem; border-radius:999px; border:1px solid rgba(255,255,255,.14); background:rgba(255,255,255,.1); color:rgba(255,255,255,.94); font-size:11px; font-weight:900; letter-spacing:.18em; text-transform:uppercase; box-shadow:inset 0 1px 0 rgba(255,255,255,.1); }
    .hero-heading { max-width:42rem; display:grid; gap:1rem; }
    .hero-summary { max-width:41rem; color:rgba(255,255,255,.82); font-size:15px; line-height:1.9; }
    .hero-contact-line { color:rgba(255,255,255,.56); font-size:12px; font-weight:800; letter-spacing:.16em; text-transform:uppercase; }
    .hero-chip-row { display:flex; flex-wrap:wrap; gap:.65rem; }
    .hero-chip { display:inline-flex; align-items:center; gap:.48rem; padding:.72rem .92rem; border-radius:999px; background:rgba(255,255,255,.09); border:1px solid rgba(255,255,255,.1); color:#fff; font-size:11px; font-weight:800; letter-spacing:.08em; text-transform:uppercase; }
    .hero-chip .material-symbols-outlined { font-size:16px; color:#7dd3fc; }
    .hero-cta-row { display:flex; flex-wrap:wrap; gap:.9rem; align-items:center; }
    .hero-cta-primary { display:inline-flex; align-items:center; justify-content:center; gap:.6rem; min-height:52px; padding:0 1.3rem; border-radius:999px; background:linear-gradient(135deg, #f97316, #fb923c); color:#fff; font-size:14px; font-weight:900; box-shadow:0 18px 34px rgba(249,115,22,.28); transition:transform .25s ease, box-shadow .25s ease, filter .25s ease; }
    .hero-cta-primary:hover { transform:translateY(-2px); box-shadow:0 24px 42px rgba(249,115,22,.34); filter:saturate(1.06); }
    .hero-cta-secondary { display:inline-flex; align-items:center; justify-content:center; gap:.6rem; min-height:52px; padding:0 1.25rem; border-radius:999px; background:rgba(255,255,255,.08); border:1px solid rgba(255,255,255,.14); color:#fff; font-size:14px; font-weight:800; transition:transform .25s ease, background .25s ease, border-color .25s ease; }
    .hero-cta-secondary:hover { transform:translateY(-2px); background:rgba(255,255,255,.14); border-color:rgba(255,255,255,.22); }
    .hero-stats { display:grid; gap:.85rem; grid-template-columns:repeat(2, minmax(0, 1fr)); }
    .hero-stat { position:relative; overflow:hidden; border-radius:1.45rem; padding:1rem 1rem 1.05rem; border:1px solid rgba(255,255,255,.12); background:linear-gradient(180deg, rgba(255,255,255,.1), rgba(255,255,255,.06)); box-shadow:inset 0 1px 0 rgba(255,255,255,.08); }
    .hero-stat::before { content:""; position:absolute; inset:auto -18% 0 auto; width:120px; height:120px; border-radius:999px; background:radial-gradient(circle, rgba(125,211,252,.16), transparent 70%); pointer-events:none; }
    .hero-stat-label { display:inline-flex; align-items:center; gap:.45rem; color:rgba(255,255,255,.58); font-size:10px; font-weight:900; letter-spacing:.16em; text-transform:uppercase; }
    .hero-stat-label .material-symbols-outlined { font-size:15px; color:#7dd3fc; }
    .hero-stat-value { margin-top:.6rem; color:#fff; font-size:17px; font-weight:800; line-height:1.5; }
    .hero-visual-panel { position:relative; display:flex; flex-direction:column; gap:1rem; min-width:0; align-self:stretch; }
    .hero-poster-shell { position:relative; flex:none; min-height:0; overflow:hidden; border-radius:2rem; padding:0; border:1px solid rgba(255,255,255,.12); background:linear-gradient(180deg, rgba(255,255,255,.14), rgba(255,255,255,.05)); box-shadow:0 24px 60px rgba(2,6,23,.2); }
    .hero-poster-shell::before { content:""; position:absolute; inset:0; background:radial-gradient(circle at top, rgba(255,255,255,.1), transparent 42%); pointer-events:none; }
    .hero-poster-stage { position:relative; display:block; min-height:0; height:auto; border-radius:1.55rem; padding:0; background:linear-gradient(180deg, rgba(238,246,252,.96), rgba(220,233,244,.94)); box-shadow:inset 0 1px 0 rgba(255,255,255,.9); line-height:0; }
    .hero-poster-image { display:block; width:100%; height:auto; max-height:none; object-fit:contain; object-position:center center; filter:drop-shadow(0 24px 36px rgba(15,23,42,.16)); border-radius:1.55rem; }
    .hero-poster-meta { position:static; margin-top:.9rem; display:flex; flex-wrap:wrap; align-items:flex-end; justify-content:space-between; gap:.75rem; padding:1rem 1.05rem; border-radius:1.4rem; background:rgba(8,15,26,.72); border:1px solid rgba(255,255,255,.08); backdrop-filter:blur(10px); }
    .hero-poster-meta p { margin:0; }
    .hero-poster-caption { color:rgba(255,255,255,.62); font-size:10px; font-weight:900; letter-spacing:.18em; text-transform:uppercase; }
    .hero-poster-title { margin-top:.35rem !important; color:#fff; font-size:15px; font-weight:800; line-height:1.45; max-width:18rem; }
    .hero-poster-price { color:#fde68a; font-size:1.2rem; font-weight:900; letter-spacing:-.04em; }
    .hero-side-note { display:grid; gap:.75rem; grid-template-columns:repeat(2, minmax(0, 1fr)); }
    .hero-note-card { border-radius:1.3rem; border:1px solid rgba(255,255,255,.12); background:rgba(255,255,255,.08); padding:.95rem 1rem; }
    .hero-note-label { color:rgba(255,255,255,.54); font-size:10px; font-weight:900; letter-spacing:.16em; text-transform:uppercase; }
    .hero-note-value { margin-top:.45rem; color:#fff; font-size:14px; font-weight:800; line-height:1.55; }
    .floating-wa { position:fixed; right:16px; bottom:18px; z-index:9999; }
    .wa-button { display:grid; place-items:center; width:60px; height:60px; border-radius:999px; background:#22c55e; color:#fff; box-shadow:0 18px 34px rgba(34,197,94,.28); transition:transform .25s ease, box-shadow .25s ease; }
    .wa-button:hover { transform:translateY(-3px) scale(1.02); box-shadow:0 24px 44px rgba(34,197,94,.34); }
    .wa-button svg { width:29px; height:29px; fill:currentColor; }
    .embed-mode #navbar { position:static; padding-top:0; padding-inline:0; }
    .embed-mode #navbar > div { max-width:none; border-radius:0 0 24px 24px; box-shadow:0 12px 34px rgba(15,23,42,.08); }
    .embed-mode main { max-width:none; padding-top:12px; padding-inline:12px; }
    .embed-mode .floating-wa { right:12px; bottom:12px; }
    .embed-mode .course-hero { border-radius:26px; }
    @media (max-width: 1023px) {
      .card-modern:hover { transform:none; box-shadow:0 16px 40px rgba(15,23,42,.06); }
    }
    @media (max-width: 767px) {
      #navbar { position:static; padding:10px 10px 0; }
      #navbar > div { gap:10px; border-radius:22px; padding:12px; }
      #navbar a { font-size:13px !important; }
      .course-hero { border-radius:28px; }
      .hero-shell { gap:1.15rem; }
      .hero-kicker { width:100%; justify-content:center; }
      .hero-summary { font-size:14px; line-height:1.75; }
      .hero-contact-line { font-size:11px; line-height:1.8; }
      .hero-chip-row { gap:.5rem; }
      .hero-chip { padding:.64rem .8rem; font-size:10px; }
      .hero-cta-row { display:grid; grid-template-columns:1fr; }
      .hero-cta-primary, .hero-cta-secondary { width:100%; }
      .hero-stats, .hero-side-note { grid-template-columns:1fr; }
      .hero-poster-shell { padding:0; }
      .hero-poster-stage { min-height:0; height:auto; padding:0; }
      .hero-poster-image { max-height:none; }
      .hero-poster-meta { margin-top:.75rem; }
      .floating-wa { right:12px; bottom:12px; }
      .wa-button { width:54px; height:54px; }
      .wa-button svg { width:24px; height:24px; }
    }
  </style>
</head>
<body class="bg-slate-50 text-slate-900">
  <div class="min-h-screen">
    <nav id="navbar" class="sticky top-0 z-50 px-3 pt-3 md:px-5">
      <div class="mx-auto flex w-full max-w-7xl flex-wrap items-center justify-between gap-3 rounded-[28px] border border-slate-200/80 bg-white/88 px-4 py-3 shadow-[0_18px_60px_rgba(15,23,42,.08)] backdrop-blur-xl transition-all duration-300 md:px-6">
        <a href="./index.html" class="flex min-w-0 items-center gap-3 text-decoration-none">
          <span class="grid h-12 w-12 place-items-center rounded-[18px] bg-[#1a4f70] text-white shadow-[0_14px_28px_rgba(26,79,112,.28)]"><span class="material-symbols-outlined text-[24px]">school</span></span>
          <span class="flex min-w-0 flex-col"><span class="text-[14px] font-black uppercase tracking-[0.28em] text-[#1a3a5c] sm:tracking-[0.34em]">INSTEIP</span><span class="text-[10px] uppercase tracking-[0.18em] text-slate-500 sm:text-[11px] sm:tracking-[0.22em]">Cursos y terapias integrales</span></span>
        </a>
        <div class="grid w-full grid-cols-2 gap-2 sm:flex sm:w-auto sm:flex-wrap sm:items-center">
          <a href="./index.html" class="rounded-full px-4 py-2 text-center text-[14px] font-bold text-slate-700 transition hover:bg-slate-100 hover:text-[#1a4f70]">Inicio</a>
          <a href="./cursos-presenciales.html" class="rounded-full px-4 py-2 text-center text-[14px] font-bold text-slate-700 transition hover:bg-slate-100 hover:text-[#1a4f70]">Presenciales</a>
          <a href="./cursos-online.html" class="rounded-full px-4 py-2 text-center text-[14px] font-bold text-slate-700 transition hover:bg-slate-100 hover:text-[#1a4f70]">Online</a>
          <a href="./productos.html" class="rounded-full px-4 py-2 text-center text-[14px] font-bold text-slate-700 transition hover:bg-slate-100 hover:text-[#1a4f70]">Productos</a>
        </div>
      </div>
    </nav>
    <main class="mx-auto flex w-full max-w-7xl flex-col gap-5 px-3 pb-14 pt-3 md:gap-6 md:px-5 md:pb-16 md:pt-6">
      <section data-reveal class="course-hero relative overflow-hidden rounded-[28px] p-4 md:rounded-[34px] md:p-8 lg:p-10">
        <div class="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,.08),transparent_42%)]"></div>
        <div class="absolute -left-24 top-12 h-64 w-64 rounded-full bg-[radial-gradient(circle,rgba(249,115,22,.18),transparent_70%)] blur-2xl"></div>
        <div class="absolute -right-24 bottom-8 h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(125,211,252,.14),transparent_70%)] blur-2xl"></div>
        <div class="hero-shell lg:grid-cols-[minmax(0,1.02fr)_minmax(360px,.98fr)]">
          <div class="hero-copy-panel">
            <div class="space-y-5">
              <div class="hero-kicker"><span class="material-symbols-outlined text-[17px]">${heroIcon}</span>${esc(isOnlineDetail ? heroKicker : entry.section)}</div>
              <div class="hero-heading">
                <h1 class="max-w-4xl text-balance text-[2.25rem] font-black leading-[.94] tracking-[-0.06em] text-white sm:text-[2.9rem] md:text-[4.4rem]">${esc(entry.title)}</h1>
                <p class="hero-summary">${esc(entry.summary)}</p>
                <p class="hero-contact-line">Contacto directo: ${esc(INSCRIPCIONES)} | ${esc(CONTACT_EMAIL)}</p>
              </div>
              <div class="hero-chip-row">
                <span class="hero-chip"><span class="material-symbols-outlined">${/seminario/i.test(entry.tipo) ? "cast_for_education" : /taller/i.test(entry.tipo) ? "construction" : "school"}</span>${esc(/seminario/i.test(entry.tipo) ? "Seminario online" : /taller/i.test(entry.tipo) ? "Taller online" : "Curso certificado")}</span>
                <span class="hero-chip"><span class="material-symbols-outlined">laptop_mac</span>${esc(entry.modalidad || "Online")}</span>
                <span class="hero-chip"><span class="material-symbols-outlined">schedule</span>${esc(entry.duracion || "Acceso inmediato")}</span>
                <span class="hero-chip"><span class="material-symbols-outlined">payments</span>${esc(entry.precio || "Consultar")}</span>
              </div>
            </div>
            <div class="space-y-5">
              <div class="hero-cta-row">
                <a href="${esc(entry.ctaHref)}" target="_blank" rel="noopener noreferrer" class="hero-cta-primary"><span class="material-symbols-outlined text-[18px]">${entry.isYoutube ? "play_arrow" : "forum"}</span>${esc(ctaLabel)}</a>
                <a href="#contenido-programa" class="hero-cta-secondary"><span class="material-symbols-outlined text-[18px]">auto_stories</span>${esc(entry.isYoutube ? "Ver contenido" : "Ver contenido del programa")}</a>
                <a href="${esc(entry.backLink)}" class="hero-cta-secondary"><span class="material-symbols-outlined text-[18px]">arrow_back</span>${esc(entry.backLabel)}</a>
              </div>
              <div class="hero-stats">
                <div class="hero-stat">
                  <span class="hero-stat-label"><span class="material-symbols-outlined">person</span>Docente</span>
                  <div class="hero-stat-value">${esc(entry.docente)}</div>
                </div>
                <div class="hero-stat">
                  <span class="hero-stat-label"><span class="material-symbols-outlined">timer</span>Duración</span>
                  <div class="hero-stat-value">${esc(durationStat)}</div>
                </div>
                <div class="hero-stat">
                  <span class="hero-stat-label"><span class="material-symbols-outlined">verified</span>Modalidad</span>
                  <div class="hero-stat-value">${esc(modalidadStat)}</div>
                </div>
                <div class="hero-stat">
                  <span class="hero-stat-label"><span class="material-symbols-outlined">public</span>Acceso</span>
                  <div class="hero-stat-value">${esc(accessStat)}</div>
                </div>
              </div>
            </div>
          </div>
          <aside class="hero-visual-panel">
            <div class="hero-poster-shell">
              <div class="hero-poster-stage">
                <img src="${esc(entry.image)}" alt="${esc(entry.imageAlt)}" class="hero-poster-image" loading="lazy">
              </div>
              <div class="hero-poster-meta">
                <div>
                  <p class="hero-poster-caption">Imagen principal del programa</p>
                  <p class="hero-poster-title">Pieza visual del programa presentada completa, centrada y con mejor protagonismo.</p>
                </div>
                <p class="hero-poster-price">${esc(entry.precio || "Consultar")}</p>
              </div>
            </div>
            <div class="hero-side-note">
              <div class="hero-note-card">
                <p class="hero-note-label">Ideal para</p>
                <p class="hero-note-value">${esc(idealAudience)}</p>
              </div>
              <div class="hero-note-card">
                <p class="hero-note-label">Inicio</p>
                <p class="hero-note-value">${esc(startNote)}</p>
              </div>
            </div>
          </aside>
        </div>
      </section>
      <section class="grid gap-5 lg:grid-cols-[minmax(0,1.12fr)_360px] lg:gap-6">
        <article id="contenido-programa" data-reveal class="card-modern p-4 sm:p-5 md:p-8">
          <div class="mb-5 flex items-start gap-3"><span class="grid h-11 w-11 shrink-0 place-items-center rounded-[18px] bg-[#eaf3f8] text-[#1a4f70] sm:h-12 sm:w-12"><span class="material-symbols-outlined text-[20px] sm:text-[22px]">menu_book</span></span><div><h2 class="text-[1.6rem] font-black tracking-[-0.04em] text-slate-900 sm:text-[1.9rem] md:text-[2.3rem]">Contenido del programa</h2><p class="mt-1 text-[13px] leading-6 text-slate-500 md:text-[15px] md:leading-7">Ficha clara, más visual y alineada con la estética general del sitio.</p></div></div>
          <div class="content-copy space-y-5">${renderBlocks(entry.blocks)}</div>
        </article>
        <aside class="space-y-6">
          <div data-reveal class="card-modern p-4 sm:p-5 md:p-6">
            <div class="mb-5 flex items-center gap-3"><span class="grid h-11 w-11 place-items-center rounded-[18px] bg-slate-100 text-[#1a4f70]"><span class="material-symbols-outlined text-[21px]">dashboard_customize</span></span><h2 class="text-[1.45rem] font-black tracking-[-0.04em] text-slate-900 sm:text-[1.7rem]">Ficha rápida</h2></div>
            <div class="space-y-3">
              <div class="rounded-[24px] border border-slate-200/80 bg-slate-50/85 p-4"><span class="meta-label text-[11px] font-extrabold uppercase tracking-[0.18em] text-slate-400">Tipo</span><div class="meta-value mt-2 text-[15px] font-bold leading-7 text-slate-900">${esc(entry.tipo)}</div></div>
              <div class="rounded-[24px] border border-slate-200/80 bg-slate-50/85 p-4"><span class="meta-label text-[11px] font-extrabold uppercase tracking-[0.18em] text-slate-400">Precio / inversión</span><div class="meta-value mt-2 text-[15px] font-bold leading-7 text-slate-900">${esc(entry.precio || "Consultar")}</div></div>
              <div class="rounded-[24px] border border-slate-200/80 bg-slate-50/85 p-4"><span class="meta-label text-[11px] font-extrabold uppercase tracking-[0.18em] text-slate-400">Inscripciones</span><div class="meta-value mt-2 text-[15px] font-bold leading-7 text-slate-900">${esc(entry.inscripciones || "+51 939 371 250")}</div></div>
              ${entry.displayUrl ? `<div class="rounded-[24px] border border-slate-200/80 bg-slate-50/85 p-4"><span class="meta-label text-[11px] font-extrabold uppercase tracking-[0.18em] text-slate-400">${esc(urlLabel)}</span><div class="meta-value mt-2 text-[15px] font-bold leading-7 text-slate-900"><a href="${esc(entry.displayUrl)}" target="_blank" rel="noopener noreferrer" class="break-all text-[#1a4f70] hover:underline">${esc(entry.displayUrl)}</a></div></div>` : ""}
            </div>
          </div>
          ${related.length ? `<div data-reveal class="card-modern p-4 sm:p-5 md:p-6"><div class="mb-5 flex items-center gap-3"><span class="grid h-11 w-11 place-items-center rounded-[18px] bg-slate-100 text-[#1a4f70]"><span class="material-symbols-outlined text-[21px]">interests</span></span><h2 class="text-[1.45rem] font-black tracking-[-0.04em] text-slate-900 sm:text-[1.6rem]">También te puede interesar</h2></div><div class="space-y-3">${related.map((rel) => `<a href="./${esc(rel.fileName)}" class="block rounded-[24px] border border-slate-200/80 bg-slate-50/80 p-4 transition hover:-translate-y-0.5 hover:border-slate-300 hover:bg-white hover:shadow-[0_16px_30px_rgba(15,23,42,.07)]"><p class="text-[11px] font-extrabold uppercase tracking-[0.18em] text-slate-400">${esc(rel.tipo)}</p><p class="mt-2 text-[15px] font-bold leading-6 text-slate-900 sm:text-[16px] sm:leading-7">${esc(rel.title)}</p></a>`).join("")}</div></div>` : ""}
        </aside>
      </section>
    </main>
  </div>
  <a class="floating-wa" href="https://wa.me/51939371250?text=${encodeURIComponent(`Hola, quiero información sobre ${entry.title}`)}" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp"><span class="wa-button"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.52 3.48A11.78 11.78 0 0 0 12.07 0C5.5 0 .16 5.34.16 11.91c0 2.1.55 4.15 1.6 5.96L0 24l6.3-1.66a11.9 11.9 0 0 0 5.77 1.47h.01c6.57 0 11.91-5.34 11.91-11.91 0-3.18-1.24-6.17-3.47-8.42Zm-8.45 18.3h-.01a9.9 9.9 0 0 1-5.04-1.38l-.36-.21-3.74.98 1-3.65-.24-.38a9.88 9.88 0 0 1-1.52-5.23C2.16 6.45 6.61 2 12.07 2a9.83 9.83 0 0 1 6.98 2.89 9.8 9.8 0 0 1 2.89 6.98c0 5.46-4.45 9.91-9.87 9.91Zm5.43-7.42c-.3-.15-1.77-.87-2.04-.96-.27-.1-.46-.15-.66.15-.2.3-.76.96-.93 1.16-.17.2-.34.22-.64.07-.3-.15-1.26-.46-2.4-1.47-.89-.79-1.49-1.76-1.66-2.06-.17-.3-.02-.46.13-.61.14-.14.3-.34.45-.51.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.66-1.6-.9-2.2-.24-.58-.49-.5-.66-.5h-.57c-.2 0-.52.07-.79.37s-1.03 1-1.03 2.45 1.05 2.85 1.2 3.05c.15.2 2.06 3.15 5 4.41.7.3 1.24.48 1.66.61.7.22 1.34.19 1.85.12.56-.08 1.77-.72 2.02-1.42.25-.7.25-1.31.17-1.43-.07-.12-.27-.2-.57-.35Z"/></svg></span></a>
  <script>
    const navbar = document.getElementById("navbar");
    if (window.self !== window.top) {
      document.body.classList.add("embed-mode");
    }
    window.addEventListener("scroll", () => {
      const inner = navbar?.firstElementChild;
      if (!inner) return;
      if (window.scrollY > 10) {
        inner.classList.add("shadow-[0_24px_70px_rgba(15,23,42,.12)]", "bg-white/92");
      } else {
        inner.classList.remove("shadow-[0_24px_70px_rgba(15,23,42,.12)]", "bg-white/92");
      }
    });
    if (window.gsap) {
      gsap.set("[data-reveal]", { opacity: 0, y: 28 });
      gsap.to("[data-reveal]", { opacity: 1, y: 0, duration: .75, stagger: .12, ease: "power3.out" });
    }
  </script>
</body>
</html>`;
}

function listingPage(kind, items) {
  const isOnline = kind === "online";
  const title = isOnline ? "Cursos Online" : "Cursos Presenciales";
  const eyebrow = isOnline ? "Acceso inmediato y 12 meses" : "Formación presencial en Lima";
  const intro = isOnline
    ? "Cursos, talleres y seminarios online con disponibilidad inmediata, acceso por 12 meses y docentes especializados."
    : "Formaciones y talleres con enfoque práctico, docentes especializados y acompañamiento directo en Lima.";
  const heroCta = isOnline ? "Explorar cursos online" : "Explorar formaciones presenciales";
  const primaryColor = isOnline ? "#2563eb" : "#1a3a5c";
  const groups = isOnline
    ? [
        { key: "curso", label: "Cursos online", filter: (item) => item.categoria === "curso" },
        { key: "taller", label: "Talleres online", filter: (item) => item.categoria === "taller" },
        { key: "seminario", label: "Seminarios online", filter: (item) => item.categoria === "seminario" },
      ]
    : [
        { key: "formacion", label: "Formaciones certificadas", filter: (item) => item.categoria === "formacion" },
        { key: "taller", label: "Talleres intensivos", filter: (item) => item.categoria === "taller" },
      ];

  return `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${esc(title)} | INSTEIP</title>
  <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap" rel="stylesheet">
  <link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@24,500,0,0" rel="stylesheet">
  <script src="https://cdn.jsdelivr.net/npm/gsap@3.13.0/dist/gsap.min.js"></script>
  <style>
    html, body { font-family:"Inter",sans-serif; background:#f8fafc; color:#0f172a; overflow-x:hidden; scroll-behavior:smooth; margin:0; min-width:0; width:100%; }
    * { box-sizing:border-box; }
    img { display:block; max-width:100%; }
    a, button { touch-action:manipulation; }
    .material-symbols-outlined { vertical-align:middle; line-height:1; font-variation-settings:"FILL" 0,"wght" 500,"GRAD" 0,"opsz" 24; }
    .glass { background:rgba(255,255,255,.08); backdrop-filter:blur(14px); -webkit-backdrop-filter:blur(14px); border:1px solid rgba(255,255,255,.12); }
    .card-modern { position:relative; overflow:hidden; border-radius:1.5rem; border:1px solid rgba(226,232,240,.9); background:#fff; box-shadow:0 16px 40px rgba(15,23,42,.06); transition:transform .35s ease, box-shadow .35s ease; }
    .card-modern:hover { transform:translateY(-8px); box-shadow:0 24px 60px rgba(15,23,42,.12); }
    .card-modern::before { content:""; position:absolute; inset:0; background:linear-gradient(180deg, rgba(26,79,112,.03), transparent 35%); pointer-events:none; }
    .course-hero { background:radial-gradient(circle at 15% 20%, rgba(249,115,22,.24), transparent 24%), radial-gradient(circle at 85% 18%, rgba(56,189,248,.18), transparent 26%), linear-gradient(135deg, #0f172a 0%, #14314b 52%, #1a4f70 100%); }
    .embed-mode #navbar { position:static; padding-top:0; padding-inline:0; }
    .embed-mode #navbar > div { max-width:none; border-radius:0 0 24px 24px; box-shadow:0 12px 34px rgba(15,23,42,.08); }
    .embed-mode main { max-width:none; padding-top:12px; padding-inline:12px; }
    @media (max-width: 1023px) {
      .card-modern:hover { transform:none; box-shadow:0 16px 40px rgba(15,23,42,.06); }
    }
    @media (max-width: 767px) {
      #navbar { position:static; padding:10px 10px 0; }
      #navbar > div { gap:10px; border-radius:22px; padding:12px; }
      #navbar a { font-size:13px !important; }
      .course-hero { border-radius:28px; }
    }
  </style>
</head>
<body class="bg-slate-50 text-slate-900">
  <nav id="navbar" class="sticky top-0 z-50 px-3 pt-3 md:px-5">
    <div class="mx-auto flex w-full max-w-7xl flex-wrap items-center justify-between gap-3 rounded-[28px] border border-slate-200/80 bg-white/88 px-4 py-3 shadow-[0_18px_60px_rgba(15,23,42,.08)] backdrop-blur-xl transition-all duration-300 md:px-6">
      <a href="./index.html" class="flex min-w-0 items-center gap-3 text-decoration-none">
        <span class="grid h-12 w-12 place-items-center rounded-[18px] bg-[#1a4f70] text-white shadow-[0_14px_28px_rgba(26,79,112,.28)]"><span class="material-symbols-outlined text-[24px]">school</span></span>
        <span class="flex min-w-0 flex-col"><span class="text-[14px] font-black uppercase tracking-[0.28em] text-[#1a3a5c] sm:tracking-[0.34em]">INSTEIP</span><span class="text-[10px] uppercase tracking-[0.18em] text-slate-500 sm:text-[11px] sm:tracking-[0.22em]">Cursos y terapias integrales</span></span>
      </a>
      <div class="grid w-full grid-cols-2 gap-2 sm:flex sm:w-auto sm:flex-wrap sm:items-center">
        <a href="./index.html" class="rounded-full px-4 py-2 text-center text-[14px] font-bold text-slate-700 transition hover:bg-slate-100 hover:text-[#1a4f70]">Inicio</a>
        <a href="./cursos-presenciales.html" class="rounded-full px-4 py-2 text-center text-[14px] font-bold text-slate-700 transition hover:bg-slate-100 hover:text-[#1a4f70]">Presenciales</a>
        <a href="./cursos-online.html" class="rounded-full px-4 py-2 text-center text-[14px] font-bold text-slate-700 transition hover:bg-slate-100 hover:text-[#1a4f70]">Online</a>
        <a href="./productos.html" class="rounded-full px-4 py-2 text-center text-[14px] font-bold text-slate-700 transition hover:bg-slate-100 hover:text-[#1a4f70]">Productos</a>
      </div>
    </div>
  </nav>
  <main class="mx-auto flex w-full max-w-7xl flex-col gap-6 px-3 pb-14 pt-3 md:gap-8 md:px-5 md:pb-16 md:pt-6">
    <section data-reveal class="course-hero relative overflow-hidden rounded-[28px] p-4 md:rounded-[34px] md:p-8 lg:p-10">
      <div class="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,.08),transparent_42%)]"></div>
      <div class="relative max-w-4xl">
        <div class="inline-flex max-w-full items-center gap-2 rounded-full border border-white/12 bg-white/10 px-4 py-2 text-[10px] font-extrabold uppercase tracking-[0.18em] text-white/90 sm:text-[11px] sm:tracking-[0.22em]"><span class="material-symbols-outlined text-[16px] sm:text-[17px]">auto_awesome</span>${esc(eyebrow)}</div>
        <h1 class="mt-4 max-w-4xl text-balance text-[2rem] font-black leading-[.96] tracking-[-0.05em] text-white sm:text-[2.5rem] md:mt-5 md:text-[4rem]">${esc(title)}</h1>
        <p class="mt-3 max-w-3xl text-[14px] leading-7 text-white/78 md:mt-4 md:text-[17px] md:leading-8">${esc(intro)}</p>
        <p class="mt-3 text-[12px] font-semibold uppercase tracking-[0.16em] text-white/58 md:text-[13px]">Contacto: ${esc(INSCRIPCIONES)} | ${esc(CONTACT_EMAIL)}</p>
        <div class="mt-5 flex flex-col gap-3 sm:mt-6 sm:flex-row sm:flex-wrap">
          <a href="#programas" class="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#f97316] px-5 py-3 text-[14px] font-extrabold text-white shadow-[0_16px_34px_rgba(249,115,22,.26)] transition hover:-translate-y-0.5 hover:bg-[#ea580c] sm:w-auto"><span class="material-symbols-outlined text-[18px]">explore</span>${esc(heroCta)}</a>
          <a href="https://wa.me/51939371250" target="_blank" rel="noopener noreferrer" class="glass inline-flex w-full items-center justify-center gap-2 rounded-full px-5 py-3 text-[14px] font-extrabold text-white transition hover:bg-white/14 sm:w-auto"><span class="material-symbols-outlined text-[18px]">forum</span>WhatsApp de inscripciones</a>
        </div>
      </div>
    </section>
    ${groups.map((group) => {
      const groupItems = items.filter(group.filter).map(makeDisplayItem);
      const groupAccent = !isOnline ? "#1a3a5c" : "#6f94a8";
      const groupAccentSoft = !isOnline
        ? "rgba(26,58,92,.1)"
        : "rgba(111,148,168,.14)";
      const groupAccentBorder = !isOnline
        ? "rgba(26,58,92,.16)"
        : "rgba(111,148,168,.24)";
      if (!groupItems.length) return "";
      return `<section class="space-y-5" id="programas"><div data-reveal class="flex flex-wrap items-end justify-between gap-4"><div class="max-w-3xl"><p class="text-[11px] font-extrabold uppercase tracking-[0.22em] ${isOnline ? "text-[#6f94a8]" : "text-[#1a4f70]"}">${isOnline ? "Oferta digital" : "Formación especializada"}</p><h2 class="mt-2 text-[1.8rem] font-black tracking-[-0.04em] text-slate-900 sm:text-[2rem] md:text-[2.7rem]">${esc(group.label)}</h2><p class="mt-3 text-[14px] leading-7 text-slate-600 md:text-[15px] md:leading-8">${isOnline ? (group.key === "seminario" ? "Seminarios online de especialización con acceso inmediato, 12 meses disponibles y enfoque puntual." : group.key === "taller" ? "Talleres online de corta duración con disponibilidad inmediata y aplicación práctica." : "Cursos online con 12 meses de acceso, disponibilidad inmediata y docentes especializados.") : (group.key === "taller" ? "Un día completo de aprendizaje práctico y certificado en formato full day." : "Programas de varios meses con formación estructurada y certificado al finalizar.")}</p></div></div><div class="grid gap-4 md:grid-cols-2 xl:grid-cols-3">${groupItems.map((item) => `<a data-reveal href="./${esc(item.fileName)}" class="card-modern flex h-full flex-col overflow-hidden"><div class="flex h-[270px] items-center justify-center overflow-hidden border-b border-slate-200/80 bg-[linear-gradient(180deg,#f9fcff_0%,#e3ebf1_100%)] px-0 py-0 sm:h-[320px]"><img src="${esc(item.image)}" alt="${esc(item.title)}" class="h-[102%] w-[102%] object-contain object-center transition duration-500 hover:scale-[1.04]" loading="lazy"></div><div class="flex flex-1 flex-col gap-4 p-4 sm:p-5 md:p-6"><div><h3 class="text-[1.4rem] font-black leading-[1.05] tracking-[-0.04em] text-slate-900 sm:text-[1.65rem]">${esc(item.title)}</h3><p class="mt-3 text-[14px] leading-7 text-slate-600">${esc(item.summary)}</p><div class="mt-4 flex flex-wrap gap-2"><span class="inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-[10px] font-extrabold uppercase tracking-[0.12em]" style="color:${groupAccent}; background:${groupAccentSoft}; border-color:${groupAccentBorder};"><span class="material-symbols-outlined text-[15px]">${/seminario/i.test(item.tipo) ? "cast_for_education" : /taller/i.test(item.tipo) ? "construction" : "auto_stories"}</span>${esc(item.tipo)}</span>${item.modalidad ? `<span class="inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-[10px] font-extrabold uppercase tracking-[0.12em]" style="color:${groupAccent}; background:${groupAccentSoft}; border-color:${groupAccentBorder};"><span class="material-symbols-outlined text-[15px]">laptop_mac</span>${esc(item.modalidad)}</span>` : ""}${item.formato ? `<span class="inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-[10px] font-extrabold uppercase tracking-[0.12em]" style="color:${groupAccent}; background:${groupAccentSoft}; border-color:${groupAccentBorder};"><span class="material-symbols-outlined text-[15px]">timer</span>${esc(item.formato)}</span>` : ""}</div></div><div class="space-y-2 text-[13px] font-semibold text-slate-500">${item.docente ? `<div class="flex items-start gap-2"><span class="material-symbols-outlined text-[17px]" style="color:${groupAccent};">person</span><span>${/\/| y /i.test(item.docente) ? "Docentes" : "Docente"}: ${esc(item.docente)}</span></div>` : ""}${item.modalidad ? `<div class="flex items-start gap-2"><span class="material-symbols-outlined text-[17px]" style="color:${groupAccent};">verified</span><span>Modalidad: ${esc(item.modalidad)}</span></div>` : ""}${item.duracion ? `<div class="flex items-start gap-2"><span class="material-symbols-outlined text-[17px]" style="color:${groupAccent};">schedule</span><span>${isOnline ? "Acceso" : "Duración"}: ${esc(item.duracion)}</span></div>` : ""}${item.horario ? `<div class="flex items-start gap-2"><span class="material-symbols-outlined text-[17px]" style="color:${groupAccent};">calendar_month</span><span>${isOnline ? "Inicio: " : "Horario: "}${esc(item.horario)}</span></div>` : ""}${item.formato ? `<div class="flex items-start gap-2"><span class="material-symbols-outlined text-[17px]" style="color:${groupAccent};">timer</span><span>Horas: ${esc(item.formato)}</span></div>` : ""}</div><div class="mt-auto flex flex-col gap-3 border-t border-slate-200/80 pt-4 sm:flex-row sm:items-center sm:justify-between"><div class="text-[1.05rem] font-black tracking-[-0.03em] sm:text-[1.15rem]" style="color:${groupAccent};">${esc(item.precio || "Consultar")}</div><div class="inline-flex items-center justify-center gap-1 rounded-full px-4 py-2 text-[13px] font-extrabold text-white transition hover:-translate-y-0.5" style="background:${groupAccent}; box-shadow:0 14px 28px ${groupAccentSoft};">Ver detalle<span class="material-symbols-outlined text-[18px]">arrow_forward</span></div></div></div></a>`).join("")}</div></section>`;
    }).join("\n")}
  </main>
  <script>
    const navbar = document.getElementById("navbar");
    if (window.self !== window.top) {
      document.body.classList.add("embed-mode");
    }
    window.addEventListener("scroll", () => {
      const inner = navbar?.firstElementChild;
      if (!inner) return;
      if (window.scrollY > 10) {
        inner.classList.add("shadow-[0_24px_70px_rgba(15,23,42,.12)]", "bg-white/92");
      } else {
        inner.classList.remove("shadow-[0_24px_70px_rgba(15,23,42,.12)]", "bg-white/92");
      }
    });
    if (window.gsap) {
      gsap.set("[data-reveal]", { opacity: 0, y: 28 });
      gsap.to("[data-reveal]", { opacity: 1, y: 0, duration: .75, stagger: .10, ease: "power3.out" });
    }
  </script>
</body>
</html>`;
}

function writeFile(fileName, content) {
  fs.writeFileSync(path.join(root, fileName), content, "utf8");
}

const data = readSourceData();
const allItems = [...data.presenciales, ...data.online]
  .filter((item, index, arr) => arr.findIndex((entry) => entry.fileName === item.fileName) === index)
  .map(makeDisplayItem);

for (const item of allItems) {
  writeFile(item.fileName, detailPage(item, allItems));
}

writeFile("cursos-presenciales.html", listingPage("presenciales", data.presenciales));
writeFile("cursos-online.html", listingPage("online", data.online));

console.log(`Páginas regeneradas: ${allItems.length + 2}`);
