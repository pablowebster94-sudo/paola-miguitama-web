# Paola Miguitama · Asesoría en Muebles y Decoración

Landing page premium construida con Next.js 15 (App Router), TypeScript,
Tailwind CSS y Framer Motion. Diseño exclusivo inspirado en estudios de
interiorismo de alto nivel: paleta verde bosque + dorado, tipografía
Playfair Display / Poppins, y un motivo de "hilo dorado" que conecta el
timeline de "Cómo trabajamos" como firma visual del proyecto.

## 🚀 Cómo ejecutar el proyecto

Requisitos: Node.js 18.18 o superior.

```bash
npm install
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000) en tu navegador.

Para generar la build de producción:

```bash
npm run build
npm run start
```

> Nota: `next/font/google` descarga las fuentes Playfair Display y Poppins
> durante el build. Necesitas conexión a internet la primera vez que
> ejecutes `npm run dev` o `npm run build`.

## 🗂️ Estructura del proyecto

```
paola-miguitama/
├── app/
│   ├── layout.tsx        # Layout raíz: fuentes, metadata SEO, Schema.org
│   ├── page.tsx          # Ensambla todas las secciones
│   ├── globals.css       # Estilos globales y tokens visuales
│   ├── sitemap.ts        # Sitemap dinámico
│   ├── robots.ts         # robots.txt dinámico
│   ├── manifest.ts       # Web App Manifest
│   └── icon.svg          # Favicon
├── components/
│   ├── Navbar.tsx        # Navbar transparente → sólido al hacer scroll
│   ├── Hero.tsx           # Hero con animaciones de entrada
│   ├── About.tsx          # Sección "Sobre Paola"
│   ├── Services.tsx       # Cards de servicios con hover
│   ├── Process.tsx        # Timeline animado "Cómo trabajamos"
│   ├── Gallery.tsx         # Masonry + filtros + lightbox
│   ├── Testimonials.tsx    # Slider automático de testimonios
│   ├── CTA.tsx             # Llamado a la acción final
│   ├── Footer.tsx          # Footer con redes y enlaces
│   ├── WhatsAppFloat.tsx   # Botón flotante de WhatsApp
│   └── ScrollToTop.tsx     # Botón "volver arriba"
├── lib/
│   └── data.ts            # Todo el contenido editable del sitio
├── public/images/          # Imágenes placeholder (reemplazar por fotos reales)
├── tailwind.config.ts       # Paleta de colores y tipografía de marca
└── package.json
```

## ✏️ Cómo personalizar

### 1. Datos de contacto y redes
Edita `lib/data.ts` → objeto `site`:
- `whatsapp`: número en formato internacional sin "+" (ej. `593999999999`)
- `email`, `location`, `instagram`, `facebook`

### 2. Textos y contenido
- Servicios: array `services` en `lib/data.ts`
- Pasos del proceso: array `processSteps`
- Testimonios: array `testimonials`
- Proyectos de la galería: array `galleryItems`

### 3. Imágenes (reemplazar placeholders)
Todas las imágenes están en `public/images/`. Los archivos `hero-sala.png`,
`about-paola.png`, `gallery-1.png` a `gallery-8.png`, `cta-bg.png` y
`og-image.png` son actualmente marcadores de posición (placeholders)
generados con la identidad visual de la marca. Basta con **reemplazar cada
archivo por la foto real, conservando exactamente el mismo nombre**:

| Archivo                    | Uso                                   | Tamaño recomendado |
|-----------------------------|----------------------------------------|---------------------|
| `hero-sala.png`             | Imagen principal del Hero              | 1920×1200 px o más  |
| `about-paola.png`           | Foto profesional de Paola              | 1000×1250 px        |
| `gallery-1.png` a `gallery-8.png` | Proyectos de la galería          | 900×900–1200 px     |
| `cta-bg.png`                 | Fondo de la sección CTA final          | 1920×900 px          |
| `og-image.png`               | Imagen para redes sociales (Open Graph) | 1200×630 px         |
| `testimonial-1.svg` a `testimonial-3.svg` | Fotos de clientes (aún en SVG) | 200×200 px    |

### 4. Colores y tipografía
Definidos en `tailwind.config.ts` (colores `primary`, `secondary`, `cream`,
`ink`) y en `app/layout.tsx` (fuentes Google `Playfair_Display` y
`Poppins`). Cambiar aquí actualiza todo el sitio de forma consistente.

### 5. SEO
- `app/layout.tsx`: metadata, Open Graph, Twitter Card y JSON-LD (Schema.org
  `ProfessionalService`).
- `app/sitemap.ts` y `app/robots.ts`: generados dinámicamente a partir de
  `site.url` en `lib/data.ts`. Actualiza esa URL antes de publicar.

## ✅ Checklist antes de publicar

- [ ] Reemplazar todas las imágenes placeholder por fotografías reales
- [ ] Actualizar número de WhatsApp, correo y ubicación en `lib/data.ts`
- [ ] Actualizar `site.url` con el dominio final (afecta SEO, sitemap y Open Graph)
- [ ] Actualizar enlaces de Instagram y Facebook
- [ ] Revisar textos de servicios y testimonios con contenido real
- [ ] Ejecutar `npm run build` y revisar que no haya errores
- [ ] Probar en móvil, tablet y escritorio

## 🛠️ Stack técnico

- Next.js 15 (App Router) + TypeScript
- Tailwind CSS
- Framer Motion (animaciones)
- Lucide React (iconos)
- SEO: metadata API, sitemap, robots, Open Graph, JSON-LD Schema.org
- Accesibilidad: contraste AA, foco visible, `prefers-reduced-motion` respetado
