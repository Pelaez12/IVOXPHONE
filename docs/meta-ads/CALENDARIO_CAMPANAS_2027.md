# Calendario de Campañas Meta Ads 2026–2027 — IVOX PHONE

> **Estado general:** Todas las campañas están creadas en **BORRADOR (`DRAFT`)** en **`IVOXPHONE-NAVIDAD` (`949851661547675`)** con **`$0` gastados** hasta que se agregue método de pago y se apruebe publicar.

## Activos base conectados
- **Meta Business Portfolio:** `IVOX PHONE ` (`1564519535399109`)
- **Página Facebook:** `IVOX PHONE` (`681659415028233`)
- **Instagram:** `@ivoxphone_oficial` (`17841427938739143`)
- **WhatsApp Business:** `+51 936 148 252` (`BUSINESS`, CTWA elegible)
- **Meta Web Pixel (en vivo):** `2239849850291774` (`IVOX PHONE Web Pixel`, Coincidencias Avanzadas **ON — 11 campos**)
- **Catálogo Meta (conectado al Pixel):** `927217533786157` (`IVOX PHONE - Catálogo iPhones Perú`, 10 productos reales verificados)
- **4 Públicos Personalizados:**
  - `IVOX - Interactuaron IG 90d` (`120256629684230191`)
  - `IVOX - Interactuaron FB 90d` (`120256629684310191`)
  - `IVOX - Visitantes Web 30d` (`120256629773520191`)
  - `IVOX - Alta Intención Web Top 25% 30d` (`120256629773540191`)

## Roadmap de Campañas (Diciembre 2026 → Marzo 2027)

| Mes / Estado | Nombre en Meta Ads | `campaign_id` | `ad_set_id` | Presupuesto diario (`DRAFT`) | Objetivo / Destino |
|---|---|---|---|---:|---|
| **Diciembre (Activa — WhatsApp)** | `IVOX_PE_ClickToWhatsApp_Ventas` | `120256629796310191` | `120256629800640191` | `$7.00 USD` | `OUTCOME_ENGAGEMENT` → WhatsApp (4 videos HD) |
| **Diciembre (Activa — Web)** | `IVOX_PE_Web_Catalogo_Visitas` | `120256629796320191` | `120256629800840191` | `$5.00 USD` | `OUTCOME_TRAFFIC` → Web `LPV` (3 videos HD) |
| **Diciembre (Activa — Retargeting)** | `IVOX_PE_Retargeting_Omnicanal_Cierre` | `120256629796340191` | `120256629800880191` | `$3.00 USD` | `OUTCOME_ENGAGEMENT` → WhatsApp (`CUSTOM_AUDIENCE_ONLY`, 2 videos HD) |
| **PRÓXIMA CAMPAÑA ENERO** | `PROXIMA CAMPAÑA ENERO — IVOX_PE_Verano_Renovacion` | `120256633579300191` | `120256633583150191` | `$10.00 USD` | `OUTCOME_ENGAGEMENT` → WhatsApp (Perú, A+A **ON**) |
| **PRÓXIMA CAMPAÑA FEBRERO** | `PROXIMA CAMPAÑA FEBRERO — IVOX_PE_SanValentin_Regalo` | `120256633579430191` | `120256633583310191` | `$10.00 USD` | `OUTCOME_ENGAGEMENT` → WhatsApp (Perú, A+A **ON**) |
| **PRÓXIMA CAMPAÑA MARZO** | `PROXIMA CAMPAÑA MARZO — IVOX_PE_BackToClass_Web` | `120256633579720191` | `120256633583330191` | `$10.00 USD` | `OUTCOME_TRAFFIC` → Web `LPV` (Perú, A+A **ON**) |

## Embudo de eventos del Pixel (`2239849850291774`)

1. `PageView` — Carga inicial en `<head>` (`index.html`).
2. `Search` — Filtros por serie o condición (`Open Box` / `Sellados`) en `#familia`.
3. `ViewContent` — Apertura de ficha de producto (`ModelSpecModal`) con `content_ids` compatibles con el Catálogo `927217533786157` y valor en `PEN`.
4. `InitiateCheckout` — Apertura del modal de cotización (`QuoteModal`).
5. `Lead` — Clic en **"Cotizar aquí"**, **"Enviar por WhatsApp"** en modales, o botones de **`#campanas`** (*Activa Diciembre / Enero / Febrero / Marzo*).
6. `Contact` — Clic directo en enlaces `wa.me/` / `api.whatsapp.com` fuera de modales.
7. `FindLocation` — Clic en enlaces a Google Maps (`Galería Center Stand 117`).
8. `HighIntentEngaged` *(evento personalizado)* — Permanencia ≥ 30 s en la landing.

## Esquema de atribución UTM → WhatsApp

`?utm_source=meta&utm_medium=paid&utm_campaign=<campana>&utm_content=<anuncio>`

Los parámetros UTM y `fbclid` se guardan automáticamente en `sessionStorage` (`ivox_attribution_v1`), se adjuntan a cada evento de `fbq` y se añaden como `[Campaña: <ref>]` al final de cada mensaje prellenado de WhatsApp para saber qué anuncio cerró cada venta.
