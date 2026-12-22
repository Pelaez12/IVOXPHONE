# Portafolio Maestro de Meta Ads — IVOX PHONE (Facebook + Instagram + Web)

> **Estado actual:** Portafolio 100 % configurado en Meta Ads (`$0` gastados) + web en vivo con embudo de ventas y roadmap anual (`commit 80dd72f`). **9/9 anuncios de Diciembre sin error `#1885183`** (solo `1359188: Ningún método de pago`), **3 próximas campañas mensuales (Enero/Febrero/Marzo)** creadas en borrador y **Catálogo Meta (`927217533786157`)** conectado al Pixel.  
> **Fecha de actualización:** 21 de diciembre de 2026  
> **Marca:** IVOX PHONE (`IVOX`) · *"TU PRÓXIMO iPHONE"*  
> **Web oficial:** `https://ivoxphone.comunidadfortaleza.com/`  
> **Tienda física:** Galería Center (Stand 117), Jr. Mariscal Luzuriaga 355, Jesús María, Lima 15072, Perú  
> **WhatsApp Business:** `+51 936 148 252` · **Instagram:** `@ivoxphone_oficial` · **Facebook:** `IVOX PHONE`

---

## 1. Estado Real del Business Portfolio (`IVOX PHONE` · ID `1564519535399109`)

| Activo | Nombre / Detalle | ID Oficial en Meta | Estado Real |
|---|---|---|---|
| **Business Portfolio** | `IVOX PHONE ` | `1564519535399109` | Activo |
| **Cuenta Publicitaria** | `IVOXPHONE-NAVIDAD` (`USD`, mín. diario `$1.00 USD`, Opportunity Score `100/100`) | `949851661547675` | **Activa — Sin método de pago aún (`has_payment_method: false`)** |
| **Página de Facebook** | `IVOX PHONE` | `681659415028233` | Conectada |
| **Cuenta de Instagram** | `@ivoxphone_oficial` | `17841427938739143` | Conectada y emparejada con la página FB |
| **WhatsApp Business** | `+51 936 148 252` (`is_primary: true`, `ctwa_eligibility: BUSINESS`) | `+51936148252` | **Elegible para anuncios Click-to-WhatsApp** |
| **Dataset WhatsApp (previo)** | `WhatsApp Marketing Message Event Sharing` | `4328625653936212` | Existente (`0` eventos registrados) |
| **Meta Web Pixel (CONECTADO)** | **`IVOX PHONE Web Pixel`** (`advertising_and_analytics`, Coincidencias Avanzadas Automáticas **ON — 11 campos**: `em, fn, ln, ph, ge, zp, ct, st, country, db, external_id`) | **`2239849850291774`** | **Instalado y en vivo en `https://ivoxphone.comunidadfortaleza.com/` (commit `b940b18`, bundle `assets/index-C8gB9cnd.js`)** |
| **Público IG (NUEVO)** | **`IVOX - Interactuaron IG 90d`** (`ENGAGEMENT`, `prefill: true`) | **`120256629684230191`** | **Creado hoy (se llena automáticamente)** |
| **Público FB (NUEVO)** | **`IVOX - Interactuaron FB 90d`** (`ENGAGEMENT`, `prefill: true`) | **`120256629684310191`** | **Creado hoy (se llena automáticamente)** |
| **Público Web 30d (NUEVO)** | **`IVOX - Visitantes Web 30d`** (`WEBSITE`, `ALL_VISITORS`, Pixel `2239849850291774`, `prefill: true`) | **`120256629773520191`** | **Creado hoy (se llena automáticamente con el Pixel)** |
| **Público Web Top 25% (NUEVO)** | **`IVOX - Alta Intención Web Top 25% 30d`** (`WEBSITE`, `TOP_TIME_SPENDERS`, Pixel `2239849850291774`, `prefill: true`) | **`120256629773540191`** | **Creado hoy (se llena automáticamente con el Pixel)** |
| **Catálogo Meta (NUEVO)** | **`IVOX PHONE - Catálogo iPhones Perú`** (10 modelos reales `PEN`, `eligible`, conectado al Pixel `2239849850291774`) | **`927217533786157`** | **Activo y vinculado al Pixel** |
| **Campañas / Conjuntos / Anuncios en BORRADOR** | **6 campañas CBO** (3 Diciembre + **Enero, Febrero, Marzo**) + 6 conjuntos + **9/9 anuncios sin `#1885183`** | Ver tabla inferior y `CALENDARIO_CAMPANAS_2027.md` | **Listos en `DRAFT` — Solo falta agregar método de pago y pulsar Publicar (`$0` gastado)** |

> [!TIP]
> **Infraestructura de tracking y públicos 100 % completada (`$0` gastado):** Términos de Públicos Personalizados aceptados, Pixel `2239849850291774` activo en vivo en `https://ivoxphone.comunidadfortaleza.com/` y los **4 públicos de retargeting** creados y llenándose automáticamente.

---

## 2. Meta Web Pixel (`2239849850291774`) en `https://ivoxphone.comunidadfortaleza.com/` — **CONECTADO EN VIVO**

El Pixel `2239849850291774` ya quedó integrado en el repositorio oficial `Pelaez12/IVOXPHONE` (commit `b940b18` en `main`) y **verificado en producción** (`HAS_PIXEL_ID: True`, `HAS_FBEVENTS: True`, bundle `assets/index-C8gB9cnd.js`).

### 2.1 Código base instalado (`index.html` + `<noscript>` en `<body>`)

```html
<!-- Meta Pixel Code - IVOX PHONE -->
<script>
!function(f,b,e,v,n,t,s)
{if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};
if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];
s.parentNode.insertBefore(t,s)}(window, document,'script',
'https://connect.facebook.net/en_US/fbevents.js');
fbq('init', '2239849850291774');
fbq('track', 'PageView');
</script>
<noscript><img height="1" width="1" style="display:none"
src="https://www.facebook.com/tr?id=2239849850291774&ev=PageView&noscript=1"
/></noscript>
<!-- End Meta Pixel Code -->
```

> **Ventaja ya activada:** el Pixel `2239849850291774` ya tiene **Automatic Advanced Matching encendido** en los 11 campos permitidos por Meta para maximizar la calidad de atribución apenas se publique el código.

### 2.2 Eventos estándar integrados en `src/lib/metaPixel.ts` (en vivo, sin disparos duplicados)

| Evento estándar | Cuándo se dispara en la web | Implementación en `Pelaez12/IVOXPHONE` | Para qué sirve |
|---|---|---|---|
| `PageView` | Carga automática en `<head>` (+ `<noscript>` en `<body>`) | `index.html` | Alimentar `IVOX - Visitantes Web 30d` y optimizar `LPV` |
| `ViewContent` | Al abrir ficha de modelo en `ModelSpecModal` | `src/App.tsx` (`trackViewModel`, moneda `PEN`) | Retargeting de personas que miraron precios |
| `Lead` | Al hacer clic en **"Cotizar aquí"** o **"Enviar por WhatsApp"** en modales | `src/components/Modals.tsx` (`ModelSpecModal`, `CompareModal`, `QuoteModal`, `data-pixel-handled="true"`) | Activar Campaña Web Fase B (`OUTCOME_LEADS`) |
| `Contact` | Al hacer clic en enlaces directos a WhatsApp (`wa.me/` / `api.whatsapp.com`) | `src/App.tsx` (listener delegado en `document`, omite `data-pixel-handled="true"`) | Medir cuántos visitantes web escriben a WhatsApp |
| `FindLocation` | Al hacer clic en enlaces a Google Maps (`google.com/maps`) | `src/App.tsx` (listener delegado en `document`) | Medir intención de visita presencial en Galería Center Stand 117 |

*(Todos los eventos se envían desde el código de la web de forma defensiva — no fallan si el navegador bloquea scripts — y evitan doble conteo entre `Lead` y `Contact`.)*

---

## 3. Auditoría Orgánica `@ivoxphone_oficial` vs. Competencia Activa en Perú

### 3.1 Rendimiento real de los 5 Reels publicados en Instagram (`@ivoxphone_oficial`)

| # | Reel | Duración | Fecha | Likes | Comentarios | Diagnóstico |
|---|---|---|---|---:|---:|---|
| 1 | [`Df0L-ArBpyW`](https://www.instagram.com/reel/Df0L-ArBpyW/) — *"Un poco de humor 😂"* | 55 s | 16 Nov 2026 | **18** | 0 | **Ganador #1 (3× más interacción)** — confirma que el humor / skit retiene mejor. Usa `#fypppppppppppppppシviral` (spam). |
| 2 | [`DenTZLCROMy`](https://www.instagram.com/reel/DenTZLCROMy/) — *"Que opinan de estas comparaciones?"* | 38 s | 17 Oct 2026 | 6 | 0 | Buena idea (batalla de modelos), pero tiene el bug Unicode `#i̇phone17` (rompe búsquedas). |
| 3 | [`DhJtWN_BY6F`](https://www.instagram.com/reel/DhJtWN_BY6F/) — *"Aprovecha las promociones... Jesús María"* | 45 s | 19 Dic 2026 | 5 | 0 | Buenas palabras locales, pero mezcla `#fypppppppppppppppシviral` y `#i̇phone17`. |
| 4 | [`DfLkC7zBIxk`](https://www.instagram.com/reel/DfLkC7zBIxk/) — *"Los niños cada vez más exigentes 😅"* | 14 s | 31 Oct 2026 | 5 | 0 | Corto y entretenido, afectado por `#fypppppppppppppppシviral`. |
| 5 | [`DemjSl7xWFR`](https://www.instagram.com/reel/DemjSl7xWFR/) — *"iPhone 17 Base desde los S/2800 🤯"* | 17 s | 17 Oct 2026 | 5 | 0 | Gancho de precio fuerte, pero afectado por `#i̇phone17`. |

**Hallazgos críticos orgánicos:**
- **0 comentarios** en los 5 Reels (faltan preguntas directas de cierre tipo *"¿Cuál elegirías tú: 15 o 16? Te leemos 👇"*).
- **Bug tipográfico `#i̇phone17`**: usa una `i` latina con punto combinado (Unicode `i\u0307`), por lo que Instagram lo indexa aparte y no compite en el hashtag limpio `#iphone17`.
- **Hashtag spam `#fypppppppppppppppシviral`**: no aporta audiencia peruana compradora. Reemplazar siempre por 4–5 hashtags limpios locales (`#iphoneperu`, `#iphonelima`, `#jesusmaria`, `#iphone17`, `#ivoxphone`).

### 3.2 Competencia activa detectada en Meta Ad Library (Perú)

| Anunciante | Volumen activo observado | Qué están haciendo bien | Oportunidad para IVOX PHONE |
|---|---|---|---|
| **MSupport Perú** | **5+ anuncios simultáneos** | Mensajes claros de *"iPhone 17, 17 Pro y Pro Max con garantía"* + servicio | Destacar **12 pruebas en vivo** + **Lista Blanca OSIPTEL** en tienda física |
| **WEISD Import** | **9+ anuncios simultáneos** | Prueba constante de múltiples creatividades a la vez | Usar nuestros **4 Reels HD finales** en paralelo desde el Día 1 |
| **Christian Perez / Richard Bravo Ascasibe / Christian Reydi** | Múltiples anuncios | Titulares con **modelo + color + SIM + entrega** (*"iPhone 16 ROSA LIBRE"*, *"CHIP FÍSICO + ESIM"*, *"Nuevo Sellado"*) | Incluir **precio real verificado en `S/` + condición (Sellado / Open Box)** en copies |
| **Celutech Arequipa / PUNTO TECH / Tiendaxop** | Activos a nivel nacional | CTA directo a WhatsApp (*"Chatea con nosotros"*) | Combinar **WhatsApp + Página Web con precios transparentes** (muchos competidores esconden precios) |

---

## 4. Arquitectura Full-Funnel de 3 Campañas (Facebook + Instagram + Página Web)

**Videos HD finales subidos y en estado `ready` en `IVOXPHONE-NAVIDAD` (`949851661547675`):**
- `V1` — `IVOX_Navidad_Video1_AntiEstafa_FINAL.mp4` (`26.39 s`) → `video_id`: **`1624774822817896`**
- `V2` — `IVOX_Navidad_Video2_Batalla_Grati_FINAL.mp4` (`41.37 s`) → `video_id`: **`1107716025643578`**
- `V3` — `IVOX_Navidad_Reel1_v11_FINAL.mp4` (`50.84 s`, incluye edición IA OmniFlash en caja) → `video_id`: **`1174980405401406`**
- `V4` — `IVOX_Navidad_Video4_Regalo_Navidad_FINAL.mp4` (`27.16 s`) → `video_id`: **`1713842210230461`**

**IDs de los 9 anuncios verificados en BORRADOR (`#1885183` ELIMINADO en 9/9 — solo `1359188: Ningún método de pago`):**
- **Campaña 1 (`120256629796310191` → Conjunto `120256629800640191`):** `C1-A1` `120256629840430191` · `C1-A2` `120256629844030191` · `C1-A3` `120256629844110191` · `C1-A4` `120256629844170191` *(plantilla WhatsApp **`IVOX Navidad Bienvenida`** aplicada)*
- **Campaña 2 (`120256629796320191` → Conjunto `120256629800840191`):** `C2-W1` `120256629840790191` · `C2-W2` `120256629844440191` · `C2-W3` `120256629845410191`
- **Campaña 3 (`120256629796340191` → Conjunto `120256629800880191`):** `C3-R1` `120256629845860191` · `C3-R2` `120256629846140191` *(plantilla WhatsApp **`IVOX Navidad Bienvenida`** aplicada)*

**Próximas campañas mensuales creadas en BORRADOR (`DRAFT`):**
- **`PROXIMA CAMPAÑA ENERO — IVOX_PE_Verano_Renovacion`** (`120256633579300191` → Conjunto `120256633583150191`, `$10 USD/día`, WhatsApp)
- **`PROXIMA CAMPAÑA FEBRERO — IVOX_PE_SanValentin_Regalo`** (`120256633579430191` → Conjunto `120256633583310191`, `$10 USD/día`, WhatsApp)
- **`PROXIMA CAMPAÑA MARZO — IVOX_PE_BackToClass_Web`** (`120256633579720191` → Conjunto `120256633583330191`, `$10 USD/día`, Web `LPV`)

> [!TIP]
> **9/9 anuncios limpios de `#1885183`:** Todos los videos ya fueron re-vinculados desde la biblioteca de la cuenta en Ads Manager y verificados vía API. El único aviso restante es `1359188: Ningún método de pago` hasta que se agregue una tarjeta en Facturación. Las mejoras por defecto de Advantage+ Creative activas son `inline_comment` (*Relevant comments*) y `enhance_cta` (*Enhance CTA*).

> **Importante (`self_ai_disclosure`):** En `V3` (`IVOX_Navidad_Reel1_v11_FINAL.mp4`) se aplicó reemplazo visual con IA (OmniFlash) en la toma de la caja de iPhone 14 Pro. Confirmar antes de publicar si la dueña desea marcar `OPT_IN` en la divulgación de IA de Meta.

---

### Campaña 1 (`$7.00 USD/día` CBO · 47 %) — `IVOX_PE_ClickToWhatsApp_Ventas`
- **ID en borrador (`DRAFT`, `active_errors: []`):** Campaña `120256629796310191` · Conjunto `120256629800640191` (`IVOX_Peru_WhatsApp_AdvantagePlus`, `PE`, Advantage+ Audience **ON**, Advantage+ Placements **ON**)
- **Objetivo:** `OUTCOME_ENGAGEMENT` → Destino: **`WHATSAPP`** (`+51 936 148 252`) → Optimización: **`CONVERSATIONS`**
- **Audiencia:** Advantage+ Audience · Lima Metropolitana + Callao (radio +25 km desde Jr. Mariscal Luzuriaga 355, Jesús María) · 18–45 años (ampliar a Perú si se activan envíos)
- **Ubicaciones:** Advantage+ Placements (Facebook Feed, Reels y Stories + Instagram Feed, Reels y Stories)
- **Mensaje de bienvenida WhatsApp:** *"¡Hola! 👋 Bienvenido a IVOX PHONE (Galería Center, Stand 117, Jesús María). ¿Qué modelo de iPhone estás buscando hoy?"*
- **3 preguntas rápidas (*icebreakers*):**
  1. `Quiero cotizar un iPhone`
  2. `Ver precios Sellados y Open Box`
  3. `¿Cómo llegar a Galería Center?`

| Anuncio | Video | Copy principal (listo para pegar) | Titular | CTA |
|---|---|---|---|---|
| **C1-A1** | `V3` (`Reel1_v11_FINAL.mp4`, 50.8 s) | *"¿No sabes qué iPhone elegir con tu presupuesto? 😂 En IVOX PHONE te ayudamos según lo que buscas: Sellados y Open Box 100% originales, registrados en lista blanca OSIPTEL y con Pack de Regalo incluido. Reserva con 50% y paga el resto al probarlo en vivo en Galería Center (Stand 117), Jesús María. Escríbenos 👇"* | `Elige tu iPhone según tu presupuesto` | `WHATSAPP_MESSAGE` |
| **C1-A2** | `V2` (`Video2_Batalla_Grati_FINAL.mp4`, 41.4 s) | *"¿Juegos y batería o cámara brutal? 🥊 Antes de soltar tu grati, revisa qué iPhone te conviene de verdad. Todos incluyen 12 pruebas en vivo frente a ti, garantía real en tienda y lista blanca OSIPTEL. Consulta stock hoy por WhatsApp 👇"* | `Compara modelos y cotiza al toque` | `WHATSAPP_MESSAGE` |
| **C1-A3** | `V1` (`Video1_AntiEstafa_FINAL.mp4`, 26.4 s) | *"No arriesgues tu plata pagando a desconocidos. 🛡️ En IVOX PHONE pruebas tu equipo en tienda física (Galería Center Stand 117, Jr. Mariscal Luzuriaga 355, Jesús María), verificamos lista blanca OSIPTEL y te llevas Pack de Regalo incluido. Escríbenos para separar el tuyo 👇"* | `Tienda física en Jesús María · OSIPTEL` | `WHATSAPP_MESSAGE` |
| **C1-A4** | `V4` (`Video4_Regalo_Navidad_FINAL.mp4`, 27.2 s) | *"Regalo listo para sorprender sin complicarte. 🎁 iPhones Sellados y Open Box desde S/ 1,450 con Pack de Regalo IVOX incluido. Entrega inmediata en Galería Center (Stand 117), Jesús María. Sepáralo hoy por WhatsApp 👇"* | `iPhones desde S/ 1,450 · Regalo listo` | `WHATSAPP_MESSAGE` |

---

### Campaña 2 (`$5.00 USD/día` CBO · 33 %) — `IVOX_PE_Web_Catalogo_Visitas` *(PÁGINA WEB)*
- **ID en borrador (`DRAFT`, `active_errors: []`):** Campaña `120256629796320191` · Conjunto `120256629800840191` (`IVOX_Peru_Web_LPV_AdvantagePlus`, `PE`, `LANDING_PAGE_VIEWS`, Advantage+ Audience **ON**, Advantage+ Placements **ON**)
- **Página destino principal:** `https://ivoxphone.comunidadfortaleza.com/` (anclas verificadas: `#familia`, `#descubre`, `#accesorios`, `#paso-a-paso`, `#ubicacion`)
- **Fase A (Día 1 — mientras el Pixel `2239849850291774` junta datos):**
  - Objetivo: `OUTCOME_TRAFFIC` → Destino: **`WEBSITE`** + extensión **`message_extensions: whatsapp`** (doble salida: quien entra puede navegar precios en la web o abrir WhatsApp desde el anuncio)
  - Optimización: **`LANDING_PAGE_VIEWS`** apenas el Pixel `2239849850291774` esté pegado en `<head>` (`LINK_CLICKS` únicamente si se lanza antes de instalar el Pixel)
- **Fase B (cuando el Pixel registre volumen de eventos `Contact` / `Lead`):**
  - Duplicar como **`OUTCOME_LEADS`** → **`WEBSITE`**, optimizando a conversión real en la web (`Contact` o `Lead`).
- **Audiencia y Ubicaciones:** Lima Metropolitana + Callao (18–45) · Advantage+ Audience · Advantage+ Placements (FB + IG)

| Anuncio | Video | URL con UTM | Copy principal | Titular | CTA |
|---|---|---|---|---|---|
| **C2-W1** | `V1` (`Video1_AntiEstafa_FINAL.mp4`) | `https://ivoxphone.comunidadfortaleza.com/?utm_source=meta&utm_medium=paid&utm_campaign=ivox_web_catalogo&utm_content=v1_antiestafa#familia` | *"¿Cansado de preguntar precio por DM y que no te respondan? 🔍 Mira TODOS los iPhones (Series 13 a 18 Pro Max) con precios reales en soles, Sellados y Open Box, en nuestra web oficial. 12 pruebas en vivo y lista blanca OSIPTEL en Galería Center (Stand 117), Jesús María."* | `Ver precios reales Series 13–18 Pro Max` | `SHOP_NOW` |
| **C2-W2** | `V3` (`Reel1_v11_FINAL.mp4`) | `https://ivoxphone.comunidadfortaleza.com/?utm_source=meta&utm_medium=paid&utm_campaign=ivox_web_catalogo&utm_content=v3_presupuesto#familia` | *"Desde iPhone 13 (S/ 1,450) hasta iPhone 18 Pro Max (S/ 5,900 Sellado). 💻 Compara versiones, capacidades (eSIM / Chip físico) y arma tu próximo iPhone con Pack de Regalo incluido en nuestra página oficial."* | `Compara iPhone por presupuesto en la web` | `LEARN_MORE` |
| **C2-W3** | `V2` (`Video2_Batalla_Grati_FINAL.mp4`) | `https://ivoxphone.comunidadfortaleza.com/?utm_source=meta&utm_medium=paid&utm_campaign=ivox_web_catalogo&utm_content=v2_batalla#paso-a-paso` | *"¿No decides entre Open Box o Sellado? Entra a la web y mira nuestro paso a paso: 12 pruebas en vivo en tienda, migración asistida de datos y cómo llegar a Galería Center (Stand 117), Jesús María."* | `Revisa cómo probar y reservar tu iPhone` | `LEARN_MORE` |

---

### Campaña 3 (`$3.00 USD/día` CBO · 20 %) — `IVOX_PE_Retargeting_Omnicanal_Cierre`
- **ID en borrador (`DRAFT`, `active_errors: []`):** Campaña `120256629796340191` · Conjunto `120256629800880191` (`IVOX_Retargeting_IG_FB_Web`, Advantage+ Audience **OFF** por ser `CUSTOM_AUDIENCE_ONLY` con los 4 públicos reales)
- **Objetivo:** `OUTCOME_ENGAGEMENT` → **`WHATSAPP`** (`C3-R1`) + opción tráfico a `#ubicacion` (`C3-R2`)
- **Públicos personalizados reales (ya creados / listos al aceptar Términos):**
  - `IVOX - Interactuaron IG 90d` (`120256629684230191`) ✅
  - `IVOX - Interactuaron FB 90d` (`120256629684310191`) ✅
  - `IVOX - Visitantes Web 30d` (`120256629773520191`) ✅
  - `IVOX - Alta Intención Web Top 25% 30d` (`120256629773540191`) ✅

| Anuncio | Destino | Video | Copy principal | Titular | CTA |
|---|---|---|---|---|---|
| **C3-R1** | WhatsApp `+51 936 148 252` | `V4` (`Video4_Regalo_Navidad_FINAL.mp4`) | *"¿Ya viste los modelos en nuestra web o Instagram? 👋 Reserva el tuyo con 50% y paga el resto al probarlo en vivo en Galería Center (Stand 117), Jesús María. Incluye lista blanca OSIPTEL y Pack de Regalo IVOX. ¿Te confirmamos stock hoy?"* | `Reserva con 50% y prueba en tienda` | `WHATSAPP_MESSAGE` |
| **C3-R2** | Web (`#ubicacion`) | `V1` (`Video1_AntiEstafa_FINAL.mp4`) | *"Estamos a 1 cuadra de Metro de Garzón y cerca de la Parroquia San José. 📍 Mira cómo llegar a Galería Center (Stand 117), Jr. Mariscal Luzuriaga 355, Jesús María, y haz las 12 pruebas en vivo antes de llevarte tu iPhone."* | `Cómo llegar a Galería Center Stand 117` | `LEARN_MORE` |

---

### Anexo — Estructura de Catálogo Meta (Opcional cuando la dueña apruebe el nombre)

Precios verificados en `https://ivoxphone.comunidadfortaleza.com/` (no se inventan precios de AirPods, horarios ni stock):

| Serie / Modelo | Condición | Precio verificado (`S/`) | ID web referencia |
|---|---|---:|---|
| iPhone 13 | Open Box | S/ 1,450 | `13-base` |
| iPhone 14 | Open Box | S/ 1,550 | `14-ob-128` |
| iPhone 14 Pro | Open Box | S/ 1,900 | `14p-ob-128-*` |
| iPhone 14 Pro Max | Open Box | S/ 2,300 | `14pm-ob-128-*` |
| iPhone 15 | Open Box / Sellado | S/ 1,850 OB · S/ 2,599 Sellado | `15-ob-*` / `15-s-128` |
| iPhone 16 | Open Box / Sellado | S/ 2,300 OB · S/ 2,800 Sellado | `16-ob-*` / `16-s-128` |
| iPhone 17 | Open Box / Sellado | S/ 2,800 OB · S/ 3,300 Sellado | `17-ob-*` / `17-s-256-*` |
| iPhone 17 Pro Max | Open Box / Sellado | S/ 4,300 OB · S/ 4,700 Sellado | `17pm-ob-*` / `17pm-s-*` |
| iPhone 18 Pro | Sellado | S/ 5,000 | `18p-s-256-esim` |
| iPhone 18 Pro Max | Sellado | S/ 5,900 | `18pm-s-256-esim` |

*(Nombre sugerido cuando la dueña apruebe crear el catálogo en Meta: `"IVOX PHONE - Catálogo iPhones Perú"`.)*

---

## 5. Escenarios de Presupuesto (USD y S/ referenciales — la dueña elige)

*No se creará ninguna campaña con gasto hasta que la dueña confirme uno de estos escenarios (o su monto propio). Tipo de cambio referencial: ~`S/ 3.70` por USD.*

| Escenario | Presupuesto diario | Aprox. mensual | Distribución diaria | Ideal para |
|---|---:|---:|---|---|
| **Opción 1 — Inicial** | **`$8 USD/día`** (~S/ 30) | ~$240 USD (~S/ 888) | C1 WhatsApp `$5` + C2 Web `$3` | Probar qué video trae más chats y visitas reales la primera semana |
| **Opción 2 — Recomendada** | **`$15 USD/día`** (~S/ 55) | ~$450 USD (~S/ 1,665) | C1 WhatsApp `$6.75` (45%) + C2 Web `$5.25` (35%) + C3 Retargeting `$3.00` (20%, desde Día 7) | Arrancar todo el embudo FB + IG + Web + cierre automático |
| **Opción 3 — Escala** | **`$25 USD/día`** (~S/ 92) | ~$750 USD (~S/ 2,775) | C1 `$11.25` + C2 `$8.75` + C3 `$5.00` | Cobertura agresiva Lima + Perú y salto a `OUTCOME_LEADS` web |

---

## 6. KPIs Objetivo (Mercado Perú) y Reglas de Optimización

| Métrica | Meta saludable (Perú) | Acción si está por debajo/encima |
|---|---|---|
| **Retención 3 s (`Thumbstop Rate`)** | `>= 30%` | Si es `< 22%`, cambiar el primer clip/gancho de los 0–2 s |
| **CTR (enlace)** | `>= 1.2%` | Si es `< 0.8%` tras 3 días, rotar titular o copy con precio `S/` |
| **Costo por conversación WhatsApp** | `$0.60 – $1.80 USD` | Pausar anuncios `> $2.50 USD` tras `$10` gastados sin mensajes |
| **Costo por Vista de Página Destino (`LPV`)** | `$0.08 – $0.25 USD` | Verificar carga móvil de la web y confirmar que el Pixel dispare `PageView` |

**Regla de revisión:**
- **Día 3:** Apagar solo creativos claramente sin respuesta (no tocar campaña ganadora en aprendizaje).
- **Día 7:** Activar **Campaña 3 (Retargeting Omnicanal)** y subir `+20%` únicamente al conjunto con mejor costo por conversación/cierre real en tienda.

---

## 7. Checklist de 3 Confirmaciones para Activar (0 gasto hasta aprobar)

1. **Presupuesto:** confirmar monto diario o mensual (ej. `$8`, `$15` o `$25 USD/día`) y si arrancamos en Lima + Callao o todo el Perú.
2. **Accesos técnicos de la cuenta (5 minutos):**
   - Agregar método de pago en `IVOXPHONE-NAVIDAD` (`949851661547675`).
   - ✅ **Términos de Públicos Personalizados aceptados** y 4 públicos creados (`120256629684230191`, `120256629684310191`, `120256629773520191`, `120256629773540191`).
   - ✅ **Pixel `2239849850291774` ya instalado y en vivo** en `https://ivoxphone.comunidadfortaleza.com/` con `PageView`, `ViewContent`, `Lead`, `Contact` y `FindLocation` (commit `b940b18`).
3. **Aprobaciones de marca:** confirmar si desea crear el **Catálogo Meta** (`"IVOX PHONE - Catálogo iPhones Perú"`) y si autoriza marcar **`self_ai_disclosure` (`OPT_IN`)** para el anuncio `V3` (donde se reemplazó la caja con IA OmniFlash).
