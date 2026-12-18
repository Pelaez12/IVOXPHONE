# IVOX PHONE — Landing Page Oficial

Landing page oficial para **IVOX PHONE** (*«Tu próximo iPhone»*), revendedor especialista de equipos iPhone 100% originales (Sellados y Open Box registrados en lista blanca OSIPTEL) con tienda física en **Galería Center, Jr. Mariscal Luzuriaga 355, Jesús María, Lima 15072, Perú**.

## Características principales

- **Intro animada estilo FLEXQR (`SplashScreen.tsx`):** Animación de bienvenida con `motion/react` (3 puntos en violeta IVOX `#A855F7`, wordmark `IVOX`, giro 3D *«¿Cuál será tu próximo iPhone?»* y aterrizaje exacto sobre el logo de la barra de navegación).
- **Arquitectura visual estilo `apple.com/la/iphone/`:** Modo Galería Claro (`#FFFFFF` / `#F5F5F7`) + switch instantáneo a **Modo Editorial Oscuro IVOX (`#000000` / `#0B0B0F` / `#A855F7`)**.
- **Catálogo interactivo con 26 acabados reales:** Selector de color que cambia en vivo la fotografía de estudio por cada modelo y acabado, filtro `Todos / Sellados / Open Box`, selector de capacidad y comparador de hasta 3 modelos lado a lado.
- **Confianza y ubicación física:** Fichas detalladas en modal (Lista Blanca OSIPTEL, Sellados vs Open Box, Política Anti-Estafa sin pagos adelantados, Pack de Regalo IVOX), acordeón con portada vertical `9:16` de Galería Center y selector interactivo de fachada, ruta desde Metro Garzón, pin y vista satelital.
- **Cotizador rápido por WhatsApp:** Mensaje prellenado dinámicamente con modelo, condición, capacidad y acabado.

## Desarrollo local

```bash
npm install
npm run dev
```

Compilación de producción:

```bash
npm run build
npm run preview
```

## Configuración antes de publicar en producción

Edita únicamente `src/data/brandConfig.ts` para completar los datos de operación vigentes:

- `whatsappE164` y `whatsappDisplay` (y cambia `isWhatsappPlaceholder` a `false`)
- `hours` (horario real de atención)
- `standNumber` (número de stand / interior en Galería Center)

El catálogo de modelos, acabados y precios referenciales se administra desde `src/data/catalog.ts`.
