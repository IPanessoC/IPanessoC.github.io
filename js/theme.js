import { t } from './i18n.js';

const themeBtn = document.getElementById('theme-toggle');
const sunIcon = themeBtn?.querySelector('.sun-icon');
const moonIcon = themeBtn?.querySelector('.moon-icon');
const systemPrefersLight = window.matchMedia('(prefers-color-scheme: light)');

const savedTheme = localStorage.getItem('theme');
export let isLightMode = savedTheme === 'light' || (!savedTheme && systemPrefersLight.matches);

function applyThemeUI(isLight) {
    document.body.classList.toggle('light-theme', isLight);
    document.documentElement.classList.toggle('dark', !isLight);
    if (sunIcon) sunIcon.style.display = isLight ? 'none' : 'block';
    if (moonIcon) moonIcon.style.display = isLight ? 'block' : 'none';
    if (themeBtn) {
        themeBtn.setAttribute('aria-pressed', String(isLight));
        themeBtn.setAttribute('aria-label', t(isLight ? 'Cambiar al tema oscuro' : 'Cambiar al tema claro'));
    }
}

function updateCanvas() {
    if (typeof window.initCanvas === 'function') window.initCanvas();
}

applyThemeUI(isLightMode);

systemPrefersLight.addEventListener('change', (event) => {
    if (!localStorage.getItem('theme')) {
        isLightMode = event.matches;
        applyThemeUI(isLightMode);
        updateCanvas();
    }
});

themeBtn?.addEventListener('click', () => {
    isLightMode = !isLightMode;
    localStorage.setItem('theme', isLightMode ? 'light' : 'dark');
    applyThemeUI(isLightMode);
    updateCanvas();
});
