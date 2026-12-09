@AGENTS.md

# Kapola landing

- Fuente de requisitos: `prompt-landing-kapola-v2.md`. Stack fijo: Next 16 App Router, Tailwind v4, Motion (`motion/react-m` + LazyMotion), shadcn solo para el Dialog del pedido.
- Catálogo en `data/menu.ts`; WhatsApp/IG/formato del mensaje en `lib/site.ts`. Sin backend ni localStorage.
- Tokens de marca y utilidades `candy-btn`, `candy-btn-soft`, `candy-tag`, `candy-title` en `app/globals.css`. Identidad plana del Manual de marca V1.2026: sin degradados, relieve 3D ni glassmorphism.
- En `next/image` usar `preload` (no `priority`). Copy en español colombiano, cercano y con humor.
- Imágenes provisionales generadas por `scripts/process-assets.mjs` (sobrescribe `public/images/`).

## Working set de ECC (solo estos)

ECC trae 328 skills. En este repo aplican 12. No cargues otros sin motivo.

Diseno y acabado
- `frontend-design-direction` - juicio de diseno de producto para landing
- `design-system` - MODO AUDITORIA: los tokens ya viven en `app/globals.css`; puntuar la UI y marcar AI-slop, no regenerar tokens
- `make-interfaces-feel-better` - espaciado, tipografia, hit areas, estados de interaccion

Motion (`motion/react-m` + LazyMotion)
- `motion-foundations` - tokens de motion, springs, `prefers-reduced-motion`, seguridad SSR
- `motion-patterns` - animacion de un elemento concreto

Codigo
- `react-patterns` - limites server/client, disciplina de hooks
- `react-performance` - waterfalls, bundle, re-renders
- `nextjs-turbopack` - especifico de Next 16
- `typescript-patterns` - TS estricto

Alcance y verificacion
- `seo` - Core Web Vitals, schema; `robots.ts` y `sitemap.ts` ya existen
- `frontend-a11y` - `cart/order-dialog`, `mobile-nav`, foco y teclado
- `browser-qa` - veredicto SHIP / DO-NOT-SHIP antes de desplegar

Situacionales: `brand-voice` (copy contra el manual de marca), `click-path-audit` (si el carrito o el dialog dejan estado inconsistente).

NO aplican aqui pese al nombre: `taste` y `taste-application` (son para video musical, no diseno web), `liquid-glass-design` (iOS 26 SwiftUI, y el manual de marca prohibe glassmorphism), `accessibility` (usar `frontend-a11y`, es la version React/Next), `frontend-patterns` (redundante con react-patterns + react-performance).
