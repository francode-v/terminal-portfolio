# francode-v-portfolio

Es mi primer proyecto con Astro: lo armé para tener un portfolio propio y, sobre todo, para aprender el framework construyendo algo mío en lugar de seguir un tutorial hasta el final.

Antes de seguir, un aviso: no es un proyecto terminado. Hay decisiones que tomé sin entender del todo cómo funcionaba Astro y hoy las haría distinto. Probablemente no hayan actualizaciones del código, dado que estoy trabajando en otro portfolio ahora mismo, intentando implementar todo de una manera más limpia de lo que he hecho aquí.

## La idea

El sitio entero gira alrededor de una terminal falsa. La ventana del costado derecho tiene tres pestañas (perfil, stack y consola) y la consola responde a comandos como `help`, `whoami`, `about`, `stack`, `contact` y `clear`. Los botones del hero no navegan a ningún lado: disparan un `CustomEvent` que abre la pestaña de la consola y ejecuta el comando correspondiente.

La estética imita una terminal de verdad: monoespaciada, bordes finos, colores apagados. Hay dos temas, `papel` (claro) y `midnight` (oscuro), y se guardan en `localStorage`.

Todo el contenido personal vive en `src/data/profile.ts`. Si quieres cambiar el nombre, el stack o los links, ese es el único archivo que hace falta tocar.

## Stack

- Astro 7 con salida estática (sin adapter, sin SSR)
- Tailwind CSS 4 a través de `@tailwindcss/vite`
- TypeScript en modo `strict`
- Cero librerías de UI y cero backend

## Correrlo en local

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # genera dist/
npm run preview  # sirve el build
npm run check    # astro check
```

## Estructura

```text
src/
├── components/
│   ├── hero/        HeroCard (nombre, bio y botones)
│   ├── terminal/    ventana, paneles, consola y comandos
│   ├── layout/      TopBar con el cambio de tema
│   ├── ui/          botones, links sociales
│   └── icons/       SVGs inline
├── data/profile.ts  contenido personal
├── layouts/         BaseLayout (head, fuentes, tema inicial)
├── lib/             tema y helper de escape de HTML
├── pages/           index.astro y 404.astro
├── styles/          global.css: tokens de color y utilidades
└── types.ts
```

## Contacto

- Email: francoo.oyarzun@gmail.com
- LinkedIn: [francooyarzun](https://www.linkedin.com/in/francooyarzun/)
- GitHub: [francode-v](https://github.com/francode-v)

---

Si estás mirando el código para evaluarme o para sacar ideas: es mi primer proyecto con Astro y se nota. Cualquier sugerencia es bienvenida.
