const canvas = document.getElementById('hero-canvas');
const ctx = canvas.getContext('2d', { alpha: false }); // Fast rendering without alpha channel overhead

// Frame config based on the directory contents (240 frames)
const frameCount = 240;
const framePrefix = "Images/ezgif-frame-";
const frameSuffix = ".jpg";

const getFramePath = index => {
    return `${framePrefix}${String(index).padStart(3, '0')}${frameSuffix}`;
};

const images = [];
let loadedImages = 0;

// Preload Images
for (let i = 1; i <= frameCount; i++) {
    const img = new Image();
    img.src = getFramePath(i);
    images.push(img);
    img.onload = () => {
        loadedImages++;
        const progress = (loadedImages / frameCount) * 100;
        document.getElementById('progress-bar').style.width = `${progress}%`;

        // Set canvas dimensions based on the first image loaded
        if (loadedImages === 1) {
            canvas.width = img.width || 1920;
            canvas.height = img.height || 1080;
        }

        if (loadedImages === frameCount) {
            const loader = document.getElementById('loading');
            loader.style.opacity = '0';
            loader.style.transform = 'scale(1.05)';

            setTimeout(() => {
                loader.style.display = 'none';
            }, 800);

            render(0);
        }
    };
}

const html = document.documentElement;
const scrollIndicator = document.getElementById('scroll-indicator');

// Physics / Animation State variables
let targetFrameIndex = 0;
let currentFrameIndex = 0;
let springVelocity = 0;

// User specified spring physics metrics
const springConfig = { stiffness: 100, damping: 30, mass: 1 };
let lastTime = performance.now();

// Easing function for text (Out Cubic)
function easeOutCubic(x) {
    return 1 - Math.pow(1 - x, 3);
}

window.addEventListener('scroll', () => {
    const scrollTop = html.scrollTop;
    const maxScrollTop = html.scrollHeight - window.innerHeight;
    const scrollFraction = scrollTop / maxScrollTop || 0;

    const heroTitle = document.getElementById('hero-title');

    // Hide scroll indicator and hero title once user starts scrolling (e.g., past 1%)
    if (scrollFraction > 0.01) {
        scrollIndicator.classList.add('hidden');
        if (heroTitle) heroTitle.classList.add('hidden');
    } else {
        scrollIndicator.classList.remove('hidden');
        if (heroTitle) heroTitle.classList.remove('hidden');
    }

    // Map scroll fraction to total available frames (0-239)
    const frameIndex = scrollFraction * (frameCount - 1);
    targetFrameIndex = frameIndex;

    // Update text sections visibility based on scroll fraction
    updateTextSections(scrollFraction);
});

// Each section: [start, enterEnd, exitStart, end]
const beats = [
    { el: document.querySelector('.beat-a .text-content'), timing: [0.00, 0.05, 0.15, 0.20] },
    { el: document.querySelector('.beat-b .text-content'), timing: [0.25, 0.30, 0.40, 0.45] },
    { el: document.querySelector('.beat-c .text-content'), timing: [0.50, 0.55, 0.65, 0.70] },
    { el: document.querySelector('.beat-d .text-content'), timing: [0.75, 0.80, 0.90, 0.95] }
];

function updateTextSections(fraction) {
    beats.forEach(beat => {
        const [start, enterEnd, exitStart, end] = beat.timing;
        let opacity = 0;
        let translateY = 40; // max translation start
        let scale = 0.95;

        // Apply easing for entering/exiting transitions
        if (fraction >= start && fraction <= enterEnd) {
            let rawProgress = (fraction - start) / (enterEnd - start);
            let progress = easeOutCubic(rawProgress);
            opacity = progress;
            translateY = 40 * (1 - progress);
            scale = 0.95 + (0.05 * progress);
        } else if (fraction > enterEnd && fraction < exitStart) {
            // Holding state
            opacity = 1;
            translateY = 0;
            scale = 1;
        } else if (fraction >= exitStart && fraction <= end) {
            let rawProgress = (fraction - exitStart) / (end - exitStart);
            let progress = Math.pow(rawProgress, 3); // easeInCubic for exiting
            opacity = 1 - progress;
            translateY = -40 * progress;
            scale = 1 - (0.05 * progress);
        } else {
            // Outside limits
            opacity = 0;
            translateY = 40;
            scale = 0.95;
        }

        beat.el.style.opacity = opacity;
        beat.el.style.transform = `translateY(${translateY}px) scale(${scale})`;

        // Performance optimization - interactable only when visible
        beat.el.style.pointerEvents = opacity > 0.5 ? 'auto' : 'none';
    });
}

function render(index) {
    if (images[index] && images[index].complete) {
        // Clear canvas with deep onyx pure void
        ctx.fillStyle = '#050505';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(images[index], 0, 0, canvas.width, canvas.height);
    }
}

// Semi-implicit Euler integration for overdamped spring physics
function tick(time) {
    // Determine delta time in seconds, max 50ms to prevent huge jumps from tab switch
    const dt = Math.min((time - lastTime) / 1000, 0.05);
    lastTime = time;

    // Hooke's Law: F = kx - cv 
    const springForce = springConfig.stiffness * (targetFrameIndex - currentFrameIndex);
    const dampingForce = springConfig.damping * springVelocity;
    const acceleration = (springForce - dampingForce) / springConfig.mass;

    springVelocity += acceleration * dt;
    currentFrameIndex += springVelocity * dt;

    // Render current frame bounded to [0, frameCount-1]
    let roundedFrame = Math.round(currentFrameIndex);
    roundedFrame = Math.max(0, Math.min(frameCount - 1, roundedFrame));
    render(roundedFrame);

    requestAnimationFrame(tick);
}

// Initial update and start loop
updateTextSections(0);
requestAnimationFrame(tick);
