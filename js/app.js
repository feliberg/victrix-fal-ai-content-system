// ── Victrix AI Content Prompt Builder ─────────────────────────────────────────
// app.js — lógica principal de generación de prompts para fal.ai

// ── Datos de configuración ────────────────────────────────────────────────────

const OBJETIVOS = {
  'diagnostico':     { en: 'Free business diagnosis', concept: 'A professional consultant is reviewing a new client\'s business operations on a clean analytics laptop dashboard, preparing a tailored diagnosis and improvement roadmap.' },
  'automatizacion':  { en: 'Process automation', concept: 'A business professional reviewing automated workflow diagrams and process maps on a clean laptop screen, showing before-and-after operational efficiency.' },
  'analisis':        { en: 'Business data analysis', concept: 'An analyst reviewing clean data dashboards, KPI charts and business performance metrics on a laptop in a modern office setting.' },
  'ia':              { en: 'Artificial intelligence for business', concept: 'A corporate professional using AI-powered business tools on a laptop, with clean abstract data visualizations on screen representing machine learning insights.' },
  'optimizacion':    { en: 'Operational optimization', concept: 'A consultant mapping out an optimized business process workflow on a laptop, with documents and diagrams showing streamlined operations.' },
  'transformacion':  { en: 'Digital transformation', concept: 'A business executive reviewing a digital transformation roadmap on a laptop, surrounded by organized documents and strategic planning materials.' },
  'caso-exito':      { en: 'Client success case', concept: 'A consultant presenting measurable business results and growth metrics to a satisfied client on a clean laptop dashboard, in a professional office environment.' },
  'educativo':       { en: 'Educational post', concept: 'A step-by-step educational visual showing a business professional explaining a structured process or framework on a clean organized laptop screen.' },
  'captacion':       { en: 'Client acquisition', concept: 'A professional business consultation setup — a consultant and a potential client reviewing an initial assessment and solution proposal on a laptop.' },
  'otro':            { en: 'General B2B content', concept: 'A professional corporate consultant at a modern office desk, working on a clean laptop with organized business documents and a premium workspace setup.' },
};

const NIVELES_VISUAL = {
  'corporativo-realista': 'Professional B2B consulting aesthetic. Realistic corporate photography style. Clean realistic lighting. Organized and trustworthy feel.',
  'premium-b2b':          'High-end premium B2B brand visual. Sophisticated desk setup with premium materials. Executive-level commercial photography quality.',
  'minimalista':          'Minimalist clean technology design. Maximum negative space. Minimal elements. Pure, uncluttered, elegant composition.',
  'consultoria':          'Strategic consulting firm aesthetic. Boardroom or executive desk feeling. Authoritative, serious and trustworthy visual language.',
  'ugc':                  'Authentic-looking professional content. Candid but polished. Real environment feel. Avoids stock photo cliché — looks like a real business moment.',
};

const FORMATOS = {
  '4:5':  { label: 'Vertical 4:5 Instagram feed format.', composition: 'Mobile-first vertical composition. Strong focal point on laptop and desk. Leave a clean empty zone at the bottom 20% for text and logo overlay. Balanced layout with clear visual hierarchy.' },
  '9:16': { label: 'Vertical 9:16 Story / Reel / TikTok format.', composition: 'Full-screen vertical mobile composition. Top-heavy visual with laptop as main subject. Large clean empty zone at the bottom 25% for headline text and logo. No clutter.' },
  '1:1':  { label: 'Square 1:1 post format.', composition: 'Perfectly balanced square composition. Centered laptop focal point. Equal visual weight on all sides. Clean corners and edges for text overlay.' },
  '16:9': { label: 'Horizontal 16:9 cinematic format.', composition: 'Wide cinematic horizontal composition. Subject and laptop on left third. Dashboard and scene details on center-right. Clean bottom bar area for text and logo overlay.' },
};

const LOGO_RULES = {
  'espacio':     'Do not include any logo in the image. Leave a clearly defined clean empty rectangular space in the bottom-right corner (approximately 15% of image width) where the Victrix Solutions logo will be added manually afterwards.',
  'referencia':  'If a logo reference image is provided to fal.ai, place the Victrix Solutions logo subtly and correctly in the bottom-right corner or as a laptop sticker. Do not distort, recreate, or modify the logo in any way. The logo must look exactly as provided.',
  'manual':      'Do not include any logo or brand mark in the image. Leave the composition clean. The logo will be added manually in post-production using Canva, Figma or CapCut.',
};

const VOICEOVER_TONOS = {
  'diagnostico':    { tono: 'consultivo y cercano', ritmo: 'pausado y claro' },
  'automatizacion': { tono: 'experto y directo', ritmo: 'dinámico y conciso' },
  'analisis':       { tono: 'analítico y confiable', ritmo: 'moderado y profesional' },
  'ia':             { tono: 'innovador y claro', ritmo: 'dinámico y moderno' },
  'optimizacion':   { tono: 'estratégico y directo', ritmo: 'moderado y enfocado' },
  'transformacion': { tono: 'visionario y confiable', ritmo: 'pausado y seguro' },
  'caso-exito':     { tono: 'cercano y aspiracional', ritmo: 'natural y fluido' },
  'educativo':      { tono: 'didáctico y amigable', ritmo: 'pausado y claro' },
  'captacion':      { tono: 'consultivo y motivador', ritmo: 'dinámico y cercano' },
  'otro':           { tono: 'profesional y confiable', ritmo: 'moderado y claro' },
};

const NEGATIVE_PROMPT_BASE =
  'misspelled text, garbled words, fake Spanish text, random letters, unreadable typography, ' +
  'bad spelling, invented words, text outside laptop screen, ' +
  'floating UI panels, holograms, popups outside the laptop, dashboard outside screen, ' +
  'interface elements protruding from computer, ' +
  'distorted laptop, broken laptop shape, impossible perspective, ' +
  'distorted hands, extra fingers, unrealistic hands, ' +
  'wrong logo, distorted logo, fake logo, invented logo, ' +
  'chaotic interface, messy dashboard, random icons, cluttered charts, ' +
  'neon colors, bright orange, bright red, lime green, magenta, psychedelic colors, ' +
  'sci-fi hologram aesthetic, excessive futuristic elements, abstract random shapes, ' +
  'stock photo cliché, generic corporate stock photo look, watermark, ' +
  'low resolution, pixelated, blurry, overexposed, dark muddy image, ' +
  'messy composition, overcrowded frame, childish icons, cartoon style, anime.';

// ── Presets ───────────────────────────────────────────────────────────────────

const PRESETS = {
  diagnostico: {
    'tipo-contenido': 'imagen-feed',
    'objetivo':       'diagnostico',
    'mensaje':        'Hacemos un diagnóstico gratuito de tu operación para identificar dónde estás perdiendo tiempo y dinero.',
    'publico':        'Dueños de pymes argentinas de 5 a 50 empleados que gestionan su negocio sin sistema centralizado.',
    'escena':         'Consultor en escritorio moderno analizando dashboard de análisis de procesos en laptop junto a documentos impresos con gráficos simples y una taza de café.',
    'formato':        '4:5',
    'nivel-visual':   'corporativo-realista',
    'voiceover':      'no',
  },
  automatizacion: {
    'tipo-contenido': 'reel',
    'objetivo':       'automatizacion',
    'mensaje':        'Automatizamos los procesos repetitivos de tu empresa para que el equipo se enfoque en lo que importa.',
    'publico':        'Gerentes de operaciones y dueños de empresa que pierden horas en tareas manuales evitables.',
    'escena':         'Profesional revisando flujo de trabajo automatizado en pantalla de laptop, con diagramas de proceso limpios y flechas indicando automatización de pasos.',
    'formato':        '9:16',
    'nivel-visual':   'premium-b2b',
    'voiceover':      'si',
  },
  datos: {
    'tipo-contenido': 'imagen-feed',
    'objetivo':       'analisis',
    'mensaje':        'Convertimos los datos de tu empresa en decisiones claras y accionables.',
    'publico':        'Directores y gerentes que necesitan visibilidad real de sus métricas de negocio.',
    'escena':         'Analista revisando dashboard de KPIs y métricas de negocio en laptop en oficina moderna, con gráficos de barras y tablas limpias en pantalla.',
    'formato':        '4:5',
    'nivel-visual':   'premium-b2b',
    'voiceover':      'no',
  },
  procesos: {
    'tipo-contenido': 'imagen-feed',
    'objetivo':       'optimizacion',
    'mensaje':        'Rediseñamos tus procesos operativos para eliminar cuellos de botella y reducir costos.',
    'publico':        'Gerentes de operaciones de empresas medianas que quieren escalar sin contratar más personas.',
    'escena':         'Consultor señalando diagrama de flujo de procesos optimizado en pantalla de laptop, escritorio organizado con documentos estratégicos.',
    'formato':        '1:1',
    'nivel-visual':   'consultoria',
    'voiceover':      'no',
  },
  tecnologia: {
    'tipo-contenido': 'reel',
    'objetivo':       'transformacion',
    'mensaje':        'La tecnología que necesita tu empresa para crecer está disponible hoy.',
    'publico':        'Emprendedores y empresarios que saben que necesitan tecnología pero no saben por dónde empezar.',
    'escena':         'Ejecutivo revisando plan de transformación digital en laptop junto a equipo pequeño en sala de reuniones moderna y ordenada.',
    'formato':        '9:16',
    'nivel-visual':   'premium-b2b',
    'voiceover':      'si',
  },
  auditoria: {
    'tipo-contenido': 'imagen-feed',
    'objetivo':       'diagnostico',
    'mensaje':        'Auditamos tu operación y te mostramos exactamente qué tecnología necesitás y cuánto podés ahorrar.',
    'publico':        'Dueños de empresas que quieren saber si están usando bien su tecnología actual.',
    'escena':         'Consultor revisando documentos de auditoría operativa junto a laptop con dashboard de análisis de procesos, escritorio ejecutivo premium.',
    'formato':        '4:5',
    'nivel-visual':   'corporativo-realista',
    'voiceover':      'no',
  },
  ia: {
    'tipo-contenido': 'imagen-feed',
    'objetivo':       'ia',
    'mensaje':        'Implementamos inteligencia artificial en tu empresa para automatizar decisiones y optimizar operaciones.',
    'publico':        'Directores de empresas medianas que quieren adoptar IA de forma práctica y sin riesgos.',
    'escena':         'Profesional corporativo analizando resultados de IA aplicada al negocio en laptop con visualizaciones de datos limpias y abstractas, oficina moderna.',
    'formato':        '4:5',
    'nivel-visual':   'premium-b2b',
    'voiceover':      'no',
  },
};

// ── Helpers ───────────────────────────────────────────────────────────────────

function getFormData() {
  return {
    tipo:       document.getElementById('tipo-contenido').value,
    objetivo:   document.getElementById('objetivo').value,
    mensaje:    document.getElementById('mensaje').value.trim(),
    publico:    document.getElementById('publico').value.trim(),
    escena:     document.getElementById('escena').value.trim(),
    formato:    document.getElementById('formato').value,
    nivelVisual: document.getElementById('nivel-visual').value,
    incluirTexto: document.querySelector('input[name="include-text"]:checked')?.value || 'no',
    fraseCorta:  document.getElementById('frase-corta').value.trim(),
    logoOpt:     document.querySelector('input[name="logo-opt"]:checked')?.value || 'espacio',
    voiceover:   document.querySelector('input[name="voiceover"]:checked')?.value || 'no',
    duracion:    document.getElementById('duracion').value,
  };
}

function contarPalabras(str) {
  return str.trim().split(/\s+/).filter(Boolean).length;
}

function isVideoType(tipo) {
  return ['reel', 'video-corporativo', 'video-voiceover'].includes(tipo);
}

// ── Validaciones ──────────────────────────────────────────────────────────────

function validarFrase(input) {
  const palabras = contarPalabras(input.value);
  document.getElementById('frase-warning').style.display = palabras > 7 ? 'block' : 'none';
  document.getElementById('frase-ok').style.display = (palabras > 0 && palabras <= 7) ? 'block' : 'none';
}

function toggleTextoField() {
  const incluir = document.querySelector('input[name="include-text"]:checked')?.value;
  document.getElementById('frase-field').style.display  = incluir === 'si' ? 'block' : 'none';
  document.getElementById('alert-text').style.display   = incluir === 'si' ? 'block' : 'none';
}

function toggleDuracion() {
  const vo = document.querySelector('input[name="voiceover"]:checked')?.value;
  document.getElementById('duracion-field').style.display = vo === 'si' ? 'block' : 'none';
}

// ── Generadores de secciones del prompt ───────────────────────────────────────

function buildTextRule(data) {
  if (data.incluirTexto === 'si' && data.fraseCorta && contarPalabras(data.fraseCorta) <= 7) {
    return `Text on screen:
Include ONLY this exact short phrase — perfectly spelled, clean, large and bold:
"${data.fraseCorta}"
Place it in the lower third of the image, centered or left-aligned. Maximum 2 lines.
Do NOT add any other text, subtitle, label or caption anywhere in the image.
Do NOT generate additional Spanish sentences. Do NOT generate fake or random words.`;
  }
  return `Text rule:
Do NOT generate any text inside the image.
Do NOT generate Spanish sentences, labels, captions or paragraphs inside the image.
Do NOT generate fake words, random letters, unreadable UI labels, numbers or invented text.
If dashboard elements require labels, use only abstract lines, simple icons and geometric shapes — no readable words.
The image must be completely free of typography so text can be added cleanly in post-production.`;
}

function buildDashboardRule() {
  return `Laptop and dashboard rule (critical):
All dashboard elements, charts, UI components and interface elements must stay fully and completely inside the laptop screen boundaries.
Do NOT create floating windows, holograms, popups, UI panels or graphics outside the laptop.
Do NOT let any interface element protrude from or extend beyond the laptop screen.
The laptop must look physically realistic and coherent — correct perspective, realistic materials, natural screen glow.
Dashboard content on screen: use only abstract charts (bars, lines, area), simple card shapes, circular progress indicators and minimal icons. No readable text labels on dashboard.`;
}

function buildLogoRule(logoOpt) {
  return `Logo rule:\n${LOGO_RULES[logoOpt] || LOGO_RULES['espacio']}`;
}

function buildColors() {
  return `Brand colors:
Use only Victrix Solutions brand colors throughout the image:
— Primary: deep navy blue (#0D1B5E) — dominant background and main surfaces
— Secondary: corporate electric blue (#3B5FC0) — accents, screen glow, highlights
— Support: white and light gray — clean surfaces, negative space, subtle details
Avoid: orange, bright red, lime green, yellow, neon, magenta, purple or any random bright colors.`;
}

function buildVideoParams(data) {
  const durMap = { '6s': '6 seconds', '10s': '10 seconds', '15s': '15 seconds', '30s': '30 seconds' };
  const dur = durMap[data.duracion] || '15 seconds';
  return `Video specifications:
Duration: ${dur}
Camera movement: slow cinematic push-in toward the laptop screen, subtle and smooth.
Transitions: clean cuts, no flashy effects.
Pace: calm, professional, measured — reflects a serious B2B consulting brand.
Audio: silent or ambient office sound only (no music unless specified).`;
}

// ── Prompt principal ──────────────────────────────────────────────────────────

function buildMainPrompt(data) {
  const fmt     = FORMATOS[data.formato]  || FORMATOS['4:5'];
  const nivel   = NIVELES_VISUAL[data.nivelVisual] || NIVELES_VISUAL['corporativo-realista'];
  const objData = OBJETIVOS[data.objetivo] || OBJETIVOS['otro'];
  const isVideo = isVideoType(data.tipo);

  const tipoMap = {
    'imagen-feed':      'Instagram feed post visual',
    'imagen-historia':  'Instagram Story visual',
    'reel':             'Reel / TikTok / YouTube Short video',
    'video-corporativo':'short corporate video',
    'video-voiceover':  'corporate video with voiceover',
    'imagen-animar':    'base image designed to be animated',
  };
  const tipoLabel = tipoMap[data.tipo] || 'social media visual';

  const escenaFinal = data.escena ||
    'A modern corporate office desk with a laptop showing a clean analytics dashboard, an open notebook with structured notes, organized business documents, a pen and a subtle coffee cup. Premium organized workspace.';

  const mensajeFinal = data.mensaje || objData.en;
  const publicoFinal = data.publico || 'Argentine SMB owners and business executives';

  const sections = [
    `Create a professional corporate ${tipoLabel} for Victrix Solutions, a B2B technology, automation and AI consulting company.`,

    `Brand objective:
The visual must communicate: ${mensajeFinal}
Target audience: ${publicoFinal}
The image must feel trustworthy, professional, modern and aligned with a serious B2B technology consulting brand.`,

    `Visual concept:
${objData.concept}`,

    `Scene:
${escenaFinal}
The environment must feel clean, premium, organized and corporate — NOT generic stock photo, NOT abstract, NOT chaotic.`,

    buildDashboardRule(),
    buildTextRule(data),
    buildLogoRule(data.logoOpt),
    buildColors(),

    `Visual style:
${nivel}
Overall: professional B2B consulting aesthetic. Realistic photography mixed with clean digital interface elements on the laptop screen. Modern, trustworthy, organized and elegant. NOT childish, NOT sci-fi, NOT generic AI.`,

    `Composition:
${fmt.label}
${fmt.composition}`,

    isVideo ? buildVideoParams(data) : null,

    `Quality:
High resolution, sharp details, realistic lighting, polished commercial look, premium mobile-first visual quality.`,
  ].filter(Boolean).join('\n\n');

  return sections;
}

// ── Voiceover ─────────────────────────────────────────────────────────────────

function buildVoiceoverOutput(data) {
  const objData  = OBJETIVOS[data.objetivo] || OBJETIVOS['otro'];
  const voTono   = VOICEOVER_TONOS[data.objetivo] || VOICEOVER_TONOS['otro'];
  const durMap   = { '6s': '1 frase', '10s': '2 frases', '15s': '2-3 frases', '30s': '4-5 frases' };
  const durLabel = durMap[data.duracion] || '2-3 frases';
  const mensajeFinal = data.mensaje || objData.en;

  const guion = `[Guion sugerido para voz en off — ${data.duracion}]

Objetivo: ${mensajeFinal}

Recomendación: escribir ${durLabel} en español neutro latinoamericano. Sin adornos ni frases genéricas.

Ejemplo de apertura:
"En Victrix Solutions ayudamos a empresas como la tuya a [${mensajeFinal.toLowerCase()}]."

Ejemplo de cierre:
"Contactanos hoy para tu diagnóstico gratuito."

Tono recomendado: ${voTono.tono}
Ritmo recomendado: ${voTono.ritmo}

──────────────────────────────────────────
INSTRUCCIONES PARA ESCRIBIR EL GUION FINAL:
- Máximo ${data.duracion === '6s' ? '15' : data.duracion === '10s' ? '25' : data.duracion === '15s' ? '35' : '60'} palabras.
- En español neutro latinoamericano.
- Sin slang, sin regionalismos, sin términos técnicos innecesarios.
- Comenzar con el dolor o la necesidad del cliente.
- Cerrar con la solución o el CTA.
- No usar frases como "Somos la mejor", "somos número 1", "calidad inigualable".`;

  const ttsPrompt = `Generate a professional Spanish voiceover for a B2B technology consulting company.

Language: Spanish — neutral Latin American accent (no regional accent, no Spain accent).
Tone: ${voTono.tono}.
Pace: ${voTono.ritmo}.
Voice gender: male or female professional voice (corporate, trustworthy).
Duration: approximately ${data.duracion}.

Script:
[REPLACE WITH YOUR FINAL VOICEOVER SCRIPT]

Voice style:
Clear articulation. Professional and calm delivery. No dramatic pauses. No overly enthusiastic tone. No TV commercial feel.
Sounds like a senior consultant speaking directly and professionally to a business executive.`;

  return { guion, ttsPrompt };
}

// ── Función principal ─────────────────────────────────────────────────────────

function generatePrompt() {
  const data = getFormData();

  // Validar frase larga si incluye texto
  if (data.incluirTexto === 'si' && data.fraseCorta && contarPalabras(data.fraseCorta) > 7) {
    document.getElementById('frase-warning').style.display = 'block';
    document.getElementById('frase-corta').focus();
    return;
  }

  const mainPrompt = buildMainPrompt(data);
  document.getElementById('output-prompt').value   = mainPrompt;
  document.getElementById('output-negative').value = NEGATIVE_PROMPT_BASE;

  // Voiceover
  const voiceover = document.querySelector('input[name="voiceover"]:checked')?.value;
  const voBlock   = document.getElementById('voiceover-output');
  if (voiceover === 'si') {
    const { guion, ttsPrompt } = buildVoiceoverOutput(data);
    document.getElementById('output-voiceover').value   = guion;
    document.getElementById('output-tts-prompt').value  = ttsPrompt;
    voBlock.style.display = 'block';
  } else {
    voBlock.style.display = 'none';
  }

  // Mostrar output y hacer scroll
  const outputSection = document.getElementById('output-section');
  outputSection.style.display = 'flex';
  outputSection.style.flexDirection = 'column';
  outputSection.style.gap = '4px';
  setTimeout(() => outputSection.scrollIntoView({ behavior: 'smooth', block: 'start' }), 80);
}

// ── Copiar texto ──────────────────────────────────────────────────────────────

function copyText(id, btn) {
  const el = document.getElementById(id);
  if (!el || !el.value) return;
  navigator.clipboard.writeText(el.value).then(() => {
    const orig = btn.textContent;
    btn.textContent = '✓ Copiado';
    btn.classList.add('copied');
    setTimeout(() => { btn.textContent = orig; btn.classList.remove('copied'); }, 2000);
  }).catch(() => {
    el.select();
    document.execCommand('copy');
  });
}

// ── Aplicar preset ────────────────────────────────────────────────────────────

function applyPreset(key) {
  const p = PRESETS[key];
  if (!p) return;

  if (p['tipo-contenido']) document.getElementById('tipo-contenido').value = p['tipo-contenido'];
  if (p['objetivo'])       document.getElementById('objetivo').value       = p['objetivo'];
  if (p['mensaje'])        document.getElementById('mensaje').value        = p['mensaje'];
  if (p['publico'])        document.getElementById('publico').value        = p['publico'];
  if (p['escena'])         document.getElementById('escena').value         = p['escena'];
  if (p['formato'])        document.getElementById('formato').value        = p['formato'];
  if (p['nivel-visual'])   document.getElementById('nivel-visual').value   = p['nivel-visual'];

  if (p['voiceover']) {
    const radios = document.querySelectorAll('input[name="voiceover"]');
    radios.forEach(r => { r.checked = r.value === p['voiceover']; });
    toggleDuracion();
  }

  // Reset texto/logo a defaults
  document.getElementById('text-no').checked = true;
  toggleTextoField();

  // Feedback visual
  document.querySelectorAll('.btn-preset').forEach(b => b.classList.remove('active'));
  event.target.style.background = 'rgba(59,95,192,0.25)';
  event.target.style.borderColor = '#3B5FC0';
  event.target.style.color = '#fff';
  setTimeout(() => {
    event.target.style.background = '';
    event.target.style.borderColor = '';
    event.target.style.color = '';
  }, 1500);
}
