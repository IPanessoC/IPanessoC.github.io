import { gsap } from 'gsap';
import { MOTION } from './config.js';
import { createResponsiveContext } from './context.js';

export function initHeroAnimation() {
    const hero = document.querySelector('.hero-section');
    if (!hero) return () => {};

    return createResponsiveContext(hero, ({ reduceMotion }) => {
        if (reduceMotion) return;

        const timeline = gsap.timeline();
        timeline
            .from(hero.querySelector('.tagline'), {
                y: 20,
                opacity: 0,
                duration: MOTION.duration.entrance,
                ease: MOTION.ease.entrance,
                delay: 0.2,
            })
            .from(hero.querySelector('h1'), {
                y: 20,
                opacity: 0,
                duration: MOTION.duration.entrance,
                ease: MOTION.ease.entrance,
            }, '-=0.6')
            .from(hero.querySelector('h2'), {
                y: 20,
                opacity: 0,
                duration: MOTION.duration.entrance,
                ease: MOTION.ease.entrance,
            }, '-=0.6')
            .from(hero.querySelector('.hero-description'), {
                y: 20,
                opacity: 0,
                duration: MOTION.duration.entrance,
                ease: MOTION.ease.entrance,
            }, '-=0.6')
            .from(hero.querySelector('.cta-group'), {
                y: 20,
                opacity: 0,
                duration: MOTION.duration.entrance,
                ease: MOTION.ease.entrance,
            }, '-=0.6');
    });
}
