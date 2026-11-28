# Portafolio de Inti Panesso

Sitio personal y portafolio profesional de Inti Panesso Chávez, enfocado en ciberseguridad, desarrollo web y soluciones con inteligencia artificial.

**Sitio publicado:** [ipanessoc.github.io](https://ipanessoc.github.io/)

## Contenido

- **Portafolio** (`index.html`): presentación, servicios, certificaciones, hoja de vida y canales de contacto.
- **Cuestionario web** (`cuestionario.html`): formulario de requerimientos con una vista previa personalizable de estilos.
- **Diseño adaptable** para dispositivos móviles y escritorio, con temas claro y oscuro e interfaz en español e inglés.

## Tecnologías

- HTML semántico, CSS y JavaScript nativo.
- [Vite](https://vite.dev/) como servidor de desarrollo y empaquetador.
- [Tailwind CSS v4](https://tailwindcss.com/) procesado durante el build: solo se generan las utilidades que el cuestionario utiliza.
- [GSAP](https://gsap.com/) instalado como dependencia para animaciones compiladas por Vite.

Recursos externos utilizados por las páginas:

- [Google Fonts](https://fonts.google.com/) para la interfaz del cuestionario.
- [Formspree](https://formspree.io/) para recibir las respuestas del formulario.

## Estructura

```text
.
├── index.html
├── cuestionario.html
├── googleca4ee28c05cbd6a7.html
├── script.js
├── package.json
├── package-lock.json
├── vite.config.js
├── css/
│   ├── main.css
│   ├── base.css
│   ├── theme.css
│   ├── terminal.css
│   ├── certificates.css
│   ├── about.css
│   ├── projects.css
│   ├── carousel.css
│   ├── contact.css
│   ├── navigation.css
│   ├── interactions.css
│   ├── responsive.css
│   └── cuestionario.css
├── js/
│   ├── animations/
│   │   ├── index.js
│   │   ├── config.js
│   │   ├── context.js
│   │   ├── hero.js
│   │   ├── carousel.js
│   │   └── navigation.js
│   ├── cuestionario.js
│   ├── i18n.js
│   ├── projects.js
│   └── theme.js
├── .github/
│   └── workflows/
│       └── deploy.yml
├── assets/
│   ├── projects/
│   │   ├── project-desktop-placeholder.svg
│   │   └── project-mobile-placeholder.svg
│   ├── CV/
│   ├── certificadosEditados/
│   ├── fotoProfesional1.jpg
│   ├── fotoProfesional2.jpg
│   └── logo-svg.svg
└── README.md
```

Los estilos del portafolio están organizados en módulos dentro de `css/` y se cargan desde `css/main.css`; `script.js` es su punto de entrada. La lógica vive en `js/`, y las animaciones GSAP se organizan por componente en `js/animations/`, con contextos reutilizables, limpieza al cambiar de breakpoint y respeto por `prefers-reduced-motion`. Los proyectos y sus imágenes se editan en `js/projects.js`; las imágenes SVG incluidas son marcadores temporales para reemplazar por capturas reales. El cuestionario usa Tailwind desde `css/cuestionario.css` y su lógica está en `js/cuestionario.js`. Ambas páginas comparten los módulos `js/theme.js` e `js/i18n.js`; el idioma elegido se conserva en `localStorage`. Vite compila las dos páginas y conserva el archivo de verificación de Google en el directorio de salida.

## Ejecución local

Requiere Node.js 22.12 o superior. Instala las dependencias y arranca el servidor de desarrollo:

```bash
npm ci
npm run dev
```

Vite muestra la dirección local en la terminal. Para comprobar la versión de producción:

```bash
npm run build
npm run preview
```

Los archivos listos para publicar se generan en `dist/`.

## Formulario de requerimientos

El envío del cuestionario se realiza mediante Formspree. La lógica y el endpoint configurado se encuentran en `js/cuestionario.js`; para cambiar el destino, actualiza allí la constante `ENDPOINT_FORMSPREE` con el endpoint de tu formulario.

## Publicación en GitHub Pages

El workflow `.github/workflows/deploy.yml` compila y publica automáticamente el sitio en GitHub Pages al actualizar la rama `main`, o al iniciarlo manualmente desde GitHub Actions. En **Settings → Pages → Build and deployment**, selecciona **GitHub Actions** como origen.

La configuración de Vite utiliza `base: '/'`, apropiado para el sitio de usuario `IPanessoC.github.io`. Los recursos referenciados por las páginas se incorporan al build; no publiques la carpeta fuente como artefacto.
