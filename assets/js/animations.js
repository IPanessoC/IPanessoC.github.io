import { gsap } from 'gsap';
import { t } from './i18n.js';

const MOTION = {
    ease: {
        entrance: 'power3.out',
        transition: 'power3.inOut',
        menu: 'power2.out',
    },
    duration: {
        entrance: 0.8,
        carousel: 0.9,
        menu: 0.6,
        menuItem: 0.4,
    },
    carouselInterval: 4500,
};

function createResponsiveContext(scope, setup) {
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

function initHeroAnimation() {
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

function initCarousel(module) {
    const track = module.querySelector('.carousel-track');
    const slides = [...module.querySelectorAll('.carousel-slide')];
    const viewport = module.querySelector('.carousel-viewport');
    const dotsContainer = module.querySelector('.carousel-dots, #carousel-dots');
    if (!track || !slides.length) return () => {};

    return createResponsiveContext(module, ({ reduceMotion }, context) => {
        const listeners = new AbortController();
        const { signal } = listeners;
        const previousButton = module.querySelector('.prev-btn');
        const nextButton = module.querySelector('.next-btn');
        let currentIndex = 0;
        let isAnimating = false;
        let autoPlayInterval;
        let resizeTimeout;
        let wheelTimeout;
        let tutorialObserver;
        let tutorialTimeline;

        function updateDots(index) {
            dotsContainer?.querySelectorAll('.dot').forEach((dot, dotIndex) => {
                const isActive = dotIndex === index;
                dot.classList.toggle('active', isActive);
                if (isActive) dot.setAttribute('aria-current', 'true');
                else dot.removeAttribute('aria-current');
            });
        }

        function stopAutoPlay() {
            clearInterval(autoPlayInterval);
            autoPlayInterval = undefined;
        }

        function startAutoPlay() {
            if (autoPlayInterval || reduceMotion || slides.length < 2) return;
            autoPlayInterval = window.setInterval(nextSlide, MOTION.carouselInterval);
        }

        function resetAutoPlay() {
            stopAutoPlay();
            startAutoPlay();
        }

        function goToSlide(targetIndex, direction) {
            if (isAnimating || targetIndex === currentIndex) return;
            isAnimating = true;

            const currentCard = slides[currentIndex];
            const nextCard = slides[targetIndex];
            updateDots(targetIndex);

            context.add(() => {
                if (reduceMotion) {
                    gsap.set(currentCard, { opacity: 0, pointerEvents: 'none' });
                    gsap.set(nextCard, {
                        opacity: 1,
                        pointerEvents: 'auto',
                        xPercent: 0,
                        rotationY: 0,
                        z: 0,
                    });
                    currentIndex = targetIndex;
                    isAnimating = false;
                    return;
                }

                gsap.set([currentCard, nextCard], { zIndex: 1 });
                gsap.set(nextCard, { zIndex: 2 });
                gsap.timeline({
                    onComplete: () => {
                        gsap.set(currentCard, { pointerEvents: 'none' });
                        gsap.set(nextCard, { pointerEvents: 'auto' });
                        currentIndex = targetIndex;
                        isAnimating = false;
                    },
                })
                    .to(currentCard, {
                        xPercent: -60 * direction,
                        rotationY: -55 * direction,
                        z: -400,
                        opacity: 0,
                        duration: MOTION.duration.carousel,
                        ease: MOTION.ease.transition,
                    }, 0)
                    .fromTo(nextCard,
                        { xPercent: 60 * direction, rotationY: 55 * direction, z: -400, opacity: 0 },
                        {
                            xPercent: 0,
                            rotationY: 0,
                            z: 0,
                            opacity: 1,
                            duration: MOTION.duration.carousel,
                            ease: MOTION.ease.transition,
                        },
                        0,
                    )
                    .to(track, {
                        height: nextCard.offsetHeight,
                        duration: MOTION.duration.carousel,
                        ease: MOTION.ease.transition,
                    }, 0);
            });
        }

        function nextSlide() {
            goToSlide((currentIndex + 1) % slides.length, 1);
        }

        function previousSlide() {
            goToSlide((currentIndex - 1 + slides.length) % slides.length, -1);
        }

        context.add(() => {
            if (viewport) gsap.set(viewport, { overflow: 'hidden', perspective: 1200 });
            gsap.set(track, {
                height: slides[0].offsetHeight || 440,
                position: 'relative',
            });

            slides.forEach((slide, index) => {
                gsap.set(slide, { clearProps: 'transform,rotationY,z' });
                gsap.set(slide, {
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    width: '100%',
                    opacity: index === 0 ? 1 : 0,
                    xPercent: index === 0 ? 0 : 100,
                    rotationY: index === 0 ? 0 : 45,
                    z: index === 0 ? 0 : -400,
                    zIndex: index === 0 ? 2 : 1,
                    pointerEvents: index === 0 ? 'auto' : 'none',
                });
                const card = slide.querySelector('.service-card-content');
                if (card) gsap.set(card, { clearProps: 'scale,opacity' });
            });

            track.classList.add('is-ready');

            if (dotsContainer) {
                dotsContainer.replaceChildren();
                slides.forEach((_, index) => {
                    const dot = document.createElement('button');
                    dot.type = 'button';
                    dot.className = `dot${index === 0 ? ' active' : ''}`;
                    dot.setAttribute('aria-label', `${t('Ir a diapositiva')} ${index + 1}`);
                    if (index === 0) dot.setAttribute('aria-current', 'true');
                    dot.addEventListener('click', () => {
                        goToSlide(index, index > currentIndex ? 1 : -1);
                        resetAutoPlay();
                    }, { signal });
                    dotsContainer.appendChild(dot);
                });
            }
        });

        if (viewport) {
            viewport.addEventListener('mouseenter', stopAutoPlay, { signal });
            viewport.addEventListener('mouseleave', startAutoPlay, { signal });
            viewport.addEventListener('focusin', stopAutoPlay, { signal });
            viewport.addEventListener('focusout', startAutoPlay, { signal });
            viewport.addEventListener('keydown', (event) => {
                if (event.key === 'ArrowRight') nextSlide();
                if (event.key === 'ArrowLeft') previousSlide();
                if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') resetAutoPlay();
            }, { signal });

            let touchStartX = 0;
            viewport.addEventListener('touchstart', (event) => {
                touchStartX = event.changedTouches[0].screenX;
                stopAutoPlay();
            }, { passive: true, signal });
            viewport.addEventListener('touchend', (event) => {
                const difference = touchStartX - event.changedTouches[0].screenX;
                if (difference > 50) nextSlide();
                else if (difference < -50) previousSlide();
                startAutoPlay();
            }, { passive: true, signal });

            const tutorial = module.querySelector('.swipe-tutorial-overlay');
            const tutorialContent = tutorial?.querySelector('.tutorial-content');
            if (tutorial && tutorialContent && viewport) {
                tutorialObserver = new IntersectionObserver(([entry]) => {
                    if (!entry.isIntersecting) return;
                    tutorialObserver.disconnect();
                    context.add(() => {
                        tutorialTimeline = gsap.timeline()
                            .to(tutorial, {
                                autoAlpha: 1,
                                duration: reduceMotion ? 0 : 0.3,
                                ease: 'power2.out',
                            })
                            .to(tutorialContent, {
                                y: 0,
                                duration: reduceMotion ? 0 : 0.3,
                                ease: 'power2.out',
                            }, '<')
                            .to(tutorial, {
                                autoAlpha: 0,
                                duration: reduceMotion ? 0 : 0.3,
                                delay: 1.5,
                            });
                    });
                }, { threshold: 0.25 });
                tutorialObserver.observe(viewport);
            }

            let wheelAccumulatorX = 0;
            let isWheelCooldown = false;
            viewport.addEventListener('wheel', (event) => {
                if (Math.abs(event.deltaY) > Math.abs(event.deltaX)) return;
                event.preventDefault();
                if (isWheelCooldown || isAnimating) return;

                wheelAccumulatorX += event.deltaX;
                if (Math.abs(wheelAccumulatorX) > 60) {
                    if (wheelAccumulatorX > 0) nextSlide();
                    else previousSlide();
                    resetAutoPlay();
                    wheelAccumulatorX = 0;
                    isWheelCooldown = true;
                    wheelTimeout = window.setTimeout(() => {
                        isWheelCooldown = false;
                    }, 600);
                }
            }, { passive: false, signal });

            let isDragging = false;
            let startDragX = 0;
            viewport.addEventListener('mousedown', (event) => {
                isDragging = true;
                startDragX = event.clientX;
                stopAutoPlay();
            }, { signal });
            window.addEventListener('mouseup', () => {
                isDragging = false;
                startAutoPlay();
            }, { signal });
            viewport.addEventListener('mousemove', (event) => {
                if (!isDragging || isAnimating) return;
                const difference = startDragX - event.clientX;
                if (Math.abs(difference) > 60) {
                    isDragging = false;
                    if (difference > 0) nextSlide();
                    else previousSlide();
                    resetAutoPlay();
                }
            }, { signal });
        }

        nextButton?.addEventListener('click', () => {
            nextSlide();
            resetAutoPlay();
        }, { signal });
        previousButton?.addEventListener('click', () => {
            previousSlide();
            resetAutoPlay();
        }, { signal });

        const handleResize = () => {
            clearTimeout(resizeTimeout);
            resizeTimeout = window.setTimeout(() => {
                const activeSlide = slides[currentIndex];
                if (activeSlide && !reduceMotion) {
                    context.add(() => gsap.to(track, {
                        height: activeSlide.offsetHeight,
                        duration: 0.3,
                    }));
                } else if (activeSlide) {
                    context.add(() => gsap.set(track, { height: activeSlide.offsetHeight }));
                }
            }, 200);
        };
        window.addEventListener('resize', handleResize, { signal });

        startAutoPlay();

        return () => {
            listeners.abort();
            stopAutoPlay();
            tutorialObserver?.disconnect();
            tutorialTimeline?.kill();
            clearTimeout(resizeTimeout);
            clearTimeout(wheelTimeout);
            track.classList.remove('is-ready');
        };
    });
}

function initNavigationAnimation() {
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

export function initPortfolioAnimations() {
    const cleanups = [
        initHeroAnimation(),
        ...[...document.querySelectorAll('.carousel-module, #services')].map(initCarousel),
        initNavigationAnimation(),
    ];

    return () => cleanups.forEach((cleanup) => cleanup());
}
