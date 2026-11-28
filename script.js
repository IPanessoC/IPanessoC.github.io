import './css/main.css';
import { initPortfolioAnimations } from './assets/js/animations.js';
import { getLanguage, t } from './assets/js/i18n.js';
import { initProjects } from './assets/js/projects.js';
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
        document.querySelectorAll('.carousel-dots .dot, #carousel-dots .dot').forEach((dot, index) => {
            dot.setAttribute('aria-label', `${t('Ir a diapositiva')} ${index + 1}`);
        });
    });

    initPortfolioAnimations();
    initProjects();
});
