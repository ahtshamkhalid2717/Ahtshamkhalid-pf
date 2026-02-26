/* ==========================================
   AHTSHAM KHALID — Portfolio Scripts
   Canvas particles, custom cursor, reveals,
   terminal animation, tilt effects, counters
   ========================================== */

(() => {
    'use strict';

    /* ————— CANVAS PARTICLE NETWORK ————— */
    const canvas = document.getElementById('bgCanvas');
    const ctx = canvas.getContext('2d');
    let particles = [];
    let mouse = { x: null, y: null };
    const PARTICLE_COUNT = 80;
    const CONNECT_DIST = 140;
    const MOUSE_RADIUS = 180;

    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }

    class Particle {
        constructor() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.vx = (Math.random() - 0.5) * 0.4;
            this.vy = (Math.random() - 0.5) * 0.4;
            this.radius = Math.random() * 1.8 + 0.5;
            this.baseAlpha = Math.random() * 0.4 + 0.1;
        }
        update() {
            this.x += this.vx;
            this.y += this.vy;
            if (this.x < 0 || this.x > canvas.width) this.vx *= -1;
            if (this.y < 0 || this.y > canvas.height) this.vy *= -1;

            // Mouse repulsion
            if (mouse.x !== null) {
                const dx = this.x - mouse.x;
                const dy = this.y - mouse.y;
                const dist = Math.sqrt(dx * dx + dy * dy);
                if (dist < MOUSE_RADIUS) {
                    const force = (MOUSE_RADIUS - dist) / MOUSE_RADIUS * 0.02;
                    this.vx += dx / dist * force;
                    this.vy += dy / dist * force;
                }
            }
            // Dampen velocity
            this.vx *= 0.999;
            this.vy *= 0.999;
        }
        draw() {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(200, 200, 212, ${this.baseAlpha})`;
            ctx.fill();
        }
    }

    function initParticles() {
        particles = [];
        const count = window.innerWidth < 768 ? 40 : PARTICLE_COUNT;
        for (let i = 0; i < count; i++) particles.push(new Particle());
    }

    function drawConnections() {
        for (let i = 0; i < particles.length; i++) {
            for (let j = i + 1; j < particles.length; j++) {
                const dx = particles[i].x - particles[j].x;
                const dy = particles[i].y - particles[j].y;
                const dist = Math.sqrt(dx * dx + dy * dy);
                if (dist < CONNECT_DIST) {
                    const alpha = (1 - dist / CONNECT_DIST) * 0.12;
                    ctx.beginPath();
                    ctx.moveTo(particles[i].x, particles[i].y);
                    ctx.lineTo(particles[j].x, particles[j].y);
                    ctx.strokeStyle = `rgba(0, 229, 160, ${alpha})`;
                    ctx.lineWidth = 0.6;
                    ctx.stroke();
                }
            }
        }
        // Mouse connections
        if (mouse.x !== null) {
            for (const p of particles) {
                const dx = p.x - mouse.x;
                const dy = p.y - mouse.y;
                const dist = Math.sqrt(dx * dx + dy * dy);
                if (dist < MOUSE_RADIUS) {
                    const alpha = (1 - dist / MOUSE_RADIUS) * 0.2;
                    ctx.beginPath();
                    ctx.moveTo(p.x, p.y);
                    ctx.lineTo(mouse.x, mouse.y);
                    ctx.strokeStyle = `rgba(108, 92, 231, ${alpha})`;
                    ctx.lineWidth = 0.5;
                    ctx.stroke();
                }
            }
        }
    }

    function animateCanvas() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        for (const p of particles) { p.update(); p.draw(); }
        drawConnections();
        requestAnimationFrame(animateCanvas);
    }

    resizeCanvas();
    initParticles();
    animateCanvas();
    window.addEventListener('resize', () => { resizeCanvas(); initParticles(); });
    window.addEventListener('mousemove', (e) => { mouse.x = e.clientX; mouse.y = e.clientY; });
    window.addEventListener('mouseout', () => { mouse.x = null; mouse.y = null; });

    /* ————— CUSTOM CURSOR ————— */
    const cursorDot = document.getElementById('cursorDot');
    const cursorRing = document.getElementById('cursorRing');
    let cursorX = 0, cursorY = 0;
    let ringX = 0, ringY = 0;

    if (window.matchMedia('(hover: hover)').matches) {
        document.addEventListener('mousemove', (e) => {
            cursorX = e.clientX;
            cursorY = e.clientY;
            cursorDot.style.left = cursorX + 'px';
            cursorDot.style.top = cursorY + 'px';
        });

        function updateRing() {
            ringX += (cursorX - ringX) * 0.15;
            ringY += (cursorY - ringY) * 0.15;
            cursorRing.style.left = ringX + 'px';
            cursorRing.style.top = ringY + 'px';
            requestAnimationFrame(updateRing);
        }
        updateRing();

        // Expand on interactive elements
        const interactives = document.querySelectorAll('a, button, [data-magnetic], input, textarea');
        interactives.forEach(el => {
            el.addEventListener('mouseenter', () => {
                cursorDot.classList.add('expand');
                cursorRing.classList.add('expand');
            });
            el.addEventListener('mouseleave', () => {
                cursorDot.classList.remove('expand');
                cursorRing.classList.remove('expand');
            });
        });
    }

    /* ————— MAGNETIC EFFECT ————— */
    document.querySelectorAll('[data-magnetic]').forEach(el => {
        el.addEventListener('mousemove', (e) => {
            const rect = el.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;
            el.style.transform = `translate(${x * 0.2}px, ${y * 0.2}px)`;
        });
        el.addEventListener('mouseleave', () => {
            el.style.transform = '';
            el.style.transition = 'transform 0.5s cubic-bezier(0.16, 1, 0.3, 1)';
            setTimeout(() => el.style.transition = '', 500);
        });
    });

    /* ————— TERMINAL TYPING ANIMATION ————— */
    const terminalCommands = [
        { cmd: 'whoami', output: 'Ahtsham Khalid — SOC Analyst & ML Engineer' },
        { cmd: 'cat skills.txt', output: 'SIEM • CrowdStrike • Python • TensorFlow • MITRE ATT&CK' },
        { cmd: 'nmap -sV portfolio.local', output: 'PORT 443/tcp  open  https  — Secure & Intelligent Systems' },
    ];

    let termLineIndex = 0;
    function typeCommand(index) {
        if (index >= terminalCommands.length) return;
        const { cmd, output } = terminalCommands[index];
        const cmdEl = document.getElementById(`termLine${index + 1}`);
        const outEl = document.getElementById(`termOut${index + 1}`);
        if (!cmdEl || !outEl) return;

        let i = 0;
        function typeChar() {
            if (i < cmd.length) {
                cmdEl.textContent += cmd[i];
                i++;
                setTimeout(typeChar, 40 + Math.random() * 60);
            } else {
                setTimeout(() => {
                    outEl.textContent = output;
                    outEl.style.opacity = '1';
                    setTimeout(() => typeCommand(index + 1), 600);
                }, 300);
            }
        }
        setTimeout(typeChar, index === 0 ? 1200 : 200);
    }

    // Start typing when hero is visible
    const heroObs = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                typeCommand(0);
                heroObs.disconnect();
            }
        });
    }, { threshold: 0.3 });
    const heroSection = document.getElementById('home');
    if (heroSection) heroObs.observe(heroSection);

    /* ————— SCROLL REVEAL ————— */
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                revealObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.08, rootMargin: '0px 0px -60px 0px' });

    document.querySelectorAll('.reveal-up').forEach(el => revealObserver.observe(el));

    /* ————— NAV BEHAVIOR ————— */
    const nav = document.getElementById('navbar');
    const navLinks = document.querySelectorAll('.nav__link');
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('nav-menu');
    let lastScroll = 0;

    window.addEventListener('scroll', () => {
        const current = window.scrollY;
        // Hide/show on scroll
        if (current > 200) {
            nav.classList.toggle('hidden', current > lastScroll && current - lastScroll > 5);
        } else {
            nav.classList.remove('hidden');
        }
        nav.classList.toggle('scrolled', current > 80);
        lastScroll = current;

        // Active section highlight
        const sections = document.querySelectorAll('section[id]');
        let currentSection = '';
        sections.forEach(section => {
            const top = section.offsetTop - 120;
            if (current >= top) currentSection = section.getAttribute('id');
        });
        navLinks.forEach(link => {
            link.classList.toggle('active', link.getAttribute('href') === `#${currentSection}`);
        });
    });

    // Hamburger toggle
    if (hamburger && navMenu) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('open');
            navMenu.classList.toggle('open');
        });
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                hamburger.classList.remove('open');
                navMenu.classList.remove('open');
            });
        });
    }

    /* ————— TILT EFFECT ————— */
    document.querySelectorAll('[data-tilt]').forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = (e.clientX - rect.left) / rect.width;
            const y = (e.clientY - rect.top) / rect.height;
            const rotateX = (0.5 - y) * 10;
            const rotateY = (x - 0.5) * 10;
            card.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
        });
        card.addEventListener('mouseleave', () => {
            card.style.transform = '';
            card.style.transition = 'transform 0.5s cubic-bezier(0.16, 1, 0.3, 1)';
            setTimeout(() => card.style.transition = '', 500);
        });
    });

    /* ————— COUNTER ANIMATION ————— */
    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const el = entry.target;
                const target = parseInt(el.getAttribute('data-count'));
                const duration = 1800;
                const start = performance.now();

                function animate(now) {
                    const elapsed = now - start;
                    const progress = Math.min(elapsed / duration, 1);
                    // Ease out expo
                    const eased = 1 - Math.pow(1 - progress, 4);
                    el.textContent = Math.round(target * eased);
                    if (progress < 1) requestAnimationFrame(animate);
                }
                requestAnimationFrame(animate);
                counterObserver.unobserve(el);
            }
        });
    }, { threshold: 0.5 });

    document.querySelectorAll('[data-count]').forEach(el => counterObserver.observe(el));

    /* ————— BACK TO TOP ————— */
    const btt = document.getElementById('backToTop');
    if (btt) {
        window.addEventListener('scroll', () => {
            btt.classList.toggle('visible', window.scrollY > 600);
        });
        btt.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    /* ————— CONTACT FORM ————— */
    const form = document.getElementById('contactForm');
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = form.querySelector('#name').value.trim();
            const email = form.querySelector('#email').value.trim();
            const message = form.querySelector('#message').value.trim();
            if (!name || !email || !message) return;

            const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
            const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
            window.location.href = `mailto:ahtsham.khalid.027@gmail.com?subject=${subject}&body=${body}`;
        });
    }

    /* ————— SMOOTH ANCHOR LINKS ————— */
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', (e) => {
            const target = document.querySelector(anchor.getAttribute('href'));
            if (target) {
                e.preventDefault();
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

    /* ————— GLITCH TEXT RANDOM ACTIVATION ————— */
    const glitchEls = document.querySelectorAll('.glitch-text');
    function triggerGlitch() {
        glitchEls.forEach(el => {
            el.classList.add('glitching');
            setTimeout(() => el.classList.remove('glitching'), 200);
        });
        setTimeout(triggerGlitch, 3000 + Math.random() * 5000);
    }
    setTimeout(triggerGlitch, 2000);

    /* ————— PAGE LOAD ————— */
    window.addEventListener('load', () => {
        document.body.classList.add('loaded');
    });

})();
