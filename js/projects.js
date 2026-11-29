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
import healthyFocusDesktopBalance from '../assets/projects/portafolio-healthyFocus/escritorio/desktop-balance.png';
import healthyFocusDesktopCalendar from '../assets/projects/portafolio-healthyFocus/escritorio/desktop-calendario.png';
import healthyFocusDesktopTimer from '../assets/projects/portafolio-healthyFocus/escritorio/desktop-cronometro.png';
import healthyFocusDesktopInfo from '../assets/projects/portafolio-healthyFocus/escritorio/desktop-info.png';
import healthyFocusMobileBalance from '../assets/projects/portafolio-healthyFocus/movil/mobile-balance.png';
import healthyFocusMobileCalendar from '../assets/projects/portafolio-healthyFocus/movil/mobile-calendario.png';
import healthyFocusMobileTimer from '../assets/projects/portafolio-healthyFocus/movil/mobile-cronometro.png';
import healthyFocusMobileInfo from '../assets/projects/portafolio-healthyFocus/movil/mobile-info.png';
import { initCarousel } from './animations/carousel.js';
import { t } from './i18n.js';

const projects = [
    {
        title: 'EchoT · Juego de mecanografía espacial',
        url: 'https://www.echot.day/',
        summary: 'EchoT es un juego web de mecanografía ambientado en la Estación Senda. Transcribe mensajes de la tripulación, valida órdenes de mantenimiento, corrige frases y mantén la señal con vida en una consola retrofuturista.',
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
        summary: 'Healthy-Focus es una aplicación web en desarrollo para acompañar sesiones de concentración con recordatorios de pausas y herramientas de seguimiento personal.',
        description: 'Healthy-Focus es un proyecto en etapa inicial que busca apoyar hábitos de enfoque y descanso frente a la pantalla. Actualmente integra un cronómetro, recordatorios de pausas, ejercicios de movimiento y seguimiento del progreso personal. Los ejercicios y textos disponibles hoy son genéricos y no sustituyen una valoración ni recomendaciones clínicas. Estoy en diálogo con profesionales de la salud para orientar futuras actualizaciones y mejorar el contenido con su experiencia. El proyecto continúa en desarrollo.',
        images: [
            { src: healthyFocusDesktopTimer, caption: 'Healthy-Focus · Cronómetro · Escritorio' },
            { src: healthyFocusMobileTimer, caption: 'Healthy-Focus · Cronómetro · Móvil' },
            { src: healthyFocusDesktopBalance, caption: 'Healthy-Focus · Balance · Escritorio' },
            { src: healthyFocusMobileBalance, caption: 'Healthy-Focus · Balance · Móvil' },
            { src: healthyFocusDesktopCalendar, caption: 'Healthy-Focus · Calendario · Escritorio' },
            { src: healthyFocusMobileCalendar, caption: 'Healthy-Focus · Calendario · Móvil' },
            { src: healthyFocusDesktopInfo, caption: 'Healthy-Focus · Información · Escritorio' },
            { src: healthyFocusMobileInfo, caption: 'Healthy-Focus · Información · Móvil' },
        ],
    },
];

export function initProjects() {
    const grid = document.querySelector('#projects-grid');
    const dialog = document.querySelector('#project-modal');
    if (!grid || !(dialog instanceof HTMLDialogElement)) return;

    const title = dialog.querySelector('#project-modal-title');
    const description = dialog.querySelector('#project-modal-description');
    const carousel = dialog.querySelector('.project-carousel-module');
    const track = carousel?.querySelector('.carousel-track');
    const closeButton = dialog.querySelector('#project-modal-close');
    const dots = carousel?.querySelector('.carousel-dots');
    if (!title || !description || !carousel || !track || !dots || !closeButton) return;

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
            image.loading = 'lazy';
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

    projects.filter((project) => project.published !== false).forEach((project) => {
        const card = document.createElement('article');
        card.className = 'project-card';

        const preview = document.createElement('img');
        preview.className = 'project-card-preview';
        preview.src = project.images[0].src;
        preview.alt = '';
        preview.loading = 'lazy';

        const content = document.createElement('div');
        content.className = 'project-card-content';

        const heading = document.createElement('h3');
        heading.className = 'project-card-title';
        heading.textContent = t(project.title);

        const summary = document.createElement('p');
        summary.className = 'project-card-summary';
        summary.textContent = t(project.summary);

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
        visitLink.textContent = t('Visitar proyecto');

        actions.append(detailsButton, visitLink);
        content.append(heading, summary, actions);
        card.append(preview, content);
        grid.append(card);
    });

    const comingSoon = document.createElement('article');
    comingSoon.className = 'project-card project-card-coming-soon';
    const comingSoonContent = document.createElement('div');
    comingSoonContent.className = 'project-coming-soon-content';
    const comingSoonTitle = document.createElement('h3');
    comingSoonTitle.className = 'project-card-title';
    comingSoonTitle.textContent = t('Próximamente');
    const comingSoonDescription = document.createElement('p');
    comingSoonDescription.className = 'project-card-summary';
    comingSoonDescription.textContent = t('Un nuevo proyecto estará disponible pronto.');
    comingSoonContent.append(comingSoonTitle, comingSoonDescription);
    comingSoon.append(comingSoonContent);
    grid.append(comingSoon);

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
