import desktopPlaceholder from '../assets/projects/project-desktop-placeholder.svg';
import mobilePlaceholder from '../assets/projects/project-mobile-placeholder.svg';
import { initCarousel } from './animations/carousel.js';
import { t } from './i18n.js';

const getPlaceholderImages = () => [
    { src: desktopPlaceholder, caption: 'Vista de escritorio' },
    { src: mobilePlaceholder, caption: 'Vista móvil' },
];

const projects = [
    {
        title: 'Proyecto A',
        summary: 'Descripción breve editable para presentar el Proyecto A.',
        description: 'Descripción detallada editable del Proyecto A. Sustituye este texto por el objetivo, las funcionalidades principales y las tecnologías utilizadas.',
        images: getPlaceholderImages(),
    },
    {
        title: 'Proyecto B',
        summary: 'Descripción breve editable para presentar el Proyecto B.',
        description: 'Descripción detallada editable del Proyecto B. Sustituye este texto por el objetivo, las funcionalidades principales y las tecnologías utilizadas.',
        images: getPlaceholderImages(),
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
            image.alt = t('Marcador de posición para captura de pantalla del proyecto');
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

    projects.forEach((project) => {
        const card = document.createElement('button');
        card.type = 'button';
        card.className = 'project-card';
        card.setAttribute('aria-haspopup', 'dialog');
        card.setAttribute('aria-controls', 'project-modal');

        const preview = document.createElement('img');
        preview.className = 'project-card-preview';
        preview.src = project.images[0].src;
        preview.alt = '';
        preview.loading = 'lazy';

        const content = document.createElement('span');
        content.className = 'project-card-content';

        const heading = document.createElement('span');
        heading.className = 'project-card-title';
        heading.textContent = t(project.title);

        const summary = document.createElement('span');
        summary.className = 'project-card-summary';
        summary.textContent = t(project.summary);

        const action = document.createElement('span');
        action.className = 'project-card-action';
        action.textContent = t('Ver detalles');

        content.append(heading, summary, action);
        card.append(preview, content);
        card.addEventListener('click', () => openProject(project, card));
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
