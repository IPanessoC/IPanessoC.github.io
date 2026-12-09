# Portafolio profesional de Inti Panesso Chávez

Diseñé y desarrollé este sitio para mostrar mi trabajo en desarrollo web y ciberseguridad. Cada proyecto presenta qué construí, una decisión de implementación y capturas en móvil y escritorio. El sitio también incluye un cuestionario interactivo que ayuda a definir el alcance de un proyecto web antes de solicitarlo.

[Ver el portafolio](https://ipanessoc.github.io/) · [Probar el cuestionario](https://ipanessoc.github.io/cuestionario.html) · [Consultar mi CV](https://ipanessoc.github.io/assets/CV/CV_Inti_Panesso.pdf)

## Mi trabajo en el proyecto

- **Presentación de proyectos.** Diseñé un carrusel de fichas y galerías para explorar las interfaces de EchoT, Healthy-Focus, Encrypted Locker y CyberNotes. Organicé los datos y las capturas en un módulo que alimenta la sección de proyectos. [Ver proyectos](https://ipanessoc.github.io/#projects) · [Ver código](js/projects.js)
- **Cuestionario interactivo.** Construí un editor con tres puntos de partida para crear una página de servicios, un portafolio o una landing de producto. La vista previa refleja los textos y el estilo en tiempo real. En móvil, el selector permanece visible durante la edición y permite alternar entre el formulario y la vista previa. La persona puede revisar su solicitud antes de enviarla. [Ver código](js/cuestionario.js)
- **Experiencia compartida.** Integré temas claro y oscuro, una interfaz en español e inglés y un fondo animado en las dos páginas. Las preferencias de tema e idioma se guardan en el navegador y las animaciones respetan la preferencia de movimiento reducido. [Ver fondo animado](js/background.js) · [Ver traducciones](js/i18n.js)

## Implementación

El sitio usa HTML semántico, CSS modular y JavaScript. El cuestionario incorpora Tailwind CSS, las animaciones de interfaz usan GSAP y el fondo se dibuja con Canvas. Vite compila ambas páginas y GitHub Actions publica el resultado en GitHub Pages. Formspree recibe las solicitudes del cuestionario. [Configuración de Vite](vite.config.js) · [Flujo de publicación](.github/workflows/deploy.yml)

## Autor

**Inti Panesso Chávez** · Desarrollador web con enfoque en seguridad · Pasto, Colombia

[Perfil de GitHub](https://github.com/IPanessoC) · [Contacto](https://ipanessoc.github.io/#contact)
