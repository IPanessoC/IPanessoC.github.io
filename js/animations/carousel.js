import { gsap } from 'gsap';
import { t } from '../i18n.js';
import { MOTION } from './config.js';
import { createResponsiveContext } from './context.js';

export function initCarousel(module, { autoPlay = true } = {}) {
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
            if (!autoPlay || autoPlayInterval || reduceMotion || slides.length < 2) return;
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
            if (currentCard.contains(document.activeElement)) viewport?.focus({ preventScroll: true });
            currentCard.inert = true;
            nextCard.inert = false;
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
                    gsap.set(track, { height: nextCard.offsetHeight });
                    currentIndex = targetIndex;
                    isAnimating = false;
                    return;
                }

                viewport?.classList.add('is-sliding');
                gsap.set([currentCard, nextCard], { zIndex: 1 });
                gsap.set(nextCard, { zIndex: 2 });
                gsap.timeline({
                    onComplete: () => {
                        viewport?.classList.remove('is-sliding');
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
            gsap.set(track, {
                height: slides[0].offsetHeight || 440,
                position: 'relative',
            });

            slides.forEach((slide, index) => {
                slide.inert = index !== 0;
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
            viewport?.classList.remove('is-sliding');
            slides.forEach((slide) => { slide.inert = false; });
        };
    });
}
