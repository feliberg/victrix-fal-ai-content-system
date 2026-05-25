# Voiceover Prompt — Victrix Solutions

Guia para generar guiones de voz en off y prompts para TTS (ElevenLabs, fal.ai TTS).

---

## Ritmo por duración

| Duración | Palabras aprox. | Ritmo |
|---|---|---|
| 6 s | 12–16 | Impacto directo. Solo hook + CTA. |
| 10 s | 22–28 | Hook + problema/solución + CTA. |
| 15 s | 35–45 | Hook + contexto + beneficio + CTA. |
| 30 s | 70–90 | Intro + 2–3 puntos clave + CTA expandido. |

---

## Estructura del guion

```
[HOOK — primera frase que engancha, 4–6 palabras]
[PROBLEMA o CONTEXTO — 1–2 oraciones]
[SOLUCIÓN o BENEFICIO — 1–2 oraciones]
[CTA — llamada a la acción directa]
```

### Ejemplos por objetivo

**Diagnóstico gratuito (15 s):**
> ¿Sabés cuánto tiempo pierde tu equipo en tareas manuales?
> Muchas pymes argentinas trabajan con procesos desorganizados sin saberlo.
> En Victrix Solutions te hacemos un diagnóstico gratuito para detectarlos.
> Agendá ahora — sin costo y sin compromiso.

**Automatización (15 s):**
> Dejá de perder horas en planillas que ya no escalan.
> Con Odoo automatizás ventas, stock, facturación y más en una sola plataforma.
> Victrix Solutions implementa todo listo para usar.
> Hablemos esta semana.

**Prueba social (10 s):**
> Uno de nuestros clientes redujo 60% el tiempo de gestión de ventas.
> Con Odoo y Victrix Solutions lo lograron en 30 días.
> ¿Querés los mismos resultados?

---

## Prompt para TTS (ElevenLabs / fal.ai TTS)

```
Voice: [ELEGÍ UNA]
- Professional male voice, calm and authoritative, Argentine Spanish accent
- Professional female voice, warm and confident, neutral Latin American Spanish
- Young professional male, energetic but trustworthy, Argentine Spanish

Tone: [SEGÚN OBJETIVO]
- Diagnóstico / Captación: warm, approachable, consultative
- Autoridad / Datos: confident, data-driven, executive
- Detrás de escena / Confianza: conversational, authentic, human

Speed: [SEGÚN DURACIÓN]
- 6s: 1.05x (slightly faster, punchy)
- 10s: 1.0x (natural pace)
- 15s: 0.95x (deliberate, professional)
- 30s: 0.92x (measured, premium)

Emphasis: [FRASE HOOK] — stronger emphasis on the first sentence hook.
Pause: Natural pause of 0.3s before the CTA.

Language: Spanish (Argentina)
No music. No sound effects. Voice only.
```

---

## Tono por pilar

| Pilar | Tono de voz |
|---|---|
| Problema/Solución | Empático → propositivo. Señala el dolor, propone la salida. |
| Educativo | Claro, pedagógico, simple. Sin tecnicismos. |
| Autoridad | Ejecutivo, seguro, datos. Pocas palabras, mucho peso. |
| Comercial | Directo, propositivo, cierre orientado a acción. |
| Prueba social | Testimonial, real, concreto. Números y resultados. |
| Detrás de escena | Conversacional, auténtico, cercano. |
| Confianza | Tranquilo, partnership, foco en relación de largo plazo. |
