const horizontalFixedHtml = document.querySelector('.horizontal-fixed');
const horizontalHtml = document.querySelector('.horizontal');
const amount = 5;
let elementWidth = 1 / amount;

for (let i = 0; i < amount; i++) {
    const elementHtml = document.createElement('div');
    elementHtml.className = 'horizontal-element';
    elementHtml.style.left = `${i / (amount - 1) * 100}%`;
    elementHtml.style.width = `${elementWidth * 100}%`;
    horizontalHtml.appendChild(elementHtml);
}

let dragging = false;
let mouseX = 0;
let canvasX = 0;
let posProgress = 0;
horizontalFixedHtml.addEventListener('pointerdown', (event) => {
    mouseX = event.clientX;
    canvasX = parseFloat(horizontalHtml.style.left) || 0;
    dragging = true;
})
document.addEventListener('pointerup', () => {
    dragging = false;
})
document.addEventListener('pointermove', (event) => {
    if (!dragging) return;
    const rect = horizontalFixedHtml.getBoundingClientRect();

    const mouseDeltaX = event.clientX - mouseX;
    const posX = (mouseDeltaX / rect.width);

    horizontalHtml.style.left = `${canvasX + posX * 100}%`;

    if (Math.abs(posX) > elementWidth / 2) {
        const elements = horizontalHtml.children;
        const elementHtml = elements[0];
        elementHtml.style.left = `${1 / (amount - 1) * 100 + 100}%`;
    }
})