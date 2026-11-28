import { gsap } from 'gsap';

export function createResponsiveContext(scope, setup) {
    const media = gsap.matchMedia();

    media.add({
        isMobile: '(max-width: 768px)',
        isDesktop: '(min-width: 769px)',
        isTouch: '(hover: none) and (pointer: coarse)',
        reduceMotion: '(prefers-reduced-motion: reduce)',
    }, ({ conditions }) => {
        const context = gsap.context(() => {}, scope);
        let cleanup;

        context.add(() => {
            cleanup = setup(conditions, context);
        });

        return () => {
            cleanup?.();
            context.revert();
        };
    }, scope);

    return () => media.revert();
}
