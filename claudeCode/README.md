# 9.ZERO — Diego Quiroz

> Developer de experiencias web inmersivas con IA.

No es un portafolio. Es una experiencia. Una sola pantalla que comunica quién soy, qué construyo y por qué contratarme.

## Objetivos

- Que el visitante quiera contratarme
- Que vea mi trabajo
- Que entienda mi filosofía

## Principios de diseño

- Una sola pantalla, sin scroll infinito
- Fondo `#191919`, acento dorado
- Cero decoración innecesaria
- Carga ultrarrápida, cero fricción

## Stack

| Capa | Tecnología |
|---|---|
| Framework | Next.js 14 (App Router) |
| Lenguaje | TypeScript |
| Estilos | Tailwind CSS |
| Animaciones | GSAP |
| 3D | React Three Fiber |
| IA | Agente integrado (Capa 4) |
| Deploy | Vercel |

## Estructura

```
9zero/
├── src/
│   └── app/
│       ├── layout.tsx
│       ├── page.tsx
│       └── globals.css
├── components/
│   ├── canvas/       # Mundo 3D (R3F)
│   ├── ui/           # Componentes base
│   └── sections/     # Secciones de la página
├── lib/
│   └── animations.ts # GSAP utilities
└── public/
    └── fonts/
```

## Roadmap

- [x] MVP — HTML/CSS/JS estático (`/mvp`)
- [ ] Capa 1 — Base: Next.js + TypeScript + Tailwind
- [ ] Capa 2 — Animaciones con GSAP
- [ ] Capa 3 — Mundo 3D con React Three Fiber
- [ ] Capa 4 — Agente IA integrado
- [ ] Capa 5 — Deploy en Vercel

## Desarrollo local

```bash
cd 9zero
npm install
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000)

---

**Diego Quiroz** · [dgoqzt@gmail.com](mailto:dgoqzt@gmail.com)
