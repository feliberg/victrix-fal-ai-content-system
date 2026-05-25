# Victrix AI Content Prompt Builder

Herramienta local para generar prompts profesionales para fal.ai.
Sin servidor, sin instalación — abrís `index.html` y listo.

---

## Cómo abrirlo

1. Abrí la carpeta `victrix-fal-ai-content-system/`
2. Hacé doble clic en **`index.html`**
3. Se abre en tu navegador
4. Completá el formulario y hacé clic en **"Generar prompt"**
5. Copiá el prompt y pegalo en [fal.ai](https://fal.ai)

---

## Estructura del proyecto

```
victrix-fal-ai-content-system/
├── index.html              # App principal — abrí este archivo
├── css/
│   └── styles.css          # Estilos (dark navy B2B)
├── js/
│   └── app.js              # Lógica de generación de prompts
├── assets/
│   └── logo/
│       └── README.md       # Instrucciones de logo
└── prompts/
    ├── base-image-prompt.md      # Template base para imágenes
    ├── base-video-prompt.md      # Template base para videos
    ├── voiceover-prompt.md       # Guía de voz en off
    ├── negative-prompt.md        # Negative prompts listos para usar
    └── victrix-brand-rules.md    # Reglas de marca completas
```

---

## Qué genera la app

Para cada pieza de contenido, la app produce:

- **Prompt principal** — listo para pegar en fal.ai (Ideogram v2 con style DESIGN)
- **Negative prompt** — para excluir elementos no deseados
- **Guion de voz en off** (opcional) — si activás la opción en el formulario
- **Prompt TTS** — para generar la voz con ElevenLabs o fal.ai TTS

---

## Flujo recomendado post-generación

```
1. Generá la imagen en fal.ai con el prompt
2. Elegí el mejor resultado
3. Abrí en Canva / Figma / CapCut
4. Agregá: título, logo Victrix, CTA (en el espacio reservado del bottom 20%)
5. Exportá en el formato de la plataforma
6. Publicá
```

---

## Presets disponibles

| Preset | Descripción |
|---|---|
| Diagnóstico gratuito | Captación — oferta de entrada para nuevos leads |
| Automatización inteligente | Proceso — Odoo + flujos automáticos |
| Datos más claros | Análisis — dashboards y KPIs |
| Procesos más eficientes | Optimización operativa |
| Tecnología para crecer | Transformación digital |
| Auditoría de procesos | Diagnóstico y mejora |
| IA para empresas | Inteligencia artificial aplicada a pymes |

---

## Modelo recomendado en fal.ai

**Ideogram v2** — `fal-ai/ideogram/v2`
- Style: `DESIGN`
- Magic Prompt: `OFF`
- Aspect ratio: según plataforma (ver formulario)

---

## Notas importantes

- **No pedirle a fal.ai que genere el logo** — agregalo manualmente en Canva después
- **Texto en imagen:** la app recomienda no incluirlo para evitar errores ortográficos del modelo
- Si vas a incluir texto, usá máximo 7 palabras en español
- Para videos, generá primero la imagen y luego animala con Kling 1.6 o Runway Gen-3
