# Nutrefit Landing PRO

Landing page premium de Nutrefit — Next.js 14 (App Router) + Tailwind CSS.

## Requisitos

- Node.js 18+
- npm o yarn

## Instalación

```bash
cd nutrefit-pro
npm install
```

## Desarrollo

```bash
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000).

## Editar WhatsApp

Abre `src/lib/config.ts` y edita:

- `whatsappNumber`: tu número con código de país (ej: 573001234567)
- `whatsappMessage`: mensaje prellenado para el usuario

## Build

```bash
npm run build
npm start
```

## Estructura

- `src/app/page.tsx` — Página principal (landing)
- `src/app/layout.tsx` — Layout y SEO
- `src/app/globals.css` — Estilos globales
- `src/components/` — Componentes reutilizables
- `src/lib/config.ts` — Configuración WhatsApp
