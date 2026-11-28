const horizontalFixedHtml = document.querySelector('.horizontal-fixed');
const horizontalHtml = document.querySelector('.horizontal');

const amount = 2;
const width = 1 / (amount - 1);

const elements = [];

let colorPick = false;
function getColor() {
    colorPick = !colorPick;
    if (colorPick) return 'black';
    else return 'white';
}

for (let i = 0; i < amount; i++) {
    const elementHtml = document.createElement('div');
    elementHtml.className = 'horizontal-element';
    elementHtml.style.left = `${i / (amount - 1) * 100}%`;
    elementHtml.style.width = `${width * 100}%`;
    elementHtml.style.background = getColor();
    horizontalHtml.appendChild(elementHtml);

    elements.push(elementHtml);
}

let dragging = false;
let mouseX = 0;
let canvasX = 0;
let prevStep = 0;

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
    const posX = canvasX + (mouseDeltaX / rect.width) * 100;

    horizontalHtml.style.left = `${posX}%`;

    const pos = prevStep + posX / 100;
    const step = Math.abs(Math.trunc(pos / width));
    
    if (step > prevStep) {
        
    }
})