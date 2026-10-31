import './styles.css';
import { isLightMode } from './assets/js/theme.js';

document.addEventListener("DOMContentLoaded", () => {
    // ==========================================
    // CANVAS: CONSTELACIÓN NÍTIDA Y MATRIX LLUVIA
    // ==========================================
    const canvas = document.getElementById('cyber-canvas');
    
    if (canvas) {
        const ctx = canvas.getContext('2d', { alpha: true });
        let width, height, particles = [];
        let mouse = { x: null, y: null, radius: 150 };

        const matrixChars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%^&*<>[]{}";

        // Se expone al window para que el botón de tema pueda llamarlo sin problemas de scope
        window.initCanvas = function() {
            width = canvas.width = window.innerWidth;
            height = canvas.height = window.innerHeight;
            particles = [];
            
            const particleCount = isLightMode ? Math.floor(width / 100) : (width < 768 ? 45 : 90);
            
            for (let i = 0; i < particleCount; i++) {
                particles.push(new Particle(i));
            }
        };

        class Particle {
            constructor(index) {
                this.x = isLightMode ? index * 100 + Math.random() * 50 : Math.random() * width;
                this.y = Math.random() * height;
                this.size = Math.random() * 2 + 1;
                this.vx = (Math.random() - 0.5) * 0.5;
                this.vy = (Math.random() - 0.5) * 0.5;
                
                this.matrixSize = Math.random() * 15 + 25; 
                this.speedY = Math.random() * 0.5 + 0.5;      
                
                this.char = matrixChars[Math.floor(Math.random() * matrixChars.length)];
                this.frameCount = 0; 
                
                const darkColors = ['#A855F7', '#EC4899', '#8B5CF6']; 
                const lightColors = ['#228B22', '#32CD32', '#00FF00', '#7FFF00'];
                
                this.colorDark = darkColors[Math.floor(Math.random() * darkColors.length)];
                this.colorLight = lightColors[Math.floor(Math.random() * lightColors.length)];
            }

            update() {
                if (isLightMode) {
                    this.y += this.speedY;
                    this.frameCount++;
                    
                    if (this.frameCount % 5 === 0) {
                        this.char = matrixChars[Math.floor(Math.random() * matrixChars.length)];
                    }

                    if (this.y > height) {
                        this.y = 0;
                        this.speedY = Math.random() * 2 + 2; 
                    }
                } else {
                    this.x += this.vx;
                    this.y += this.vy;
                    if (this.x < 0 || this.x > width) this.vx *= -1;
                    if (this.y < 0 || this.y > height) this.vy *= -1;
                    
                    if (mouse.x && mouse.y) {
                        let dx = mouse.x - this.x;
                        let dy = mouse.y - this.y;
                        let distance = Math.sqrt(dx * dx + dy * dy);
                        if (distance < mouse.radius) {
                            let force = (mouse.radius - distance) / mouse.radius;
                            this.x -= (dx / distance) * force * 2;
                            this.y -= (dy / distance) * force * 2;
                        }
                    }
                }
            }

            draw() {
                ctx.beginPath();
                if (isLightMode) {
                    ctx.fillStyle = this.colorLight;
                    ctx.font = `bold ${this.matrixSize}px monospace`;
                    ctx.textAlign = 'center';
                    ctx.fillText(this.char, this.x, this.y);
                } else {
                    ctx.fillStyle = this.colorDark;
                    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                    ctx.fill();
                }
                ctx.closePath();
            }
        }

        function connectParticles() {
            if (isLightMode) return; 

            for (let a = 0; a < particles.length; a++) {
                for (let b = a; b < particles.length; b++) {
                    let dx = particles[a].x - particles[b].x;
                    let dy = particles[a].y - particles[b].y;
                    let distance = dx * dx + dy * dy;
                    let maxDist = (width / 11) * (width / 11);
                    
                    if (distance < maxDist) {
                        let opacity = 1 - (distance / maxDist);
                        ctx.strokeStyle = `rgba(168, 85, 247, ${opacity * 0.2})`;
                        ctx.lineWidth = 1;
                        ctx.beginPath();
                        ctx.moveTo(particles[a].x, particles[a].y);
                        ctx.lineTo(particles[b].x, particles[b].y);
                        ctx.stroke();
                    }
                }
            }
        }

        function animate() {
            if (isLightMode) {
                ctx.fillStyle = 'rgba(248, 250, 252, 0.15)'; 
                ctx.fillRect(0, 0, width, height);
            } else {
                ctx.clearRect(0, 0, width, height);
            }

            for (let i = 0; i < particles.length; i++) {
                particles[i].update();
                particles[i].draw();
            }
            
            connectParticles();
            requestAnimationFrame(animate);
        }
        
        window.initCanvas();
        animate();

        // Control del ratón
        let mouseIdleTimer;
        window.addEventListener('mousemove', (e) => {
            mouse.x = e.x;
            mouse.y = e.y;
            clearTimeout(mouseIdleTimer);
            mouseIdleTimer = setTimeout(() => {
                mouse.x = undefined;
                mouse.y = undefined;
            }, 150); 
        });

        window.addEventListener('mouseout', () => {
            clearTimeout(mouseIdleTimer);
            mouse.x = undefined;
            mouse.y = undefined;
        });

        let resizeTimeout;
        window.addEventListener('resize', () => {
            clearTimeout(resizeTimeout);
            resizeTimeout = setTimeout(window.initCanvas, 200);
        });
    }

    // ==========================================
    // 2. GSAP: ANIMACIÓN HERO & CONFIG GLOBAL
    // ==========================================
    const isReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const typeTarget = document.getElementById("typewriter-target");
    
    if (typeTarget) {
        const words = ["tu proyecto", "tu plataforma", "tu presencia", "tu alcance"];
        let wordIndex = 0;
        let charIndex = 0;
        let isDeleting = false;
        let typeSpeed = 100;

        function typeWriterEffect() {
            if (isReducedMotion) {
                typeTarget.textContent = words[0];
                return;
            }

            const currentWord = words[wordIndex];
            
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

            setTimeout(typeWriterEffect, typeSpeed);
        }
        typeWriterEffect();
    }

    // Verificamos si GSAP está cargado y si la clase .tagline existe antes de ejecutar la animación
    if (typeof gsap !== 'undefined' && document.querySelector('.tagline')) {
        if (!isReducedMotion) {
            gsap.timeline()
                .from(".tagline", { y: 20, opacity: 0, duration: 0.8, ease: "power3.out", delay: 0.2 })
                .from("h1", { y: 20, opacity: 0, duration: 0.8, ease: "power3.out" }, "-=0.6")
                .from("h2", { y: 20, opacity: 0, duration: 0.8, ease: "power3.out" }, "-=0.6")
                .from(".hero-description", { y: 20, opacity: 0, duration: 0.8, ease: "power3.out" }, "-=0.6")
                .from(".cta-group", { y: 20, opacity: 0, duration: 0.8, ease: "power3.out" }, "-=0.6");
        }
    }

    // ==========================================
    // 3. LÓGICA DE CARRUSELES MULTIPLES (3D Flip & Slide)
    // ==========================================
    const carousels = document.querySelectorAll('.carousel-module, #services');
    if (carousels.length > 0 && typeof gsap !== 'undefined') {
        function initCarousel(module) {
            const track = module.querySelector('.carousel-track');
            const slides = module.querySelectorAll('.carousel-slide');
            const prevBtn = module.querySelector('.prev-btn');
            const nextBtn = module.querySelector('.next-btn');
            const viewport = module.querySelector('.carousel-viewport');
            const dotsContainer = module.querySelector('.carousel-dots') || module.querySelector('#carousel-dots');
            
            const numSlides = slides.length;
            if (!track || numSlides === 0) return;

            let currentIndex = 0;
            let isAnimating = false;
            let autoPlayInterval = null;
            const delay = 4500;

            if (viewport) {
                viewport.addEventListener('mouseenter', stopAutoPlay);
                viewport.addEventListener('mouseleave', startAutoPlay);
                viewport.addEventListener('focusin', stopAutoPlay);
                viewport.addEventListener('focusout', startAutoPlay);

                viewport.addEventListener('keydown', (e) => {
                    if (e.key === 'ArrowRight') { nextSlide(); resetAutoPlay(); }
                    if (e.key === 'ArrowLeft') { prevSlide(); resetAutoPlay(); }
                });

                let touchStartX = 0;
                viewport.addEventListener('touchstart', (e) => {
                    touchStartX = e.changedTouches[0].screenX;
                    stopAutoPlay();
                }, { passive: true });

                viewport.addEventListener('touchend', (e) => {
                    const touchEndX = e.changedTouches[0].screenX;
                    if (touchStartX - touchEndX > 50) nextSlide();
                    else if (touchEndX - touchStartX > 50) prevSlide();
                    startAutoPlay();
                }, { passive: true });
                
                const isTouchDevice = window.matchMedia("(hover: none) and (pointer: coarse)").matches;
                const tutorial = module.querySelector('#swipe-tutorial');
                
                if (!isTouchDevice && tutorial && !sessionStorage.getItem('tutorialSeen')) {
                    const tutTl = gsap.timeline();
                    tutTl.to(tutorial, { autoAlpha: 1, duration: 0.5, ease: "power2.out", delay: 1 })
                         .to(tutorial.querySelector('.tutorial-content'), { y: 0, duration: 0.5, ease: "power2.out" }, "-=0.5")
                         .to(tutorial, { autoAlpha: 0, duration: 0.5, ease: "power2.in", delay: 3 })
                         .call(() => sessionStorage.setItem('tutorialSeen', 'true'));
                }

                let wheelAccumulatorX = 0;
                let isWheelCooldown = false;

                viewport.addEventListener('wheel', (e) => {
                    if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) return;
                    e.preventDefault();
                    if (isWheelCooldown || isAnimating) return;

                    wheelAccumulatorX += e.deltaX;
                    const swipeThreshold = 60; 

                    if (Math.abs(wheelAccumulatorX) > swipeThreshold) {
                        if (wheelAccumulatorX > 0) nextSlide(); 
                        else prevSlide(); 
                        
                        resetAutoPlay();
                        wheelAccumulatorX = 0;
                        isWheelCooldown = true;
                        setTimeout(() => { isWheelCooldown = false; }, 600); 
                    }
                }, { passive: false });

                let isDragging = false;
                let startDragX = 0;

                viewport.addEventListener('mousedown', (e) => {
                    isDragging = true;
                    startDragX = e.clientX;
                    stopAutoPlay();
                });

                window.addEventListener('mouseup', () => {
                    isDragging = false;
                    startAutoPlay();
                });

                viewport.addEventListener('mousemove', (e) => {
                    if (!isDragging || isAnimating) return;
                    
                    const currentDragX = e.clientX;
                    const diff = startDragX - currentDragX;

                    if (Math.abs(diff) > 60) {
                        isDragging = false;
                        if (diff > 0) nextSlide();
                        else prevSlide();
                        resetAutoPlay();
                    }
                });
            }

            function setupLayout() {
                if (viewport) {
                    gsap.set(viewport, { overflow: "hidden", perspective: 1200 }); 
                }

                const slideHeight = slides[0].offsetHeight || 440;
                gsap.set(track, { height: slideHeight, position: "relative" });

                slides.forEach((slide, i) => {
                    gsap.set(slide, { clearProps: "transform,rotationY,z" });

                    gsap.set(slide, {
                        position: "absolute",
                        top: 0,
                        left: 0,
                        width: "100%",
                        opacity: i === 0 ? 1 : 0,           
                        xPercent: i === 0 ? 0 : 100,        
                        rotationY: i === 0 ? 0 : 45, 
                        z: i === 0 ? 0 : -400, 
                        zIndex: i === 0 ? 2 : 1,         
                        pointerEvents: i === 0 ? "auto" : "none" 
                    });
                    
                    const card = slide.querySelector('.service-card-content');
                    if (card) gsap.set(card, { clearProps: "scale,opacity" });
                });

                track.classList.add('is-ready');
            }

            window.addEventListener('resize', () => {
                clearTimeout(module.resizeCarouselTimeout);
                module.resizeCarouselTimeout = setTimeout(() => {
                    if (slides[currentIndex]) {
                        gsap.to(track, { height: slides[currentIndex].offsetHeight, duration: 0.3 });
                    }
                }, 200);
            });

            function updateDots(index) {
                if (!dotsContainer) return;
                const dots = dotsContainer.querySelectorAll('.dot');
                dots.forEach((dot, i) => {
                    dot.classList.toggle('active', i === index);
                });
            }

            if (dotsContainer) {
                dotsContainer.innerHTML = ''; 
                slides.forEach((_, i) => {
                    const dot = document.createElement('button');
                    dot.type = 'button';
                    dot.classList.add('dot');
                    if (i === 0) dot.classList.add('active');
                    dot.setAttribute('aria-label', `Ir a diapositiva ${i + 1}`);
                    dot.addEventListener('click', () => {
                        if (currentIndex !== i) {
                            goToSlide(i, i > currentIndex ? 1 : -1);
                            resetAutoPlay();
                        }
                    });
                    dotsContainer.appendChild(dot);
                });
            }

            function goToSlide(targetIndex, direction) {
                if (isAnimating || targetIndex === currentIndex) return;
                isAnimating = true;

                const currentSlide = slides[currentIndex];
                const nextSlide = slides[targetIndex];
                updateDots(targetIndex);

                if (isReducedMotion) {
                    gsap.set(currentSlide, { opacity: 0, pointerEvents: "none" });
                    gsap.set(nextSlide, { opacity: 1, pointerEvents: "auto", xPercent: 0, rotationY: 0, z: 0 });
                    currentIndex = targetIndex;
                    isAnimating = false;
                    return;
                }

                gsap.set(currentSlide, { zIndex: 1 });
                gsap.set(nextSlide, { zIndex: 2 });

                const tl = gsap.timeline({
                    onComplete: () => {
                        gsap.set(currentSlide, { pointerEvents: "none" });
                        gsap.set(nextSlide, { pointerEvents: "auto" });
                        currentIndex = targetIndex;
                        isAnimating = false;
                    }
                });

                tl.to(currentSlide, {
                    xPercent: -60 * direction, 
                    rotationY: -55 * direction, 
                    z: -400, 
                    opacity: 0,
                    duration: 0.9,
                    ease: "power3.inOut"
                }, 0); 

                tl.fromTo(nextSlide, 
                    { xPercent: 60 * direction, rotationY: 55 * direction, z: -400, opacity: 0 },
                    { xPercent: 0, rotationY: 0, z: 0, opacity: 1, duration: 0.9, ease: "power3.inOut" },
                    0 
                );
                
                tl.to(track, { height: nextSlide.offsetHeight, duration: 0.9, ease: "power3.inOut" }, 0);
            }

            function nextSlide() { goToSlide((currentIndex + 1) % numSlides, 1); }
            function prevSlide() { goToSlide((currentIndex - 1 + numSlides) % numSlides, -1); }

            function startAutoPlay() {
                if (autoPlayInterval || isReducedMotion) return;
                autoPlayInterval = setInterval(nextSlide, delay);
            }

            function stopAutoPlay() {
                if (autoPlayInterval) {
                    clearInterval(autoPlayInterval);
                    autoPlayInterval = null;
                }
            }

            function resetAutoPlay() {
                stopAutoPlay();
                startAutoPlay();
            }

            if (nextBtn && prevBtn) {
                nextBtn.addEventListener('click', () => { nextSlide(); resetAutoPlay(); });
                prevBtn.addEventListener('click', () => { prevSlide(); resetAutoPlay(); });
            }

            setupLayout();
            startAutoPlay();
        }

        carousels.forEach(carousel => {
            initCarousel(carousel);
        });
    }

    // ==========================================
    // GSAP: MENÚ HAMBURGUESA MULTI-DISPOSITIVO
    // ==========================================
    const menuToggle = document.querySelector('.mobile-menu-toggle');
    if (menuToggle && typeof gsap !== 'undefined') {
        const navLinks = document.querySelector('.nav-links');
        const links = document.querySelectorAll('.nav-links li');
        let isMenuOpen = false;

        let mm = gsap.matchMedia();

        mm.add({
            isMobile: "(max-width: 768px)",
            isDesktop: "(min-width: 769px)"
        }, (context) => {
            let { isMobile } = context.conditions;
            const tl = gsap.timeline({ paused: true });

            if (isMobile) {
                tl.to(navLinks, {
                    autoAlpha: 1,
                    clipPath: "circle(150% at calc(100% - 40px) 40px)",
                    duration: 0.6,
                    ease: "power3.inOut"
                }).from(links, {
                    y: 30,
                    opacity: 0,
                    duration: 0.4,
                    stagger: 0.1,
                    ease: "power2.out"
                }, "-=0.3");
            } else {
                tl.to(navLinks, {
                    autoAlpha: 1,
                    x: 0, 
                    duration: 0.6,
                    ease: "power3.inOut"
                }).from(links, {
                    x: 30, 
                    opacity: 0,
                    duration: 0.4,
                    stagger: 0.1,
                    ease: "power2.out"
                }, "-=0.4");
            }

            const toggleMenu = () => {
                isMenuOpen = !isMenuOpen;
                menuToggle.classList.toggle('is-active');
                menuToggle.setAttribute('aria-expanded', isMenuOpen);
                menuToggle.setAttribute('aria-label', isMenuOpen ? 'Cerrar menú' : 'Abrir menú');
                
                if (isMenuOpen) {
                    tl.play();
                    document.body.style.overflow = 'hidden'; 
                } else {
                    tl.reverse();
                    document.body.style.overflow = '';
                }
            };

            menuToggle.addEventListener('click', toggleMenu);

            const navAnchors = document.querySelectorAll('.nav-links a');

            const handleLinkClick = (e) => {
                if (!isMenuOpen) return;
                e.preventDefault(); 
                
                const targetId = e.currentTarget.getAttribute('href');
                const targetSection = document.querySelector(targetId);

                toggleMenu(); 

                if (targetSection) {
                    setTimeout(() => {
                        targetSection.scrollIntoView({ behavior: 'smooth' });
                    }, isMobile ? 300 : 500); 
                }
            };

            navAnchors.forEach(anchor => {
                anchor.addEventListener('click', handleLinkClick);
            });

            return () => {
                tl.kill();
                isMenuOpen = false;
                menuToggle.classList.remove('is-active');
                menuToggle.setAttribute('aria-expanded', 'false');
                menuToggle.setAttribute('aria-label', 'Abrir menú');
                document.body.style.overflow = '';
                menuToggle.removeEventListener('click', toggleMenu);
                navAnchors.forEach(anchor => {
                    anchor.removeEventListener('click', handleLinkClick);
                });
                gsap.set(navLinks, { clearProps: "all" });
                gsap.set(links, { clearProps: "all" });
            };
        });
    }
});
