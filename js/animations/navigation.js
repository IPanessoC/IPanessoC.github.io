import { gsap } from 'gsap';
import { t } from '../i18n.js';
import { MOTION } from './config.js';
import { createResponsiveContext } from './context.js';

export function initNavigationAnimation() {
    const menuToggle = document.querySelector('.mobile-menu-toggle');
    const navLinks = document.querySelector('.nav-links');
    if (!menuToggle || !navLinks) return () => {};

    const links = [...navLinks.querySelectorAll('li')];
    const anchors = [...navLinks.querySelectorAll('a')];
    let isMenuOpen = false;
    let scrollTimeout;

    return createResponsiveContext(menuToggle.closest('.header') ?? document.body, (conditions, context) => {
        const { isMobile, reduceMotion } = conditions;
        const listeners = new AbortController();
        const timeline = gsap.timeline({ paused: true });
        const duration = reduceMotion ? 0 : MOTION.duration.menu;
        const itemDuration = reduceMotion ? 0 : MOTION.duration.menuItem;
        const stagger = reduceMotion ? 0 : 0.1;

        if (isMobile) {
            timeline.to(navLinks, {
                autoAlpha: 1,
                clipPath: 'circle(150% at calc(100% - 40px) 40px)',
                duration,
                ease: MOTION.ease.transition,
            }).from(links, {
                y: reduceMotion ? 0 : 30,
                opacity: 0,
                duration: itemDuration,
                stagger,
                ease: MOTION.ease.menu,
            }, reduceMotion ? 0 : '-=0.3');
        } else {
            timeline.to(navLinks, {
                autoAlpha: 1,
                x: 0,
                duration,
                ease: MOTION.ease.transition,
            }).from(links, {
                x: reduceMotion ? 0 : 30,
                opacity: 0,
                duration: itemDuration,
                stagger,
                ease: MOTION.ease.menu,
            }, reduceMotion ? 0 : '-=0.4');
        }

        const toggleMenu = () => {
            isMenuOpen = !isMenuOpen;
            menuToggle.classList.toggle('is-active', isMenuOpen);
            menuToggle.setAttribute('aria-expanded', String(isMenuOpen));
            menuToggle.setAttribute('aria-label', t(isMenuOpen ? 'Cerrar menú' : 'Abrir menú'));

            if (isMenuOpen) {
                timeline.play();
                document.body.style.overflow = 'hidden';
            } else {
                timeline.reverse();
                document.body.style.overflow = '';
            }
        };

        menuToggle.addEventListener('click', toggleMenu, { signal: listeners.signal });

        if (conditions.isDesktop) {
            const dismissMenu = () => {
                toggleMenu();
                menuToggle.focus({ preventScroll: true });
            };

            document.addEventListener('keydown', (event) => {
                if (!isMenuOpen || event.key !== 'Escape' || event.defaultPrevented) return;
                event.preventDefault();
                dismissMenu();
            }, { signal: listeners.signal });

            document.addEventListener('click', (event) => {
                if (!isMenuOpen || navLinks.contains(event.target) || menuToggle.contains(event.target)) return;

                // El primer clic exterior cierra el panel sin activar el contenido de fondo.
                event.preventDefault();
                event.stopPropagation();
                dismissMenu();
            }, { capture: true, signal: listeners.signal });
        }

        window.addEventListener('languagechange', () => {
            menuToggle.setAttribute('aria-label', t(isMenuOpen ? 'Cerrar menú' : 'Abrir menú'));
        }, { signal: listeners.signal });
        anchors.forEach((anchor) => {
            anchor.addEventListener('click', (event) => {
                if (!isMenuOpen) return;
                const targetId = anchor.getAttribute('href');
                if (!targetId?.startsWith('#')) return;
                event.preventDefault();
                const targetSection = document.querySelector(targetId);
                toggleMenu();

                if (targetSection) {
                    clearTimeout(scrollTimeout);
                    scrollTimeout = window.setTimeout(() => {
                        targetSection.scrollIntoView({
                            behavior: reduceMotion ? 'instant' : 'smooth',
                        });
                    }, isMobile && !reduceMotion ? 300 : 0);
                }
            }, { signal: listeners.signal });
        });

        return () => {
            listeners.abort();
            clearTimeout(scrollTimeout);
            timeline.kill();
            isMenuOpen = false;
            menuToggle.classList.remove('is-active');
            menuToggle.setAttribute('aria-expanded', 'false');
            menuToggle.setAttribute('aria-label', t('Abrir menú'));
            document.body.style.overflow = '';
            context.add(() => {
                gsap.set(navLinks, { clearProps: 'all' });
                gsap.set(links, { clearProps: 'all' });
            });
        };
    });
}
