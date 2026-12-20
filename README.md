# Portfolio personal | React + SCSS

Landing page personal estilo Dark Tech, construida con React, Vite y SCSS. No requiere backend.

## Requisitos
- Node.js 20 o superior
- npm

## Instalación
```bash
npm install
npm run dev
```

## Compilar para producción
```bash
npm run build
npm run preview
```

El resultado de producción se genera en `dist/` y puede desplegarse en Netlify.

## Personalización obligatoria antes de publicar
Edita `src/config.js`:
- `name`: nombre que se mostrará en el Hero y footer.
- `email`: correo real de contacto.
- `whatsapp`: número internacional, solo dígitos, por ejemplo `51987654321`.
- `github` y `linkedin`: URLs de tus perfiles (se pueden añadir al footer cuando estén definidos).

La fotografía proporcionada está en `public/images/profile.webp`.

## Contenido de proyectos
Los proyectos iniciales se encuentran en `src/App.jsx`, en el arreglo `projects`. Las descripciones se basan en los desarrollos mencionados durante la conversación. Sustituye los mockups visuales por capturas reales y añade URLs públicas cuando quieras mostrar demos o repositorios.
