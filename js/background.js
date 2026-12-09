import { isLightMode } from './theme.js';

const matrixChars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%^&*<>[]{}';
const darkColors = ['#A855F7', '#EC4899', '#8B5CF6'];
const lightColors = ['#228B22', '#32CD32', '#00FF00', '#7FFF00'];
const pick = (values) => values[Math.floor(Math.random() * values.length)];

export function initBackground() {
    const canvas = document.getElementById('cyber-canvas');
    const ctx = canvas?.getContext('2d', { alpha: true });
    if (!ctx) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const mouse = { x: null, y: null, radius: 150 };
    let width, height, frame;
    let particles = [];

    class Particle {
        constructor(index) {
            this.x = isLightMode ? index * 100 + Math.random() * 50 : Math.random() * width;
            this.y = Math.random() * height;
            this.size = Math.random() * 2 + 1;
            this.vx = (Math.random() - 0.5) * 0.5;
            this.vy = (Math.random() - 0.5) * 0.5;
            this.matrixSize = Math.random() * 15 + 25;
            this.speedY = Math.random() * 0.5 + 0.5;
            this.char = pick(matrixChars);
            this.frameCount = 0;
            this.color = pick(isLightMode ? lightColors : darkColors);
        }

        update() {
            if (isLightMode) {
                this.y += this.speedY;
                this.frameCount++;

                if (this.frameCount % 5 === 0) this.char = pick(matrixChars);
                if (this.y > height) {
                    this.y = 0;
                    this.speedY = Math.random() * 2 + 2;
                }
                return;
            }

            this.x += this.vx;
            this.y += this.vy;
            if (this.x < 0 || this.x > width) this.vx *= -1;
            if (this.y < 0 || this.y > height) this.vy *= -1;

            if (mouse.x === null || mouse.y === null) return;
            const dx = mouse.x - this.x;
            const dy = mouse.y - this.y;
            const distance = Math.hypot(dx, dy);
            if (distance > 0 && distance < mouse.radius) {
                const force = (mouse.radius - distance) / mouse.radius;
                this.x -= (dx / distance) * force * 2;
                this.y -= (dy / distance) * force * 2;
            }
        }

        draw() {
            ctx.fillStyle = this.color;
            if (isLightMode) {
                ctx.font = `bold ${this.matrixSize}px monospace`;
                ctx.textAlign = 'center';
                ctx.fillText(this.char, this.x, this.y);
            } else {
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                ctx.fill();
            }
        }
    }

    function connectParticles() {
        const maxDistanceSquared = (width / 11) ** 2;
        ctx.lineWidth = 1;

        for (let a = 0; a < particles.length; a++) {
            for (let b = a + 1; b < particles.length; b++) {
                const dx = particles[a].x - particles[b].x;
                const dy = particles[a].y - particles[b].y;
                const distanceSquared = dx * dx + dy * dy;

                if (distanceSquared < maxDistanceSquared) {
                    const opacity = 1 - distanceSquared / maxDistanceSquared;
                    ctx.strokeStyle = `rgba(168, 85, 247, ${opacity * 0.2})`;
                    ctx.beginPath();
                    ctx.moveTo(particles[a].x, particles[a].y);
                    ctx.lineTo(particles[b].x, particles[b].y);
                    ctx.stroke();
                }
            }
        }
    }

    function drawFrame(animated) {
        if (isLightMode && animated) {
            ctx.fillStyle = 'rgba(248, 250, 252, 0.15)';
            ctx.fillRect(0, 0, width, height);
        } else {
            ctx.clearRect(0, 0, width, height);
        }

        for (const particle of particles) {
            if (animated) particle.update();
            particle.draw();
        }
        if (!isLightMode) connectParticles();
    }

    function animate() {
        drawFrame(true);
        frame = window.requestAnimationFrame(animate);
    }

    function reset() {
        window.cancelAnimationFrame(frame);
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
        const count = isLightMode ? Math.max(1, Math.floor(width / 100)) : (width < 768 ? 45 : 90);
        particles = Array.from({ length: count }, (_, index) => new Particle(index));

        if (reducedMotion.matches) drawFrame(false);
        else animate();
    }

    let mouseIdleTimer;
    function clearMouse() {
        clearTimeout(mouseIdleTimer);
        mouse.x = mouse.y = null;
    }

    window.addEventListener('mousemove', (event) => {
        mouse.x = event.clientX;
        mouse.y = event.clientY;
        clearTimeout(mouseIdleTimer);
        mouseIdleTimer = setTimeout(clearMouse, 150);
    });
    window.addEventListener('mouseout', clearMouse);

    let resizeTimer;
    window.addEventListener('resize', () => {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(reset, 200);
    });
    window.addEventListener('themechange', reset);
    reducedMotion.addEventListener('change', reset);
    reset();
}
