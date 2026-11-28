import { initCarousel } from './carousel.js';
import { initHeroAnimation } from './hero.js';
import { initNavigationAnimation } from './navigation.js';

export function initPortfolioAnimations() {
    const cleanups = [
        initHeroAnimation(),
        ...[...document.querySelectorAll('.carousel-module, #services')].map((module) => initCarousel(module)),
        initNavigationAnimation(),
    ];

    return () => cleanups.forEach((cleanup) => cleanup());
}
