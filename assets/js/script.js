// Custom Cursor
const cursor = document.getElementById('cursor');
const follower = document.getElementById('cursor-follower');

document.addEventListener('mousemove', (e) => {
    cursor.style.left = e.clientX + 'px';
    cursor.style.top = e.clientY + 'px';
    setTimeout(() => {
        follower.style.left = e.clientX - 10 + 'px';
        follower.style.top = e.clientY - 10 + 'px';
    }, 50);
});

// Parallax Effect
document.addEventListener('mousemove', (e) => {
    // Disable on touch devices
    if (window.matchMedia("(pointer: coarse)").matches) return;
    
    const layers = document.querySelectorAll('.parallax-layer, .hero-content-parallax');
    const x = (window.innerWidth - e.pageX * 2) / 100;
    const y = (window.innerHeight - e.pageY * 2) / 100;

    layers.forEach(layer => {
        const speed = layer.getAttribute('data-speed') || 2;
        layer.style.transform = `translateX(${x * speed}px) translateY(${y * speed}px)`;
    });
});

// Plane Scroll Logic (Invisible Path)
const plane = document.getElementById('scroll-plane');
const trail = document.createElementNS("http://www.w3.org/2000/svg", "path");

function updateFlightPath() {
    const w = window.innerWidth;
    const h = document.documentElement.scrollHeight;
    let d = `M ${w * 0.85} 100 `;
    const points = 10;
    for (let i = 1; i <= points; i++) {
        const x = i % 2 === 0 ? w * 0.85 : w * 0.15;
        const y = (h / points) * i;
        const prevY = (h / points) * (i - 1);
        d += `Q ${w/2} ${(prevY + y) / 2} ${x} ${y} `;
    }
    trail.setAttribute('d', d);
}

let lastScrollY = window.scrollY;
let lastX = 0;

window.addEventListener('scroll', () => {
    const scrollPercent = window.scrollY / (document.documentElement.scrollHeight - window.innerHeight);
    const pathLength = (trail.getTotalLength) ? trail.getTotalLength() : 0;
    
    if (pathLength > 0) {
        const point = trail.getPointAtLength(pathLength * scrollPercent);
        plane.style.left = `${point.x}px`;
        plane.style.top = `${point.y - window.scrollY}px`;
        
        const deltaX = point.x - lastX;
        const bank = deltaX * 0.5;
        const flip = deltaX < 0 ? 180 : 0;
        
        plane.style.transform = `translate(-50%, -50%) rotateY(${flip}deg) rotateZ(${bank}deg)`;
        lastX = point.x;
    }
    lastScrollY = window.scrollY;
});

// Initialize
window.addEventListener('load', () => {
    const preloader = document.getElementById('preloader');
    preloader.classList.add('preloader-hidden');
    
    updateFlightPath();
    window.dispatchEvent(new Event('scroll'));
});

window.addEventListener('resize', updateFlightPath);

// Download CV
document.getElementById('downloadBtn').addEventListener('click', () => {
    window.print();
});
