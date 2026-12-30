import '../css/cuestionario.css';
import { initButtonHover } from './animations/button-hover.js';
import { t } from './i18n.js';
import { initBackground } from './background.js';

initBackground();
initButtonHover();

const ENDPOINT_FORMSPREE = 'https://formspree.io/f/xvkgzkao';
const MAX_ITEMS = 6;

const styles = [
    { name: "Minimalista Elegante", fontClass: "font-inter", shape: [".3rem", "1px", "none"], colors: { primary: ["#ffffff", "#f8fafc", "#f1f5f9"], secondary: ["#0f172a", "#334155", "#64748b"] } },
    { name: "Brutalista Moderno", fontClass: "font-space", shape: ["0", "3px", "5px 5px 0"], colors: { primary: ["#ffffff", "#e5e5e5", "#d4d4d4"], secondary: ["#000000", "#ef4444", "#3b82f6"] } },
    { name: "Elegante Clásico", fontClass: "font-playfair", shape: [".45rem", "1px", "0 4px 13px"], colors: { primary: ["#faf9f6", "#f3f0e9", "#e8e2d5"], secondary: ["#1a1a1a", "#4a4a4a", "#8b7355"] } },
    { name: "Tecnológico / IT", fontClass: "font-roboto", shape: ["0 1rem", "1px", "0 5px 15px"], colors: { primary: ["#0f172a", "#1e293b", "#334155"], secondary: ["#38bdf8", "#818cf8", "#e0e7ff"] } },
    { name: "Amigable / Startup", fontClass: "font-poppins", shape: ["1rem", "1px", "0 3px 8px"], colors: { primary: ["#ffffff", "#fef2f2", "#fee2e2"], secondary: ["#ef4444", "#b91c1c", "#7f1d1d"] } },
    { name: "Editorial / Revista", fontClass: "font-lora", shape: [".2rem", "1px", "none"], colors: { primary: ["#fdfbf7", "#f4f0e6", "#e9e3d5"], secondary: ["#2c1810", "#4a2c2a", "#8c5a4f"] } },
    { name: "Monocromático Oscuro", fontClass: "font-inter", shape: [".6rem", "1px", "none"], colors: { primary: ["#09090b", "#18181b", "#27272a"], secondary: ["#fafafa", "#e4e4e7", "#a1a1aa"] } },
    { name: "Juguetón Pop", fontClass: "font-poppins", shape: ["1.5rem", "1px", "0 6px 15px"], colors: { primary: ["#fdf4ff", "#fae8ff", "#f5d0fe"], secondary: ["#c026d3", "#db2777", "#9333ea"] } },
    { name: "Corporativo Moderno", fontClass: "font-space", shape: [".45rem", "1px", "0 3px 10px"], colors: { primary: ["#ffffff", "#f3f4f6", "#e5e7eb"], secondary: ["#1d4ed8", "#1e40af", "#1f2937"] } },
    { name: "Vintage Nostálgico", fontClass: "font-lora", shape: [".7rem", "2px", "none"], colors: { primary: ["#fef3c7", "#fde68a", "#fcd34d"], secondary: ["#78350f", "#92400e", "#b45309"] } },
    { name: "Cyberpunk", fontClass: "font-roboto", shape: ["0", "3px", "0 4px 16px"], colors: { primary: ["#000000", "#111111", "#222222"], secondary: ["#00ff00", "#ff00ff", "#00ffff"] } },
    { name: "Lujo Moderno", fontClass: "font-playfair", shape: ["0", "1px", "none"], colors: { primary: ["#111827", "#1f2937", "#374151"], secondary: ["#fbbf24", "#f59e0b", "#d97706"] } },
    { name: "Natural Orgánico", fontClass: "font-inter", shape: ["35% 58% 48% 32%", "1px", "none"], colors: { primary: ["#f0fdf4", "#dcfce7", "#bbf7d0"], secondary: ["#14532d", "#166534", "#15803d"] } },
    { name: "Neumorfismo Suave", fontClass: "font-poppins", shape: ["1.4rem", "1px", "0 6px 18px"], colors: { primary: ["#f1f5f9", "#e2e8f0", "#cbd5e1"], secondary: ["#475569", "#334155", "#0f172a"] } },
    { name: "Geométrico Estricto", fontClass: "font-space", shape: ["0", "1px", "none"], colors: { primary: ["#ffffff", "#f4f4f5", "#e4e4e7"], secondary: ["#27272a", "#3f3f46", "#52525b"] } },
    { name: "Art Deco", fontClass: "font-playfair", shape: ["2rem 2rem .5rem .5rem", "2px", "none"], colors: { primary: ["#0f172a", "#1e293b", "#334155"], secondary: ["#d4af37", "#aa8c2c", "#fef08a"] } },
    { name: "Bauhaus", fontClass: "font-inter", shape: ["999px", "1px", "none"], colors: { primary: ["#f8fafc", "#f1f5f9", "#e2e8f0"], secondary: ["#dc2626", "#2563eb", "#eab308"] } },
    { name: "Tropical Vibrante", fontClass: "font-poppins", shape: ["1.25rem .4rem", "1px", "none"], colors: { primary: ["#ecfeff", "#cffafe", "#a5f3fc"], secondary: ["#0891b2", "#0d9488", "#ea580c"] } },
    { name: "Gótico / Dark", fontClass: "font-lora", shape: ["2rem 2rem 0 0", "2px", "none"], colors: { primary: ["#000000", "#0a0a0a", "#171717"], secondary: ["#a3a3a3", "#d4d4d8", "#7f1d1d"] } },
    { name: "Espacial Sci-Fi", fontClass: "font-roboto", shape: ["1.22rem", "1px", "0 5px 20px"], colors: { primary: ["#020617", "#0f172a", "#1e293b"], secondary: ["#c084fc", "#a855f7", "#38bdf8"] } }
];

const templates = {
    services: {
        name: 'Página de servicios',
        brand: 'Estudio Norte',
        kicker: 'Servicios a tu medida',
        headline: 'Dale forma a tu próximo proyecto',
        description: 'Acompañamos a personas y equipos con soluciones pensadas para sus necesidades.',
        action: 'Solicitar una consulta',
        section: 'Servicios',
        toggle: 'Mostrar servicios',
        field: 'Nombre del servicio',
        add: 'Agregar servicio',
        examples: ['Asesoría inicial', 'Acompañamiento personalizado'],
    },
    portfolio: {
        name: 'Portafolio',
        brand: 'Estudio Luna',
        kicker: 'Trabajo seleccionado',
        headline: 'Fotografía para recordar',
        description: 'Retratos y reportajes con una mirada cercana, desde los pequeños detalles hasta las historias completas.',
        action: 'Consultar disponibilidad',
        section: 'Proyectos',
        toggle: 'Mostrar proyectos',
        field: 'Nombre del proyecto',
        add: 'Agregar proyecto',
        examples: ['Retratos', 'Historias de bodas'],
    },
    product: {
        name: 'Landing de producto',
        brand: 'Bruma',
        kicker: 'Hecho para el día a día',
        headline: 'Un café que va contigo',
        description: 'Conoce una botella térmica pensada para llevar tu bebida favorita a donde vayas.',
        action: 'Conocer el producto',
        section: 'Beneficios',
        toggle: 'Mostrar beneficios',
        field: 'Beneficio del producto',
        add: 'Agregar beneficio',
        examples: ['Conserva la temperatura', 'Fácil de llevar'],
    },
};

const featuredStyles = ['Minimalista Elegante', 'Editorial / Revista', 'Tecnológico / IT', 'Natural Orgánico'];
const styleByName = new Map(styles.map((style) => [style.name, style]));
const blankItem = () => ({ title: '', description: '' });
const drafts = Object.fromEntries(Object.keys(templates).map((key) => [
    key, { includeItems: true, items: [blankItem()] },
]));

const byId = (id) => document.getElementById(id);
const workspace = byId('workspace');
const commonFields = Object.fromEntries(
    ['brand', 'headline', 'description', 'action'].map((key) => [key, byId(key)]),
);
const includeItems = byId('include-items');
const itemFields = byId('item-fields');
const addItem = byId('add-item');
const imageInput = byId('image-url');
const preview = byId('site-preview');
const previewImage = byId('site-image');
const previewItems = byId('site-items');
const preset = byId('style-preset');
const colors = byId('style-colors');
const font = byId('style-font');
const shape = byId('style-shape');
const swatches = byId('style-swatches');
const features = byId('feature-options');
const dialog = byId('review-dialog');
const form = byId('webForm');
const submitButton = byId('submit-request');
const successMessage = byId('request-success');
const requestError = byId('request-error');

let templateKey = document.querySelector('input[name="template"]:checked').value;
let imageUrl = '';
let imageError = '';
let isSending = false;

function setPreviewText(element, value, example) {
    element.translate = !value;
    const text = value || t(example);
    if (element.textContent !== text) element.textContent = text;
}

function getImageUrl(value) {
    try {
        const url = new URL(value);
        if (url.protocol === 'https:' && !url.username && !url.password) return url.href;
    } catch {
        return '';
    }
    return '';
}

function showImageError(message) {
    imageError = message;
    const feedback = byId('image-error');
    feedback.textContent = t(message);
    feedback.hidden = !message;
    if (message) imageInput.setAttribute('aria-invalid', 'true');
    else imageInput.removeAttribute('aria-invalid');
}

function updateImage() {
    const value = imageInput.value.trim();
    const url = value ? getImageUrl(value) : '';
    if (url === imageUrl && !imageError && (!value || url)) return;
    imageUrl = url;
    previewImage.hidden = true;
    showImageError(value && !url ? 'Usa un enlace público que empiece con https://.' : '');
    if (url) previewImage.src = url;
    else previewImage.removeAttribute('src');
}

previewImage.addEventListener('load', () => {
    if (!imageUrl) return;
    previewImage.hidden = false;
    showImageError('');
});
previewImage.addEventListener('error', () => {
    if (!imageUrl) return;
    previewImage.hidden = true;
    showImageError('La imagen no se pudo cargar. Comprueba que el enlace sea público.');
});
imageInput.addEventListener('change', updateImage);

function renderPreview() {
    const template = templates[templateKey];
    const draft = drafts[templateKey];
    preview.dataset.template = templateKey;
    byId('preview-template-name').textContent = t(template.name);
    byId('site-kicker').textContent = t(template.kicker);

    Object.entries(commonFields).forEach(([key, field]) => {
        setPreviewText(byId('site-' + key), field.value.trim(), template[key]);
    });
    setPreviewText(byId('site-footer-brand'), commonFields.brand.value.trim(), template.brand);

    byId('site-nav-section').textContent = t(template.section);
    byId('site-nav-section').hidden = !draft.includeItems;
    byId('site-items-section').hidden = !draft.includeItems;
    byId('site-items-heading').textContent = t(template.section);

    const filledItems = draft.items.filter((item) => item.title.trim() || item.description.trim());
    const items = filledItems.length ? filledItems : template.examples.map((title) => ({ title, description: '' }));
    previewItems.replaceChildren(...items.map((item) => {
        const card = document.createElement('div');
        card.className = 'site-item';
        const title = document.createElement('strong');
        setPreviewText(title, filledItems.length ? item.title.trim() : '', filledItems.length ? template.section : item.title);
        card.append(title);
        if (item.description.trim()) {
            const description = document.createElement('p');
            setPreviewText(description, item.description.trim(), '');
            card.append(description);
        }
        return card;
    }));
}

function makeItemField(item, key, labelText, maxLength) {
    const label = document.createElement('label');
    label.className = 'field';
    const caption = document.createElement('span');
    caption.textContent = t(labelText);
    const input = document.createElement(key === 'description' ? 'textarea' : 'input');
    input.value = item[key];
    input.maxLength = maxLength;
    if (input instanceof HTMLTextAreaElement) input.rows = 2;
    input.addEventListener('input', () => {
        item[key] = input.value;
        renderPreview();
    });
    label.append(caption, input);
    return label;
}

function renderItemFields() {
    const template = templates[templateKey];
    const draft = drafts[templateKey];
    const { items } = draft;
    byId('items-toggle-label').textContent = t(template.toggle);
    byId('items-editor').hidden = !draft.includeItems;
    includeItems.checked = draft.includeItems;
    addItem.textContent = t(template.add);
    addItem.hidden = items.length >= MAX_ITEMS;

    itemFields.replaceChildren(...items.map((item, index) => {
        const row = document.createElement('div');
        row.className = 'item-row';
        row.append(
            makeItemField(item, 'title', template.field, 100),
            makeItemField(item, 'description', 'Descripción (opcional)', 240),
        );
        if (items.length > 1) {
            const removeButton = document.createElement('button');
            removeButton.type = 'button';
            removeButton.className = 'text-button';
            removeButton.textContent = t('Quitar');
            removeButton.setAttribute('aria-label', t('Quitar elemento') + ' ' + (index + 1));
            removeButton.addEventListener('click', () => {
                items.splice(index, 1);
                renderItemFields();
                renderPreview();
                const target = itemFields.children[Math.min(index, items.length - 1)];
                target.querySelector('input').focus();
            });
            row.append(removeButton);
        }
        return row;
    }));
}

Object.values(commonFields).forEach((field) => field.addEventListener('input', renderPreview));

document.querySelectorAll('input[name="template"]').forEach((input) => {
    input.addEventListener('change', () => {
        templateKey = input.value;
        renderItemFields();
        renderPreview();
    });
});
includeItems.addEventListener('change', () => {
    drafts[templateKey].includeItems = includeItems.checked;
    byId('items-editor').hidden = !includeItems.checked;
    renderPreview();
});
addItem.addEventListener('click', () => {
    const { items } = drafts[templateKey];
    if (items.length >= MAX_ITEMS) return;
    items.push(blankItem());
    renderItemFields();
    renderPreview();
    itemFields.lastElementChild.querySelector('input').focus();
});

const editorButtons = [...workspace.querySelectorAll('.editor-toggle')];
const compactEditor = window.matchMedia('(width < 1100px)');
let lastOpenedEditor;

function setEditorExpanded(button, expanded) {
    const panel = byId(button.getAttribute('aria-controls'));
    const restoreFocus = !expanded && panel.contains(document.activeElement);
    button.setAttribute('aria-expanded', String(expanded));
    panel.hidden = !expanded;
    if (restoreFocus) button.focus({ preventScroll: true });
}

function closeOtherEditor(button) {
    const other = editorButtons.find((toggle) => toggle !== button);
    setEditorExpanded(other, false);
}

function revealOpenEditors() {
    const viewportHeight = document.documentElement.clientHeight;
    const editorBelowViewport = editorButtons.some((button) => {
        const panel = byId(button.getAttribute('aria-controls'));
        return !panel.hidden && panel.getBoundingClientRect().bottom > viewportHeight;
    });
    if (editorBelowViewport) {
        workspace.scrollIntoView({ block: 'start' });
    }
}

function openEditor(button) {
    if (compactEditor.matches) closeOtherEditor(button);
    setEditorExpanded(button, true);
    lastOpenedEditor = button;
    requestAnimationFrame(revealOpenEditors);
}

editorButtons.forEach((button) => {
    button.addEventListener('click', () => {
        if (button.getAttribute('aria-expanded') === 'true') setEditorExpanded(button, false);
        else openEditor(button);
    });
});

compactEditor.addEventListener('change', ({ matches }) => {
    const openButtons = editorButtons.filter((button) => button.getAttribute('aria-expanded') === 'true');
    if (!openButtons.length) return;

    const focusedEditor = document.activeElement?.closest('.editor-panel')?.querySelector('.editor-toggle');
    const keepOpen = openButtons.length === 1 ? openButtons[0] : focusedEditor ?? lastOpenedEditor;
    if (matches) closeOtherEditor(keepOpen);
    requestAnimationFrame(revealOpenEditors);
});

workspace.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape' || event.defaultPrevented) return;

    const button = event.target.closest('.editor-panel')?.querySelector('.editor-toggle[aria-expanded="true"]');
    if (!button) return;

    event.preventDefault();
    setEditorExpanded(button, false);
});

function relativeLuminance(hex) {
    const channels = hex.slice(1).match(/.{2}/g).map((value) => {
        const channel = parseInt(value, 16) / 255;
        return channel <= .04045 ? channel / 12.92 : ((channel + .055) / 1.055) ** 2.4;
    });
    return channels[0] * .2126 + channels[1] * .7152 + channels[2] * .0722;
}

function colorContrast(first, second) {
    const a = relativeLuminance(first) + .05;
    const b = relativeLuminance(second) + .05;
    return Math.max(a, b) / Math.min(a, b);
}

function applyStyle() {
    const { primary, secondary } = styleByName.get(colors.value).colors;
    const [radius, border, shadow] = styleByName.get(shape.value).shape;
    const [background, surface] = primary;
    const textCandidates = [...secondary, '#181123', '#ffffff'];
    const isReadable = (color) => [background, surface].every((bg) => colorContrast(bg, color) >= 4.5);
    const ink = textCandidates.find(isReadable) ?? '#181123';
    const muted = textCandidates.slice(1).find(isReadable) ?? ink;
    const variables = {
        'site-bg': background,
        'site-surface': surface,
        'site-text': ink,
        'site-muted': muted,
        'site-accent': secondary[1],
        'site-action': ink,
        'site-action-text': background,
        'site-font': 'var(--' + styleByName.get(font.value).fontClass + ')',
        'site-radius': radius,
        'site-border': border,
        'site-shadow': shadow === 'none' ? shadow : shadow + ' color-mix(in srgb, var(--site-text) 20%, transparent)',
    };
    Object.entries(variables).forEach(([key, value]) => preview.style.setProperty('--' + key, value));

    preset.value = [font.value, shape.value].every((name) => name === colors.value) ? colors.value : 'custom';
    swatches.querySelectorAll('button').forEach((button) => {
        button.setAttribute('aria-pressed', String(button.dataset.style === preset.value));
    });
}

function selectPreset(name) {
    colors.value = name;
    font.value = name;
    shape.value = name;
    applyStyle();
}

[preset, colors, font, shape].forEach((select) => {
    styles.forEach(({ name }) => select.add(new Option(t(name), name)));
});
preset.add(new Option(t('Personalizado'), 'custom'));
preset.options[preset.options.length - 1].disabled = true;
preset.addEventListener('change', () => selectPreset(preset.value));
[colors, font, shape].forEach((select) => select.addEventListener('change', applyStyle));

featuredStyles.forEach((name) => {
    const { colors: paletteColors } = styleByName.get(name);
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'style-swatch';
    button.dataset.style = name;
    const colorSamples = document.createElement('span');
    colorSamples.className = 'swatch-colors';
    colorSamples.setAttribute('aria-hidden', 'true');
    [paletteColors.primary[0], ...paletteColors.secondary.slice(0, 2)].forEach((color) => {
        const sample = document.createElement('i');
        sample.style.backgroundColor = color;
        colorSamples.append(sample);
    });
    const label = document.createElement('span');
    label.textContent = t(name);
    button.append(colorSamples, label);
    button.addEventListener('click', () => selectPreset(name));
    swatches.append(button);
});
selectPreset(styles[0].name);

function getBrief() {
    const template = templates[templateKey];
    const draft = drafts[templateKey];
    const copy = Object.fromEntries(
        Object.entries(commonFields).map(([key, field]) => [key, field.value.trim()]),
    );
    const items = draft.includeItems
        ? draft.items.map(({ title, description }) => ({
            title: title.trim(), description: description.trim(),
        })).filter((item) => item.title || item.description)
        : [];

    return {
        template,
        copy,
        items,
        includeItems: draft.includeItems,
        features: [...features.querySelectorAll('input:checked')].map((input) => input.value),
        style: {
            preset: preset.value,
            colors: colors.value,
            font: font.value,
            shape: shape.value,
        },
        image: getImageUrl(imageInput.value.trim()),
    };
}

function formatItems(items) {
    return items.map(({ title, description }) => [title, description].filter(Boolean).join(' — ')).join('\n');
}

function renderSummary() {
    const brief = getBrief();
    const rows = [
        ['Tipo de página', t(brief.template.name)],
        ['Marca', brief.copy.brand],
        ['Título principal', brief.copy.headline],
        ['Descripción breve', brief.copy.description],
        ['Texto del botón', brief.copy.action],
        ['Estilo de la página', t(brief.style.preset === 'custom' ? 'Personalizado' : brief.style.preset)],
        ...(brief.style.preset === 'custom' ? [
            ['Paleta de colores', t(brief.style.colors)],
            ['Tipografía', t(brief.style.font)],
            ['Bordes y formas', t(brief.style.shape)],
        ] : []),
        [brief.template.section, brief.includeItems ? formatItems(brief.items) || t('Por definir') : ''],
        ['Imagen opcional', brief.image],
        ['Funciones del sitio', brief.features.map(t).join(', ')],
    ];
    byId('request-summary').replaceChildren(...rows.filter(([, value]) => value).map(([label, value]) => {
        const row = document.createElement('div');
        const term = document.createElement('dt');
        term.textContent = t(label);
        const detail = document.createElement('dd');
        setPreviewText(detail, value, '');
        row.append(term, detail);
        return row;
    }));
}

const email = form.elements.email;
const phone = form.elements.tel;

function usesWhatsApp() {
    return form.elements['contact-method'].value === 'whatsapp';
}

function updateContact() {
    const whatsapp = usesWhatsApp();
    byId('email-field').hidden = whatsapp;
    email.disabled = whatsapp;
    email.required = !whatsapp;
    byId('whatsapp-field').hidden = !whatsapp;
    phone.disabled = !whatsapp;
    phone.required = whatsapp;
    phone.setCustomValidity('');
}

form.querySelectorAll('input[name="contact-method"]').forEach((input) => {
    input.addEventListener('change', updateContact);
});
phone.addEventListener('input', () => phone.setCustomValidity(''));

byId('review-request').addEventListener('click', () => {
    updateImage();
    if (imageInput.value.trim() && !imageUrl) {
        openEditor(byId('content-toggle'));
        imageInput.closest('details').open = true;
        workspace.scrollIntoView({ block: 'start' });
        imageInput.focus();
        return;
    }

    successMessage.hidden = true;
    requestError.hidden = true;
    renderSummary();
    dialog.showModal();
});
[byId('close-review'), byId('back-to-editor')].forEach((button) => {
    button.addEventListener('click', () => {
        if (!isSending) dialog.close();
    });
});
dialog.addEventListener('cancel', (event) => {
    if (isSending) event.preventDefault();
});

form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (isSending) return;

    const whatsapp = usesWhatsApp();
    const number = phone.value.trim();
    if (whatsapp && !/^\+?\d{7,15}$/.test(number.replace(/[\s().-]/g, ''))) {
        phone.setCustomValidity(t('Escribe un número de WhatsApp válido.'));
        phone.reportValidity();
        return;
    }

    const brief = getBrief();
    const palette = styleByName.get(brief.style.colors).colors;
    const payload = {
        Tipo_de_pagina: brief.template.name,
        Nombre_Marca: brief.copy.brand,
        Titulo: brief.copy.headline,
        Descripcion_Actividad: brief.copy.description,
        Texto_del_boton: brief.copy.action,
        Seccion_principal: brief.includeItems ? brief.template.section : '',
        Contenido_de_la_seccion: formatItems(brief.items),
        URL_de_imagen: brief.image,
        Funciones_Deseadas: brief.features.join(', '),
        Estilo_general: brief.style.preset === 'custom' ? 'Personalizado' : brief.style.preset,
        Estilo_Tipografia: brief.style.font,
        Estilo_Colores: brief.style.colors,
        Colores_Hexadecimales: [...palette.primary, ...palette.secondary].join(', '),
        Estilo_Formas: brief.style.shape,
        Medio_de_contacto: whatsapp ? 'WhatsApp' : 'Correo electrónico',
        ...(whatsapp ? { Telefono: number } : { email: email.value.trim() }),
        Tiempo_Estimado: form.elements.deadline.value.trim(),
        Comentarios: form.elements.comments.value.trim(),
    };

    isSending = true;
    submitButton.disabled = true;
    submitButton.textContent = t('Enviando…');
    requestError.hidden = true;
    try {
        const response = await fetch(ENDPOINT_FORMSPREE, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
            body: JSON.stringify(payload),
        });
        if (!response.ok) throw new Error('Form submission failed');

        form.reset();
        updateContact();
        dialog.close();
        successMessage.hidden = false;
        successMessage.focus();
    } catch {
        requestError.textContent = t('No pude enviar la solicitud. Puedes intentarlo de nuevo.');
        requestError.hidden = false;
    } finally {
        isSending = false;
        submitButton.disabled = false;
        submitButton.textContent = t('Enviar solicitud');
    }
});

window.addEventListener('languagechange', () => {
    [preset, colors, font, shape].forEach((select) => {
        [...select.options].forEach((option) => {
            option.textContent = t(option.value === 'custom' ? 'Personalizado' : option.value);
        });
    });
    renderItemFields();
    renderPreview();
    showImageError(imageError);
});

renderItemFields();
renderPreview();
updateContact();
