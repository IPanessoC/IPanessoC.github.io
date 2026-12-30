import { gsap } from 'gsap';
import '../../css/button-hover.css';

const lineActions = '.nav-links a, .card-link, .project-card-action, .text-button, .mobile-menu-toggle';
const cards = '.project-card:not(.project-card-coming-soon), .service-card-content, .cert-card';
const targets = `${lineActions}, ${cards}, button, [role="button"], .btn, .btn-cv-float, .theme-btn, .project-card-visit, .social-bubble, .template-option`;

export function initButtonHover() {
    const media = gsap.matchMedia();
    media.add('(prefers-reduced-motion: no-preference)', () => {
        const listeners = new AbortController();
        const active = new Map();

        function reset(button) {
            active.get(button)?.kill();
            active.delete(button);
            button.removeAttribute('data-hover-fill');
            for (const prop of ['--fill-x', '--fill-y', '--fill-radius', '--card-radius', '--underline-origin', '--underline-scale']) {
                button.style.removeProperty(prop);
            }
        }

        function animate(event) {
            const button = event.target;
            if (event.pointerType === 'touch' || !button.matches?.(targets)) return;
            const entering = event.type === 'pointerenter';
            if (entering && button.matches(':disabled, [aria-disabled="true"]')) return;
            if (!entering && !active.has(button)) return;

            const rect = button.getBoundingClientRect();
            if (!rect.width || !rect.height) return reset(button);
            const x = gsap.utils.clamp(0, 100, (event.clientX - rect.left) / rect.width * 100);
            active.get(button)?.kill();
            const onComplete = entering ? undefined : () => reset(button);
            if (button.matches(lineActions)) {
                button.style.setProperty('--underline-origin', x < 50 ? 'left' : 'right');
                active.set(button, gsap.to(button, {
                    '--underline-scale': entering ? 1 : 0,
                    duration: entering ? 0.24 : 0.18,
                    ease: entering ? 'power2.out' : 'power2.in',
                    onComplete,
                }));
                return;
            }

            const y = gsap.utils.clamp(0, 100, (event.clientY - rect.top) / rect.height * 100);
            button.style.setProperty('--fill-x', x + '%');
            button.style.setProperty('--fill-y', y + '%');
            const isCard = button.matches(cards);
            if (!isCard) button.setAttribute('data-hover-fill', '');
            // Un círculo CSS al 100% usa la diagonal normalizada. Amplía hasta cubrir el halo.
            const radius = isCard ? '165%' : '100%';
            active.set(button, gsap.to(button, {
                [isCard ? '--card-radius' : '--fill-radius']: entering ? radius : '0%',
                duration: isCard ? (entering ? 0.58 : 0.4) : (entering ? 0.42 : 0.28),
                ease: entering ? 'power2.inOut' : 'power2.in',
                onComplete,
            }));
        }

        // La captura también cubre los controles creados al cambiar proyectos o idioma.
        for (const type of ['pointerenter', 'pointerleave']) {
            document.addEventListener(type, animate, { capture: true, signal: listeners.signal });
        }
        return () => {
            listeners.abort();
            active.forEach((_, button) => reset(button));
        };
    });
    return () => media.revert();
}
