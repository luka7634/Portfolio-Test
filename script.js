const canvas = document.getElementById('bg-canvas');
const ctx = canvas.getContext('2d');
let width, height;
let phase = 0;

function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
}
window.addEventListener('resize', resize);
resize();

function drawGrid() {
    ctx.strokeStyle = 'rgba(45, 55, 72, 0.2)';
    ctx.lineWidth = 1;
    const gridSize = 60;
    for (let x = 0; x < width; x += gridSize) {
        ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, height); ctx.stroke();
    }
    for (let y = 0; y < height; y += gridSize) {
        ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(width, y); ctx.stroke();
    }
}

function drawWave(time, yOff, amp, color, lineWidth) {
    ctx.beginPath();
    ctx.strokeStyle = color;
    ctx.lineWidth = lineWidth;
    for (let x = 0; x < width; x += 2) {
        const y = yOff + Math.sin(x * 0.005 + time) * amp * Math.sin(x * 0.002 + time * 0.5) + Math.sin(x * 0.02 + time * 3) * 5;
        x === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
    }
    ctx.stroke();
}

function animate(time) {
    ctx.clearRect(0, 0, width, height);
    drawGrid();
    phase += 0.015;
    drawWave(phase, height * 0.5, 80, 'rgba(0, 255, 157, 0.1)', 2);
    drawWave(phase + 1.5, height * 0.65, 40, 'rgba(0, 180, 216, 0.08)', 1);
    drawWave(phase + 3, height * 0.3, 50, 'rgba(255, 107, 107, 0.05)', 1.5);
    requestAnimationFrame(animate);
}
animate(0);

const observerOptions = { threshold: 0.1, rootMargin: '0px 0px -50px 0px' };
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
            const bars = entry.target.querySelectorAll('.progress-fill');
            bars.forEach(bar => {
                bar.style.width = bar.dataset.width;
            });
        }
    });
}, observerOptions);

document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({ behavior: 'smooth' });
    });
});

const heroDesc = document.querySelector('.hero-desc');
const originalText = heroDesc.textContent;
heroDesc.textContent = '';
let charIndex = 0;

function typeWriter() {
    if (charIndex < originalText.length) {
        heroDesc.textContent += originalText.charAt(charIndex);
        charIndex++;
        setTimeout(typeWriter, Math.random() * 30 + 10);
    } else {
        heroDesc.appendChild(document.querySelector('.terminal-cursor') || createCursor());
    }
}

function createCursor() {
    const span = document.createElement('span');
    span.className = 'terminal-cursor';
    return span;
}

window.addEventListener('load', () => {
    setTimeout(typeWriter, 500);
});