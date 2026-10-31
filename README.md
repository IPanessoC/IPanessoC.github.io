# Portafolio de Inti Panesso

Sitio personal y portafolio profesional de Inti Panesso Chávez, enfocado en ciberseguridad, desarrollo web y soluciones con inteligencia artificial.

**Sitio publicado:** [ipanessoc.github.io](https://ipanessoc.github.io/)

## Contenido

- **Portafolio** (`index.html`): presentación, servicios, certificaciones, hoja de vida y canales de contacto.
- **Cuestionario web** (`cuestionario.html`): formulario de requerimientos con una vista previa personalizable de estilos.
- **Diseño adaptable** para dispositivos móviles y escritorio, con temas claro y oscuro.

## Tecnologías

- HTML semántico, CSS y JavaScript nativo.
- [Vite](https://vite.dev/) como servidor de desarrollo y empaquetador.
- [Tailwind CSS v4](https://tailwindcss.com/) procesado durante el build: solo se generan las utilidades que el cuestionario utiliza.

Recursos externos utilizados por las páginas:

- [GSAP](https://gsap.com/) para animaciones del portafolio.
- [Google Fonts](https://fonts.google.com/) para la interfaz del cuestionario.
- [Formspree](https://formspree.io/) para recibir las respuestas del formulario.

## Estructura

```text
.
├── index.html
├── cuestionario.html
├── googleca4ee28c05cbd6a7.html
├── styles.css
├── script.js
├── package.json
├── package-lock.json
├── vite.config.js
├── .github/
│   └── workflows/
│       └── deploy.yml
├── assets/
│   ├── css/
│   │   └── cuestionario.css
│   ├── js/
│   │   ├── cuestionario.js
│   │   └── theme.js
│   ├── CV/
│   ├── certificadosEditados/
│   ├── fotoProfesional1.jpg
│   ├── fotoProfesional2.jpg
│   └── logo-svg.svg
└── README.md
```

Los estilos y scripts del portafolio están en `styles.css` y `script.js`. El cuestionario usa Tailwind desde `assets/css/cuestionario.css`, la lógica está en `assets/js/cuestionario.js` y ambas páginas comparten el conmutador de tema de `assets/js/theme.js`. Vite compila las dos páginas y conserva el archivo de verificación de Google en el directorio de salida.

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

El envío del cuestionario se realiza mediante Formspree. La lógica y el endpoint configurado se encuentran en `assets/js/cuestionario.js`; para cambiar el destino, actualiza allí la constante `ENDPOINT_FORMSPREE` con el endpoint de tu formulario.

## Publicación en GitHub Pages

El workflow `.github/workflows/deploy.yml` compila y publica automáticamente el sitio en GitHub Pages al actualizar la rama `main`, o al iniciarlo manualmente desde GitHub Actions. En **Settings → Pages → Build and deployment**, selecciona **GitHub Actions** como origen.

La configuración de Vite utiliza `base: '/'`, apropiado para el sitio de usuario `IPanessoC.github.io`. Los recursos referenciados por las páginas se incorporan al build; no publiques la carpeta fuente como artefacto.
