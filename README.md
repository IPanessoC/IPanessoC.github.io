# Portafolio profesional de Inti Panesso Chávez

![IPanessoC](./assets/title.svg)

[Español](#español) · [English](#english)

## Español

**Portafolio de desarrollo web y editor interactivo para solicitudes de proyectos**

Diseñé y desarrollé este sitio para mostrar qué construyo y cómo tomo decisiones de implementación. El portafolio presenta mis proyectos de desarrollo web y ciberseguridad. El cuestionario ayuda a una persona a probar el contenido y el estilo de su próxima web antes de solicitarla.

[Ver el portafolio](https://ipanessoc.github.io/) · [Probar el cuestionario](https://ipanessoc.github.io/cuestionario.html) · [Consultar mi CV](https://ipanessoc.github.io/assets/CV/CV_Inti_Panesso.pdf)

### El producto

- **Proyectos.** Fichas de EchoT, Healthy-Focus, Encrypted Locker y CyberNotes con decisiones de implementación y galerías de móvil y escritorio.
- **Cuestionario interactivo.** Tres puntos de partida para una página de servicios, un portafolio o una landing de producto, con personalización visual, edición en tiempo real y revisión antes del envío.
- **Experiencia compartida.** Diseño adaptable, interfaz en español e inglés, temas claro y oscuro y un fondo animado que respeta la preferencia de movimiento reducido.

### Desarrollo y decisiones técnicas

- **Galerías a partir de datos.** Centralicé las descripciones, los enlaces y las capturas de cada proyecto en un módulo JavaScript. Las fichas y las galerías siguen la misma estructura. [Datos y galerías](js/projects.js)
- **Edición y vista previa.** Separé los ajustes de plantilla y estilo de los textos introducidos. En móvil, un selector visible al desplazarse permite pasar del formulario a la vista previa. La revisión final precede al envío mediante Formspree. [Editor y envío](js/cuestionario.js)
- **Componentes compartidos y publicación.** Reutilicé los módulos de tema, idioma y fondo Canvas. Usé CSS modular, Tailwind CSS para el cuestionario y GSAP para las animaciones de interfaz. Vite compila las dos páginas y GitHub Actions las publica en GitHub Pages. [Fondo animado](js/background.js) · [Configuración de Vite](vite.config.js) · [Flujo de publicación](.github/workflows/deploy.yml)

### Autoría

**Inti Panesso Chávez** · Desarrollador web con enfoque en seguridad · Pasto, Colombia. [GitHub](https://github.com/IPanessoC) · [LinkedIn](https://www.linkedin.com/in/inti-panesso-ch%C3%A1vez-2b2260362/)

## English

**Web development portfolio and interactive project request editor**

I designed and built this site to show what I make and how I approach implementation decisions. The portfolio presents my web development and cybersecurity work. The questionnaire helps prospective clients try out content and styles for their next website before submitting a request.

[View the portfolio](https://ipanessoc.github.io/) · [Try the questionnaire](https://ipanessoc.github.io/cuestionario.html) · [View my CV in Spanish](https://ipanessoc.github.io/assets/CV/CV_Inti_Panesso.pdf)

### The product

- **Project showcase.** EchoT, Healthy-Focus, Encrypted Locker, and CyberNotes, with implementation decisions and galleries for mobile and desktop.
- **Interactive questionnaire.** Starting points for a services website, a portfolio, or a product landing page, with style controls, live editing, and a review step before submission.
- **Shared experience.** Responsive layout, Spanish and English support, light and dark themes, and an animated background that respects reduced-motion preferences.

### Development and engineering decisions

- **Data-driven galleries.** I centralized project descriptions, links, and screenshots in a JavaScript module. Project cards and galleries follow the same structure. [Project data and galleries](js/projects.js)
- **Editing and preview.** I separated template and style settings from the text people enter. On mobile, a switch stays visible while scrolling so people can move between the form and the preview. Requests go through a review step before submission via Formspree. [Editor and submission](js/cuestionario.js)
- **Shared components and publishing.** I reused the theme, language, and Canvas background modules. I used modular CSS, Tailwind CSS for the questionnaire, and GSAP for interface animations. Vite builds both pages, and GitHub Actions publishes them to GitHub Pages. [Animated background](js/background.js) · [Vite configuration](vite.config.js) · [Publishing workflow](.github/workflows/deploy.yml)

### Author

**Inti Panesso Chávez** · Web developer focused on security · Pasto, Colombia. [GitHub](https://github.com/IPanessoC) · [LinkedIn](https://www.linkedin.com/in/inti-panesso-ch%C3%A1vez-2b2260362/)
