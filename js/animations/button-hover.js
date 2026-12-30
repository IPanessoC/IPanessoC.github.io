import { gsap } from 'gsap';
import '../../css/button-hover.css';

const buttons = 'button, [role="button"], .btn, .btn-cv-float, .card-link, .project-card-visit, .social-bubble';

export function initButtonHover() {
    const media = gsap.matchMedia();
    media.add('(prefers-reduced-motion: no-preference)', () => {
        const listeners = new AbortController();
        const active = new Map();

        function reset(button) {
            active.get(button)?.kill();
            active.delete(button);
            button.removeAttribute('data-hover-fill');
            for (const prop of ['--fill-x', '--fill-y', '--fill-radius']) {
                button.style.removeProperty(prop);
            }
        }

        function animate(event) {
            const button = event.target;
            if (event.pointerType === 'touch' || !button.matches?.(buttons)) return;
            const entering = event.type === 'pointerenter';
            if (entering && button.matches(':disabled, [aria-disabled="true"]')) return;
            if (!entering && !active.has(button)) return;

            const rect = button.getBoundingClientRect();
            if (!rect.width || !rect.height) return reset(button);
            const x = gsap.utils.clamp(0, 100, (event.clientX - rect.left) / rect.width * 100);
            const y = gsap.utils.clamp(0, 100, (event.clientY - rect.top) / rect.height * 100);
            button.style.setProperty('--fill-x', x + '%');
            button.style.setProperty('--fill-y', y + '%');
            button.setAttribute('data-hover-fill', '');
            active.get(button)?.kill();
            active.set(button, gsap.to(button, {
                '--fill-radius': entering ? '100%' : '0%',
                duration: entering ? 0.42 : 0.28,
                ease: entering ? 'power2.inOut' : 'power2.in',
                onComplete: entering ? undefined : () => reset(button),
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
