# Base Video Prompt — Victrix Solutions

Usá esta estructura para generar videos cortos en fal.ai (Kling / Runway / Luma).

> **Recomendación:** Generá primero la imagen base con Ideogram v2, luego animala con un modelo de video (Kling 1.6, Runway Gen-3, Luma Dream Machine).

---

## Opción A — Imagen → Video (recomendada)

### Paso 1: Generá la imagen base
Usá el prompt de imagen de `base-image-prompt.md`.

### Paso 2: Animá con este prompt de movimiento

```
Animate this corporate office scene with subtle, professional motion:

CAMERA MOVEMENT:
[ELEGÍ UNO]
- Slow push-in toward the laptop screen (zoom in 5%)
- Subtle parallax — slight camera drift left to right
- Gentle pull-back revealing the full desk setup

SCENE MOTION:
- Laptop screen: dashboard charts animate with subtle data updates
- Cursor moves slowly on the screen as if reviewing data
- Subtle coffee cup steam rising
- Papers/documents have very slight movement from air conditioning

DURATION: [6s / 10s / 15s]
ASPECT RATIO: [1:1 / 9:16 / 16:9]

DO NOT: shake, zoom aggressively, add people walking, change the scene composition
KEEP: all branding colors, the empty bottom zone, the clean professional look
```

---

## Opción B — Texto → Video (desde cero)

```
Professional corporate video for Victrix Solutions, B2B ERP consulting.

SCENE:
A consultant reviewing a clean analytics dashboard on a laptop.
Modern executive desk. Dark navy blue ambiance (#0D1B5E).
Electric blue screen glow (#3B5FC0). Premium corporate environment.

MOTION:
Slow cinematic push-in toward the laptop screen.
Dashboard data animating with subtle chart updates.
Professional, calm, controlled motion. No erratic movement.

TEXT ON SCREEN:
"[FRASE CORTA ≤ 5 PALABRAS]"

DURATION: [DURACIÓN]
ASPECT RATIO: [RATIO]
STYLE: Corporate realistic. Premium B2B. Ultra-high definition.

NEGATIVE:
No shaky camera. No random people. No stock footage look.
No neon colors. No abstract shapes. No cartoon elements.
```

---

## Modelos recomendados por caso

| Caso de uso | Modelo sugerido | Notas |
|---|---|---|
| Animación de imagen existente | Kling 1.6 | Mejor para movimiento sutil a partir de foto |
| Video desde texto, alta calidad | Runway Gen-3 Alpha | Cinematográfico, ideal para B2B |
| Video rápido / bajo costo | Luma Dream Machine | Bueno para prototipos |
| Video con texto limpio | fal.ai Mochi / Haiper | Experimental, puede fallar con texto |

---

## Tiempos recomendados por plataforma

| Plataforma | Duración ideal | Formato |
|---|---|---|
| Instagram Reel | 6–15 s | 9:16 |
| TikTok | 7–30 s | 9:16 |
| LinkedIn video | 15–30 s | 16:9 o 1:1 |
| YouTube Short | 15–60 s | 9:16 |
| WhatsApp Estado | 6–15 s | 9:16 |
