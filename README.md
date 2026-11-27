# Leinæs & Partners — rediseño "Cinematic Photo"

Rediseño web para **Leinæs & Partners (Meglerhuset Leinæs AS)**, Larvik y Stavern — en del av &Partners.

Stack: Next.js 15 (App Router) · TypeScript · Tailwind CSS v4 · GSAP + ScrollTrigger + SplitText · Lenis.

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # build de producción
npm run blur       # regenera los blur placeholders (Python 3 + Pillow)
```

Despliegue: el repo está conectado a Vercel. Cada push a una rama crea un preview y cada push a `main` actualiza producción.

---

## Rutas

| Ruta | Página |
|---|---|
| `/` | Hjem |
| `/kjope` | Listado con filtros Larvik / Stavern / Hytte / Nybygg |
| `/kjope/[slug]` | Ficha de propiedad (galería, nøkkelinfo, beskrivelse, visning, megler, "Se annonse på FINN") |
| `/selge` | Proceso de venta + formulario de verdivurdering en 5 pasos |
| `/hytte-og-fritid` | Especialidad en cabañas |
| `/kontorer` | Oficinas de Larvik y Stavern |
| `/meglere` | Equipo completo |
| `/om-oss` | "Larviks eldste meglerfirma" + relación con &Partners |
| `/kontakt` | Contacto |
| `/personvern` | Política de privacidad |
| cualquier otra | 404: "Denne siden har seilt videre" |

---

## Dónde cambiar las cosas

### 1. Fotos (cambiar los placeholders por fotos propias del cliente)

**Todas** las imágenes pasan por un único registro: `src/lib/images.ts`.

Ahora mismo son placeholders de Unsplash (licencia gratuita). Algunos ya son de Vestfold: Verdens ende (Tjøme), Færder fyr y una barca en Stavern. Para cambiar una foto:

1. Copia la foto a `public/bilder/` (por ejemplo `public/bilder/stavern-havn.jpg`).
2. En `src/lib/images.ts`, cambia el valor de la clave por la ruta local: `heroCoast: "/bilder/stavern-havn.jpg"`.
3. (Opcional) Ejecuta `npm run blur`. Las imágenes locales usan un blur oscuro neutro si no lo regeneras.

Las claves (`heroCoast`, `verdensEnde`, `cabinRed`…) son las que usan los componentes y no hay que tocarlas. Dónde aparece cada una:

| Clave | Dónde aparece |
|---|---|
| `heroCoast` | Hero de la portada |
| `verdensEnde` | Portada (bloque hytte) y Hytte & fritid |
| `coastRocksDusk` | Portada (CTA final) y foto de la oficina de Stavern |
| `fyrFaerder` | Hero de Kjøpe |
| `fyrAerial` | Hero de Kontorer |
| `stavernBoat` | Hero de Meglere |
| `pebbleCoast` | Selge (sección a sangre completa) |
| `nightSea` | Página 404 |
| `houseWhiteWood` | Foto de la oficina de Larvik |

Las fotos de cada propiedad se asignan en `content/listings.json` (campo `bilder`, con las mismas claves).

**Retratos de los meglere:** pon las fotos en `public/meglere/<slug>.jpg` y escribe la ruta en el campo `bilde` de `content/meglere.json`. Sin foto, la tarjeta muestra las iniciales en un círculo.

### 2. Propiedades (datos de demo)

`content/listings.json` tiene **11 propiedades ficticias** marcadas con `"demo": true`. En la web llevan una etiqueta "Demo" y un aviso en la ficha. Para pasar a datos reales:

- Sustituye las entradas por las reales con el mismo formato y borra `"demo": true`.
- `finn` es la URL completa del anuncio en FINN, que usa el botón "Se annonse på FINN". En la demo apunta a la búsqueda general de FINN.
- `kategorier` controla los filtros: `larvik`, `stavern`, `hytte` y `nybygg` (puede tener varias).
- `megler` es el `slug` del megler en `content/meglere.json`.

A futuro se puede conectar a un feed de Vitec/Webmegler sustituyendo `listings` en `src/lib/content.ts`.

### 3. Meglere y oficinas

- `content/meglere.json`: nombres, títulos, teléfonos y emails sacados de partners.no y FINN (nov 2026). Hay que confirmar con el cliente los campos marcados con `"verifiser": true`.
- `content/kontorer.json`: direcciones, teléfono, email y org.nr. **Los horarios no están publicados en partners.no**: están marcados con `"verifiserApningstider": true` y hay que confirmarlos con el cliente.

### 4. Logo

`src/components/Logo.tsx` es una **recreación tipográfica** del logotipo ("Leinæs &Partners"). Cuando tengamos el SVG oficial (del manual de marca de &Partners), ponlo en `public/logo/` y sustituye el componente por un `<Image>`.

### 5. Formularios

Verdivurdering y Kontakt envían a `src/app/api/verdivurdering/route.ts`. Ahora solo validan y registran el envío (se ve en Vercel → Logs). **Antes de lanzar**, conéctalo al email de los meglere (por ejemplo con Resend) o al CRM.

---

## Sistema de diseño

- **Paleta:** mar profundo `#0E1A22` · arena `#EDE6DA` · blanco `#FFFFFF` · latón `#B08D57` (tokens en `src/app/globals.css`).
- **Tipografía:** Instrument Serif para titulares e Inter para texto. Las etiquetas van en mayúsculas con tracking 0.18em (clase `label`).
- **Iconos "Kyst"** (`src/components/icons/Kyst.tsx`): kompass, bølge, fyr, nøkkel, hytte, båt, kart y telefon. Trazo de 1px dentro de un círculo fino. Cada uno tiene su animación de hover: la aguja gira, la ola hace ripple (morph del path), el faro emite un destello, la llave gira 30°…
- **Animaciones** (`src/components/motion/`):
  - `Headline`: fade-up con el tracking cerrándose de 0.2em a 0 en 900 ms.
  - `Lines`: pies de foto y etiquetas que entran línea por línea.
  - `RevealImage`: clip-path `inset(100%→0)` + escala 1.15→1 sincronizada con el scroll.
  - `HorizontalGallery`: "Til salgs nå" con scroll horizontal pinned. En móvil y con reduced motion es un carrusel con swipe.
  - `SmoothScroll`: Lenis, que se desactiva con `prefers-reduced-motion`.
- **Botones:** `.btn` (outline blanco sobre foto) y `.btn-brass` (latón sobre arena). En hover se rellenan e invierten el color, y la flecha crece 24px. Los links de texto (`link-brass`) tienen un subrayado que crece desde el centro.
- **Cursor** "Se bolig" de 72px sobre las fotos de propiedades (`src/components/ui/Cursor.tsx`, se activa con `data-cursor`).
- **SEO:** metadatos por página, `sitemap.xml`, `robots.txt` y JSON-LD `RealEstateAgent` con las dos oficinas (`src/components/JsonLd.tsx`).
