import desktopPlaceholder from '../projects/project-desktop-placeholder.svg';
import mobilePlaceholder from '../projects/project-mobile-placeholder.svg';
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
    const image = dialog.querySelector('#project-modal-image');
    const caption = dialog.querySelector('#project-modal-caption');
    const indicators = dialog.querySelector('#project-gallery-indicators');
    const closeButton = dialog.querySelector('#project-modal-close');
    const previousButton = dialog.querySelector('#project-gallery-previous');
    const nextButton = dialog.querySelector('#project-gallery-next');
    if (!title || !description || !image || !caption || !indicators || !closeButton || !previousButton || !nextButton) {
        return;
    }

    let activeProject;
    let activeIndex = 0;
    let opener;

    function renderImage() {
        const currentImage = activeProject.images[activeIndex];
        image.src = currentImage.src;
        image.alt = t('Marcador de posición para captura de pantalla del proyecto');
        caption.textContent = t(currentImage.caption);

        indicators.replaceChildren();
        activeProject.images.forEach((_, index) => {
            const indicator = document.createElement('button');
            indicator.type = 'button';
            indicator.className = 'project-gallery-indicator';
            indicator.setAttribute('aria-label', `${t('Ir a imagen')} ${index + 1}`);
            if (index === activeIndex) indicator.setAttribute('aria-current', 'true');
            indicator.addEventListener('click', () => {
                activeIndex = index;
                renderImage();
            });
            indicators.append(indicator);
        });

        previousButton.hidden = activeProject.images.length < 2;
        nextButton.hidden = activeProject.images.length < 2;
    }

    function openProject(project, trigger) {
        activeProject = project;
        activeIndex = 0;
        opener = trigger;
        title.textContent = t(project.title);
        description.textContent = t(project.description);
        renderImage();
        dialog.showModal();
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

    previousButton.addEventListener('click', () => {
        activeIndex = (activeIndex - 1 + activeProject.images.length) % activeProject.images.length;
        renderImage();
    });
    nextButton.addEventListener('click', () => {
        activeIndex = (activeIndex + 1) % activeProject.images.length;
        renderImage();
    });
    closeButton.addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', (event) => {
        if (event.target === dialog) dialog.close();
    });
    dialog.addEventListener('keydown', (event) => {
        if (event.key === 'Escape') {
            event.preventDefault();
            dialog.close();
            return;
        }
        if (event.key === 'ArrowLeft' && activeProject.images.length > 1) {
            event.preventDefault();
            previousButton.click();
        }
        if (event.key === 'ArrowRight' && activeProject.images.length > 1) {
            event.preventDefault();
            nextButton.click();
        }
    });
    dialog.addEventListener('close', () => opener?.focus());
}
