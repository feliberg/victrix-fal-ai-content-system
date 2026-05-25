# Negative Prompt — Victrix Solutions

Usá este negative prompt en todos los modelos que lo soporten (Ideogram, Stable Diffusion, SDXL, etc.).

---

## Negative prompt base

```
misspelled text, garbled Spanish, fake words, unreadable letters, scrambled typography,
random UI icons, distorted dashboard, chaotic interface, fake screen elements,
generic AI aesthetic, stock photo cliché, corporate clip-art,
neon colors, orange dominant, red dominant, green dominant, purple, over-saturated,
childish, cartoon, anime, 3D blob, geometric abstract shapes, low-poly,
interior design, real estate, furniture, home decor, architecture, bedroom, kitchen,
hallway, living room, building exterior, residential,
distorted hands, extra fingers, missing fingers, deformed face, blurry faces,
watermark, copyright symbol, getty images text,
low quality, pixelated, blurry, out of focus, overexposed, underexposed,
cluttered, messy composition, busy background, random elements,
selfie style, casual photography, amateur photo,
dark moody lighting, horror atmosphere, aggressive colors,
people in casual clothes, hoodies, shorts,
pets, animals, food unrelated to work context,
outdoor scenes (unless specifically requested).
```

---

## Variante corta (para campos de texto limitados)

```
misspelled text, garbled letters, fake words, neon colors, orange, red,
interior design, real estate, furniture, home decor, 3D cartoon, anime,
distorted hands, extra fingers, watermark, blurry, cluttered, stock photo cliché,
generic AI aesthetic, childish, abstract blobs.
```

---

## Por qué cada elemento

| Elemento | Por qué se excluye |
|---|---|
| `misspelled text / garbled Spanish` | Ideogram v2 falla con texto en español |
| `interior design / real estate / furniture` | El modelo tiende a generar escenas de hogar |
| `neon / orange / red` | Rompen la paleta navy + electric blue de Victrix |
| `distorted hands / extra fingers` | Artefactos comunes en modelos de imagen AI |
| `3D cartoon / anime / abstract blobs` | Estilo incompatible con B2B profesional |
| `stock photo cliché` | Evita la apariencia de foto de banco de imágenes genérica |
| `watermark / getty images` | Evita que el modelo incluya marcas de agua en el estilo |
