# Buen Punto GDL

Sitio de descubrimiento local y promoción digital para conectar a consumidores con productos, servicios y negocios.

## Desarrollo

- Requisitos: Node.js 20 o posterior y pnpm.
- Instala dependencias con `pnpm install`.
- Inicia el entorno local con `pnpm dev`.
- Genera el sitio estático con `pnpm build`.
- Sirve la compilación local con `pnpm preview`.

## Contenido editable

- `src/pages/`: inicio, catálogos de productos, negocios y servicios, página Para negocios, rutas legales y fichas de negocios destacados.
- `src/layouts/SiteLayout.astro`: navegación, pie, transiciones, filtros, interacciones y botón flotante de WhatsApp.
- `src/components/OfferCard.astro`: tarjeta compartida para productos y servicios con categoría, zona, nivel y contacto.
- Los sliders y carruseles Swiper priorizan niveles Recomendado en adelante; Sección propia y superiores aparecen también en el slider principal.
- `data/products.json`, `data/services.json`: productos y servicios con categoría, negocio y zonas.
- `data/providers.json`: perfiles, catálogo, fotos, horarios, cobertura, WhatsApp y redes de cada negocio.
- `data/locations.json`: zonas de servicio para los filtros.
- `data/levels.json`: cinco niveles de promoción y sus precios, alcances y límites.
- `src/input.css` y `tailwind.config.js`: identidad visual y estilos.

Los perfiles y artículos marcados como muestra son datos ficticios. Las fotos de demostración se sirven desde Unsplash. La ruta `/afiliados/` redirige a `/para-negocios/` para conservar el enlace anterior.
