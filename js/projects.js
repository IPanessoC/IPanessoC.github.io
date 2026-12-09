import desktopStart from '../assets/projects/portafolio-echot/escritorio/01-inicio.png';
import mobileStart from '../assets/projects/portafolio-echot/movil/01-inicio.png';
import desktopModes from '../assets/projects/portafolio-echot/escritorio/02-selector-de-modos.png';
import mobileModes from '../assets/projects/portafolio-echot/movil/02-selector-de-modos.png';
import desktopLastSignal from '../assets/projects/portafolio-echot/escritorio/03-ultima-senal.png';
import mobileLastSignal from '../assets/projects/portafolio-echot/movil/03-ultima-senal.png';
import desktopOrbitalShift from '../assets/projects/portafolio-echot/escritorio/04-turno-orbital.png';
import mobileOrbitalShift from '../assets/projects/portafolio-echot/movil/04-turno-orbital.png';
import desktopInfinite from '../assets/projects/portafolio-echot/escritorio/05-infinito.png';
import mobileInfinite from '../assets/projects/portafolio-echot/movil/05-infinito.png';
import desktopGrammar from '../assets/projects/portafolio-echot/escritorio/06-gramatica.png';
import mobileGrammar from '../assets/projects/portafolio-echot/movil/06-gramatica.png';
import desktopUpgrades from '../assets/projects/portafolio-echot/escritorio/07-tienda-de-mejoras.png';
import mobileUpgrades from '../assets/projects/portafolio-echot/movil/07-tienda-de-mejoras.png';
import desktopGuide from '../assets/projects/portafolio-echot/escritorio/08-guia-y-teclado.png';
import mobileGuide from '../assets/projects/portafolio-echot/movil/08-guia-y-teclado.png';
import healthyFocusDesktopTimer from '../assets/projects/portafolio-healthyFocus/capturas/desktop-cronometro.jpg';
import healthyFocusMobileTimer from '../assets/projects/portafolio-healthyFocus/capturas/mobile-cronometro.jpg';
import healthyFocusDesktopBalance from '../assets/projects/portafolio-healthyFocus/capturas/desktop-balance.jpg';
import healthyFocusMobileBalance from '../assets/projects/portafolio-healthyFocus/capturas/mobile-balance.jpg';
import healthyFocusDesktopCalendar from '../assets/projects/portafolio-healthyFocus/capturas/desktop-calendario.jpg';
import healthyFocusMobileCalendar from '../assets/projects/portafolio-healthyFocus/capturas/mobile-calendario.jpg';
import healthyFocusDesktopInfo from '../assets/projects/portafolio-healthyFocus/capturas/desktop-info.jpg';
import healthyFocusMobileInfo from '../assets/projects/portafolio-healthyFocus/capturas/mobile-info.jpg';
import lockerDesktopHome from '../assets/projects/portafolio-encrypted-locker/desktop-inicio.jpg';
import lockerMobileHome from '../assets/projects/portafolio-encrypted-locker/mobile-inicio.jpg';
import lockerDesktopCreate from '../assets/projects/portafolio-encrypted-locker/desktop-crear-boveda.jpg';
import lockerMobileCreate from '../assets/projects/portafolio-encrypted-locker/mobile-crear-boveda.jpg';
import cyberNotesDesktopFrontPage from '../assets/projects/portafolio-cybernotes/desktop-portada.jpg';
import cyberNotesMobileFrontPage from '../assets/projects/portafolio-cybernotes/mobile-portada.jpg';
import cyberNotesDesktopArchive from '../assets/projects/portafolio-cybernotes/desktop-archivo.jpg';
import cyberNotesMobileArchive from '../assets/projects/portafolio-cybernotes/mobile-archivo.jpg';
import cyberNotesDesktopRegion from '../assets/projects/portafolio-cybernotes/desktop-region.jpg';
import cyberNotesMobileRegion from '../assets/projects/portafolio-cybernotes/mobile-region.jpg';
import healthyFocusCover from '../assets/projects/portafolio-healthyFocus/portada-cronometro.jpg';
import { initCarousel } from './animations/carousel.js';
import { t } from './i18n.js';

const projects = [
    {
        title: 'EchoT · Juego de mecanografía espacial',
        url: 'https://www.echot.day/',
        summary: 'Desarrollé un juego web de mecanografía con cuatro modos de práctica, desafíos diarios y una consola de estética CRT.',
        decision: 'Separé el idioma de la interfaz, el idioma de los textos y la distribución del teclado para que cada persona configure su práctica.',
        visitLabel: 'Probar EchoT',
        description: [
            'EchoT convierte la práctica de mecanografía en una misión a bordo de la Estación Senda. La consola Senda Pixel combina la estética de un monitor CRT con retratos de la tripulación, música y efectos sonoros. Cada partida pone a prueba tu velocidad, tu precisión o tu capacidad para corregir un mensaje bajo presión.',
            'En Última Señal, transcribes las despedidas de la tripulación antes de perder el enlace con Tierra. Turno Orbital te encarga validar órdenes y diagnósticos con un plazo por ronda. En Infinito, los aciertos recuperan tiempo y los errores lo descuentan. Gramática te pide corregir mensajes con faltas, abreviaturas y errores de tipeo.',
            'Cada modo ofrece un reto diario con clasificación personal y una opción de práctica con asistencia de escritura. En Última Señal y Turno Orbital puedes gastar los créditos que ganas al escribir para equipar mejoras de tiempo, puntuación o señal. La guía incluye ejercicios sin reloj y un teclado visual que indica qué tecla pulsar y con qué dedo. Puedes configurar por separado el idioma de la interfaz, el idioma de los textos y la distribución del teclado.',
            'El juego está desarrollado con TypeScript, Vite y GSAP. La consola se adapta a pantallas de escritorio y móviles.',
        ].join('\n\n'),
        images: [
            { src: desktopStart, caption: 'Escritorio · Inicio' },
            { src: mobileStart, caption: 'Móvil · Inicio' },
            { src: desktopModes, caption: 'Escritorio · Selector de modos' },
            { src: mobileModes, caption: 'Móvil · Selector de modos' },
            { src: desktopLastSignal, caption: 'Escritorio · Última Señal' },
            { src: mobileLastSignal, caption: 'Móvil · Última Señal' },
            { src: desktopOrbitalShift, caption: 'Escritorio · Turno Orbital' },
            { src: mobileOrbitalShift, caption: 'Móvil · Turno Orbital' },
            { src: desktopInfinite, caption: 'Escritorio · Infinito' },
            { src: mobileInfinite, caption: 'Móvil · Infinito' },
            { src: desktopGrammar, caption: 'Escritorio · Gramática' },
            { src: mobileGrammar, caption: 'Móvil · Gramática' },
            { src: desktopUpgrades, caption: 'Escritorio · Tienda de mejoras' },
            { src: mobileUpgrades, caption: 'Móvil · Tienda de mejoras' },
            { src: desktopGuide, caption: 'Escritorio · Guía y teclado' },
            { src: mobileGuide, caption: 'Móvil · Guía y teclado' },
        ],
    },
    {
        title: 'Healthy-Focus · Bienestar digital',
        url: 'https://ipanessoc.github.io/HealthyFocus/',
        summary: 'Desarrollé una aplicación web en evolución para registrar sesiones de concentración y hacer pausas frente a la pantalla.',
        decision: 'Reuní el cronómetro, los recordatorios y el balance de pausas para que el tiempo de trabajo y descanso se puedan consultar juntos.',
        visitLabel: 'Probar Healthy-Focus',
        cover: healthyFocusCover,
        description: 'Healthy-Focus es un proyecto en etapa inicial que busca apoyar hábitos de enfoque y descanso frente a la pantalla. Actualmente integra un cronómetro, recordatorios de pausas, ejercicios de movimiento y seguimiento del progreso personal. Los ejercicios y textos disponibles hoy son genéricos y no sustituyen una valoración ni recomendaciones clínicas. Estoy en diálogo con profesionales de la salud para orientar futuras actualizaciones y mejorar el contenido con su experiencia. El proyecto continúa en desarrollo.',
        images: [
            { src: healthyFocusDesktopTimer, caption: 'Escritorio · Cronómetro' },
            { src: healthyFocusMobileTimer, caption: 'Móvil · Cronómetro' },
            { src: healthyFocusDesktopBalance, caption: 'Escritorio · Balance' },
            { src: healthyFocusMobileBalance, caption: 'Móvil · Balance' },
            { src: healthyFocusDesktopCalendar, caption: 'Escritorio · Calendario' },
            { src: healthyFocusMobileCalendar, caption: 'Móvil · Calendario' },
            { src: healthyFocusDesktopInfo, caption: 'Escritorio · Información' },
            { src: healthyFocusMobileInfo, caption: 'Móvil · Información' },
        ],
    },
    {
        title: 'Encrypted Locker · Bóveda de contraseñas',
        url: 'https://ipanessoc.github.io/encrypted-locker/',
        summary: 'Desarrollé una aplicación web instalable para guardar contraseñas y notas en una bóveda cifrada portátil, por ejemplo en una memoria USB.',
        decision: 'Las operaciones criptográficas se ejecutan en el navegador. Al consultar una cuenta, se descifra solo su archivo.',
        visitLabel: 'Abrir Encrypted Locker',
        description: 'Encrypted Locker permite crear bóvedas o importar cuentas desde archivos CSV de Chrome, Firefox y Bitwarden. La importación deja revisar duplicados, campos faltantes y alias antes de guardar. Las bóvedas se pueden respaldar y restaurar en paquetes .locker.zip. La aplicación usa un catálogo cifrado y un archivo KDBX 4 por entrada, con las operaciones criptográficas en un worker del navegador.',
        images: [
            { src: lockerDesktopHome, caption: 'Escritorio · Inicio' },
            { src: lockerMobileHome, caption: 'Móvil · Inicio' },
            { src: lockerDesktopCreate, caption: 'Escritorio · Crear bóveda' },
            { src: lockerMobileCreate, caption: 'Móvil · Crear bóveda' },
        ],
    },
    {
        title: 'CyberNotes · Periódico de ciberseguridad',
        url: 'https://ipanessoc.github.io/CyberNotes/',
        summary: 'Construí un periódico digital bilingüe sobre ciberseguridad, con una portada diaria, cobertura de Colombia y Latinoamérica y un archivo histórico.',
        decision: 'Organicé las publicaciones de fuentes oficiales en fichas con fecha, enlace al original y filtros para volver a encontrarlas.',
        visitLabel: 'Leer CyberNotes',
        description: 'CyberNotes reúne noticias, incidentes, brechas y avisos de seguridad de software. Cada ficha resume qué pasó, a quién afecta y qué medidas indica la fuente oficial, cuando están disponibles. El archivo admite búsquedas por texto, CVE o GHSA y filtros combinables por fecha, región, tema y fuente. El proyecto usa JavaScript, Node.js, SQLite y GSAP.',
        images: [
            { src: cyberNotesDesktopFrontPage, caption: 'Escritorio · Portada' },
            { src: cyberNotesMobileFrontPage, caption: 'Móvil · Portada' },
            { src: cyberNotesDesktopArchive, caption: 'Escritorio · Archivo' },
            { src: cyberNotesMobileArchive, caption: 'Móvil · Archivo' },
            { src: cyberNotesDesktopRegion, caption: 'Escritorio · Colombia y Latinoamérica' },
            { src: cyberNotesMobileRegion, caption: 'Móvil · Colombia y Latinoamérica' },
        ],
    },
];

export function initProjects() {
    const projectCarousel = document.querySelector('#projects');
    const projectsTrack = projectCarousel?.querySelector('#projects-track');
    const dialog = document.querySelector('#project-modal');
    if (!projectsTrack || !(dialog instanceof HTMLDialogElement)) return;

    const title = dialog.querySelector('#project-modal-title');
    const description = dialog.querySelector('#project-modal-description');
    const carousel = dialog.querySelector('.project-carousel-module');
    const viewport = carousel?.querySelector('.carousel-viewport');
    const track = viewport?.querySelector('.carousel-track');
    const closeButton = dialog.querySelector('#project-modal-close');
    const dots = carousel?.querySelector('.carousel-dots');
    if (!title || !description || !carousel || !viewport || !track || !dots || !closeButton) return;

    let opener;
    let cleanupCarousel;

    function openProject(project, trigger) {
        cleanupCarousel?.();
        cleanupCarousel = undefined;
        opener = trigger;
        title.textContent = t(project.title);
        description.textContent = t(project.description);

        const slides = project.images.map((projectImage) => {
            const slide = document.createElement('div');
            slide.className = 'carousel-slide';

            const figure = document.createElement('figure');
            figure.className = 'project-gallery-slide';
            const image = document.createElement('img');
            image.src = projectImage.src;
            image.alt = t(projectImage.caption);
            image.draggable = false;
            image.loading = 'lazy';
            image.decoding = 'async';
            const caption = document.createElement('figcaption');
            caption.textContent = t(projectImage.caption);

            figure.append(image, caption);
            slide.append(figure);
            return slide;
        });
        track.replaceChildren(...slides);
        dots.replaceChildren();
        dialog.showModal();
        cleanupCarousel = initCarousel(carousel, { autoPlay: false });
    }

    function appendProjectSlide(card) {
        const slide = document.createElement('div');
        slide.className = 'carousel-slide';
        slide.append(card);
        projectsTrack.append(slide);
    }

    projects.filter((project) => project.published !== false).forEach((project) => {
        const card = document.createElement('article');
        card.className = 'project-card';

        const preview = document.createElement('img');
        preview.className = 'project-card-preview';
        preview.src = project.cover ?? project.images[0].src;
        preview.alt = '';
        preview.draggable = false;
        preview.loading = 'lazy';
        preview.decoding = 'async';

        const content = document.createElement('div');
        content.className = 'project-card-content';

        const heading = document.createElement('h3');
        heading.className = 'project-card-title';
        heading.textContent = t(project.title);

        const summary = document.createElement('p');
        summary.className = 'project-card-summary';
        summary.textContent = t(project.summary);

        const decision = document.createElement('p');
        decision.className = 'project-card-decision';
        decision.textContent = t(project.decision);

        const actions = document.createElement('div');
        actions.className = 'project-card-actions';

        const detailsButton = document.createElement('button');
        detailsButton.type = 'button';
        detailsButton.className = 'project-card-action';
        detailsButton.setAttribute('aria-haspopup', 'dialog');
        detailsButton.setAttribute('aria-controls', 'project-modal');
        detailsButton.textContent = t('Ver detalles');
        detailsButton.addEventListener('click', () => openProject(project, detailsButton));

        const visitLink = document.createElement('a');
        visitLink.className = 'project-card-visit';
        visitLink.href = project.url;
        visitLink.target = '_blank';
        visitLink.rel = 'noopener noreferrer';
        visitLink.textContent = t(project.visitLabel);

        actions.append(detailsButton, visitLink);
        content.append(heading, summary, decision, actions);
        card.append(preview, content);
        appendProjectSlide(card);
    });

    const comingSoon = document.createElement('article');
    comingSoon.className = 'project-card project-card-coming-soon';

    const comingSoonTitle = document.createElement('h3');
    comingSoonTitle.className = 'project-card-title';
    comingSoonTitle.textContent = t('Próximamente');

    const comingSoonNote = document.createElement('p');
    comingSoonNote.className = 'project-card-summary';
    comingSoonNote.textContent = t('Un nuevo proyecto estará disponible pronto.');

    comingSoon.append(comingSoonTitle, comingSoonNote);
    appendProjectSlide(comingSoon);
    initCarousel(projectCarousel, { autoPlay: false });

    closeButton.addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', (event) => {
        if (event.target === dialog) dialog.close();
    });
    dialog.addEventListener('keydown', (event) => {
        if (event.key === 'Escape') {
            event.preventDefault();
            dialog.close();
        }
    });
    dialog.addEventListener('close', () => {
        cleanupCarousel?.();
        cleanupCarousel = undefined;
        track.replaceChildren();
        dots.replaceChildren();
        opener?.focus();
    });
}
