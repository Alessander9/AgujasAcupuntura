const fs = require('fs');

const titles = [
  "Introducción a la Acupuntura Tradicional",
  "Técnicas Básicas de Auriculoterapia",
  "Uso Seguro de Ventosas y Moxibustión",
  "Digitopresión para el Alivio del Dolor Lumbar",
  "Tratamiento de Parálisis Facial con Agujas",
  "Masaje Terapéutico en Fisioterapia",
  "Reflexología Podal: Zonas Clave",
  "Estiramientos y Stretching para la Ciatica",
  "Técnicas de Acupuntura Estética Facial",
  "Evaluación Anatómica para el Terapeuta",
  "Aplicación Práctica del Tung Su",
  "Manejo del Estrés con Puntos de Acupuntura",
  "Téquinas Complementarias para Dolor Cervical",
  "Uso de Balines Magnéticos en Auriculoterapia",
  "Guía de Mapeo de Puntos de Meridianos",
  "Punciones Secas y sus Beneficios",
  "Uso de Lámparas de Infrarrojo en Cabina",
  "Acupuntura Avanzada en Problemas Articulares",
  "Electroacupuntura: Configuraciones Iniciales",
  "Protocolo Completo para Control de Peso"
];

let cardsHtml = '';
titles.forEach((title, index) => {
  cardsHtml += `
      <div class="card-modern group flex flex-col overflow-hidden bg-white hover:border-[#1a4f70]/30" onclick="openVideoModal('https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1')">
        <div class="relative overflow-hidden aspect-video bg-slate-100 flex items-center justify-center border-b border-slate-200">
          <img src="https://images.unsplash.com/photo-1544161515-${String(index * 10).padStart(4, '0')}4ab6ce6db874?auto=format&fit=crop&w=600&q=80" alt="${title}" class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" loading="lazy" onerror="this.src='https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=600&q=80'">
          <div class="absolute inset-0 bg-slate-900/30 transition-opacity group-hover:opacity-100 opacity-0 flex items-center justify-center">
             <div class="w-14 h-14 rounded-full bg-white/90 shadow-lg text-[#1a4f70] grid place-items-center backdrop-blur-sm transform transition-transform group-hover:scale-110">
                <span class="material-symbols-outlined text-[32px]">play_arrow</span>
             </div>
          </div>
          <div class="absolute bottom-2 right-2 bg-black/70 text-white text-[10px] font-bold px-2 py-1 rounded">5:30</div>
        </div>
        <div class="p-4 sm:p-5 flex flex-col flex-1">
          <p class="text-[10px] font-extrabold uppercase tracking-widest text-[#1a4f70]/70 mb-2">Tutorial #${index + 1}</p>
          <h3 class="text-slate-900 font-bold leading-snug sm:text-lg mb-2">${title}</h3>
          <p class="text-slate-500 text-sm mt-auto line-clamp-2">Una demostración completa paso a paso donde te enseñamos la teoría y práctica de esta técnica.</p>
        </div>
      </div>
  `;
});

const contentHtml = `
  <main class="mx-auto flex w-full max-w-7xl flex-col gap-6 px-3 pb-14 pt-3 md:gap-8 md:px-5 md:pb-16 md:pt-6">
    <section data-reveal class="course-hero relative overflow-hidden rounded-[28px] p-4 md:rounded-[34px] md:p-8 lg:p-10" style="background: linear-gradient(135deg, #0f172a 0%, #163f59 50%, #1a4f70 100%);">
      <div class="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,.08),transparent_42%)]"></div>
      <div class="relative max-w-4xl">
        <div class="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/10 px-4 py-2 text-[10px] font-extrabold uppercase tracking-[0.18em] text-white/90 sm:text-[11px]"><span class="material-symbols-outlined text-[16px]">play_circle</span>Acceso libre</div>
        <h1 class="mt-4 max-w-4xl text-balance text-[2rem] font-black leading-[.96] tracking-[-0.05em] text-white sm:text-[2.5rem] md:mt-5 md:text-[3.5rem]">Tutoriales Insteip</h1>
        <p class="mt-3 max-w-3xl text-[14px] leading-7 text-white/78 md:mt-4 md:text-[17px] md:leading-8">Aprende con nuestras guías prácticas, demostraciones y masterclasses gratuitas en video. Haz clic en cualquiera de nuestras clases para iniciar la reproducción.</p>
      </div>
    </section>

    <section class="space-y-5">
      <div data-reveal class="flex flex-wrap items-end justify-between gap-4">
        <div class="max-w-3xl">
          <p class="text-[11px] font-extrabold uppercase tracking-[0.22em] text-[#1a4f70]">Material gratuito</p>
          <h2 class="mt-2 text-[1.8rem] font-black tracking-[-0.04em] text-slate-900 sm:text-[2rem] md:text-[2.7rem]">Catálogo de Videos</h2>
        </div>
      </div>
      
      <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 cursor-pointer">
        ${cardsHtml}
      </div>
    </section>
  </main>

  <style>
    .video-modal { position: fixed; inset: 0; z-index: 999999; display: flex; align-items: center; justify-content: center; background: rgba(15,23,42,0.9); backdrop-filter: blur(8px); opacity: 0; visibility: hidden; transition: all 0.3s ease; padding: 16px; pointer-events: none;}
    .video-modal.active { opacity: 1; visibility: visible; pointer-events: auto;}
    .video-modal-content { position: relative; width: 100%; max-width: 900px; aspect-ratio: 16/9; background: #000; border-radius: 16px; box-shadow: 0 25px 50px -12px rgba(0,0,0,0.5); transform: translateY(20px) scale(0.95); transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1); overflow: hidden; }
    .video-modal.active .video-modal-content { transform: translateY(0) scale(1); }
    .close-video-btn { position: absolute; right: -12px; top: -12px; width: 44px; height: 44px; background: #ef4444; color: white; display: grid; place-items: center; border-radius: 50%; border: 3px solid #1e293b; cursor: pointer; z-index: 1000000; transition: transform 0.2s, background 0.2s; box-shadow:0 4px 12px rgba(0,0,0,0.4)}
    .close-video-btn:hover { background: #dc2626; transform: scale(1.05); }
    .close-video-btn span { font-size: 24px; }
    .card-modern:hover .group-hover\\:opacity-100 { opacity: 1; }
    .card-modern:hover .group-hover\\:scale-110 { transform: scale(1.1); }
  </style>

  <div id="tutorialVideoModal" class="video-modal">
    <div class="video-modal-content relative">
      <button class="close-video-btn" onclick="closeVideoModal()"><span class="material-symbols-outlined">close</span></button>
      <iframe id="videoIframe" width="100%" height="100%" src="" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
    </div>
  </div>

  <script>
    function openVideoModal(url) {
      document.getElementById('videoIframe').src = url;
      document.getElementById('tutorialVideoModal').classList.add('active');
      document.body.style.overflow = 'hidden';
    }
    function closeVideoModal() {
      document.getElementById('tutorialVideoModal').classList.remove('active');
      document.getElementById('videoIframe').src = "";
      document.body.style.overflow = '';
    }
  </script>
`;

const file = 'TutorialesInsteip.html';
const content = fs.readFileSync(file, 'utf8');

const regex = /<main.*?>[\s\S]*?<\/main>/i;
if (regex.test(content)) {
  const newContent = content.replace(regex, contentHtml);
  fs.writeFileSync(file, newContent, 'utf8');
  console.log('Main content replaced successfully.');
} else {
  console.log('Error: <main> tag not found!');
}
