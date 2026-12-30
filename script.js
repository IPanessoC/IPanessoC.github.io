import './css/main.css';
import { initButtonHover } from './js/animations/button-hover.js';
import { initPortfolioAnimations } from './js/animations/index.js';
import { getLanguage, t } from './js/i18n.js';
import { initProjects } from './js/projects.js';
import { initBackground } from './js/background.js';

document.addEventListener("DOMContentLoaded", () => {
    initBackground();
    initButtonHover();

    const cvLink = document.getElementById('cv-download');
    if (cvLink) {
        const cvDirectory = new URL('.', cvLink.href);
        const cvFiles = { es: cvLink.download, en: cvLink.dataset.englishFile };

        function updateCvDownload() {
            const language = getLanguage();
            const filename = cvFiles[language];
            cvLink.href = new URL(filename, cvDirectory).href;
            cvLink.download = filename;
            cvLink.hreflang = language;
        }

        updateCvDownload();
        window.addEventListener('languagechange', updateCvDownload);
    }

    const typeTarget = document.getElementById('typewriter-target');
    if (typeTarget) {
        const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
        const wordsByLanguage = {
            es: ['tu proyecto', 'tu plataforma', 'tu presencia', 'tu alcance'],
            en: ['your project', 'your platform', 'your presence', 'your reach'],
        };
        let wordIndex = 0;
        let charIndex = 0;
        let isDeleting = false;
        let timeout;

        function typeWriterEffect() {
            const words = wordsByLanguage[getLanguage()];
            if (reducedMotion.matches) {
                typeTarget.textContent = words[0];
                return;
            }

            const currentWord = words[wordIndex];
            let typeSpeed;

            if (isDeleting) {
                typeTarget.textContent = currentWord.substring(0, charIndex - 1);
                charIndex--;
                typeSpeed = 40;
            } else {
                typeTarget.textContent = currentWord.substring(0, charIndex + 1);
                charIndex++;
                typeSpeed = 100 + Math.random() * 50;
            }

            if (!isDeleting && charIndex === currentWord.length) {
                isDeleting = true;
                typeSpeed = 2000;
            } else if (isDeleting && charIndex === 0) {
                isDeleting = false;
                wordIndex = (wordIndex + 1) % words.length;
                typeSpeed = 500;
            }

            timeout = window.setTimeout(typeWriterEffect, typeSpeed);
        }

        function resetTypewriter() {
            window.clearTimeout(timeout);
            wordIndex = 0;
            charIndex = 0;
            isDeleting = false;
            typeTarget.textContent = '';
            typeWriterEffect();
        }

        window.addEventListener('languagechange', resetTypewriter);
        reducedMotion.addEventListener('change', resetTypewriter);
        typeWriterEffect();
    }

    window.addEventListener('languagechange', () => {
        document.querySelectorAll('.carousel-dots').forEach((dots) => {
            dots.querySelectorAll('.dot').forEach((dot, index) => {
                dot.setAttribute('aria-label', `${t('Ir a diapositiva')} ${index + 1}`);
            });
        });
    });

    initPortfolioAnimations();
    initProjects();
});
