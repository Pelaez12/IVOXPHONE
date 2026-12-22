# IVOX PHONE — Landing Page Oficial

Landing page oficial para **IVOX PHONE** (*«Tu próximo iPhone»*), tienda física especialista en equipos iPhone 100% originales (**Series 13 a 18 Pro Max**, Sellados y Open Box registrados en lista blanca OSIPTEL) ubicada en **Galería Center, Jr. Mariscal Luzuriaga 355, Jesús María, Lima 15072, Perú**.

## Características principales

- **Intro animada estilo FLEXQR (`SplashScreen.tsx`):** Animación de bienvenida con `motion/react` (3 puntos en violeta IVOX `#A855F7`, wordmark `IVOX`, giro 3D *«¿Cuál será tu próximo iPhone?»* y transición hacia el logo de la barra de navegación).
- **Arquitectura visual estilo `apple.com/la/iphone/`:** Modo Galería Claro (`#FFFFFF` / `#F5F5F7`) + switch instantáneo a **Modo Editorial Oscuro IVOX (`#000000` / `#0B0B0F` / `#A855F7`)**.
- **Catálogo real verificado (12 modelos · Series 13 a 18 Pro Max):**
  - **Serie 18:** iPhone 18 Pro Max (`S/ 5,900` / `S/ 6,800`), iPhone 18 Pro (`S/ 5,000` / `S/ 5,900`).
  - **Serie 17:** iPhone 17 Pro Max (`S/ 4,300` – `S/ 5,100` en Sellado / Open Box, eSIM o CHIP).
  - **Serie 15:** iPhone 15 Plus (`S/ 2,400` / `S/ 2,600`), iPhone 15 (`S/ 1,850` – `S/ 2,599`).
  - **Serie 14:** iPhone 14 Pro Max (`S/ 2,300` – `S/ 2,600`), iPhone 14 Pro (`S/ 1,900` – `S/ 2,400`), iPhone 14 Plus (`S/ 1,800`), iPhone 14 (`S/ 1,550` / `S/ 1,800`).
  - **Serie 13:** iPhone 13 Pro Max (`S/ 1,900` / `S/ 2,300`), iPhone 13 Pro (`S/ 1,700`), iPhone 13 (`S/ 1,450`).
- **Selector interactivo de color y versión:** Cada tarjeta cambia en vivo la fotografía del acabado y el precio exacto por capacidad / condición / SIM.
- **Cotización directa por WhatsApp (`+51 936 148 252`):** Cada botón *«Cotizar aquí»* abre `https://wa.me/51936148252` con un mensaje prellenado con el modelo, condición, capacidad, tipo de SIM, color y precio del catálogo.
- **Ubicación en vivo:** Mapa interactivo de Google Maps integrado (`Jr. Mariscal Luzuriaga 355, Lima 15072`), fachada HD real de Galería Center, ruta peatonal desde Metro Garzón, pin y vista satelital.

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

## Estructura de configuración

- `src/data/brandConfig.ts`: WhatsApp oficial (`+51 936 148 252`), Google Maps embed, enlaces de redes y atribución automática `[Campaña: ...]` en mensajes.
- `src/data/catalog.ts`: Catálogo oficial de modelos, variantes de precio y fotografías seleccionadas.
- `src/lib/metaPixel.ts`: Integración completa del **Meta Web Pixel (`2239849850291774`)** con atribución UTM persistente y eventos del embudo (`PageView`, `Search`, `ViewContent`, `InitiateCheckout`, `Lead`, `Contact`, `FindLocation`, `HighIntentEngaged`).
- `src/components/CampaignFunnelSection.tsx`: Embudo de compra en 3 clics + bloque destacado **`CAMPAÑA ACTIVA · DICIEMBRE`** + tarjetas grandes **`PRÓXIMA CAMPAÑA ENERO`**, **`PRÓXIMA CAMPAÑA FEBRERO`** y **`PRÓXIMA CAMPAÑA MARZO`**.
- `docs/meta-ads/`: Portafolio maestro de Meta Ads y calendario anual (`CALENDARIO_CAMPANAS_2027.md`, `PORTAFOLIO_META_ADS.md`) con IDs oficiales de campañas, conjuntos, catálogo y públicos personalizados.
