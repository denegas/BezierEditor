import Point from './point.js';
import Curve from './curve.js';
import * as selectionManager from './selection.js';
import * as toolbar from './toolbar.js';

const inputValueHtml = document.querySelector('.graph-input-value input');
const inputTimeHtml = document.querySelector('.graph-input-time input');
const inputSamplesHtml = document.querySelector('.graph-input-samples input');
const canvasHtml = document.querySelector('.graph-canvas-curves')

const curves = [];
let selectedPoint;
let sampleCount;

function createPoint(x, y, pointType) {
    const point = new Point(x, y, pointType);
    const pointHtml = point.htmlElement;

    pointHtml.addEventListener('pointerdown', () => selectPoint(point));

    return point;
}
function createFirstCurve() {
    toolbar.setSamples(20);

    const p0 = createPoint(.1, 0.1);
    const p1 = createPoint(.9, .9);
    const c0 = createPoint(.3, .3, 'c');
    const c1 = createPoint(.7, .7, 'c');

    const curve = new Curve(p0, p1, c0, c1, toolbar.sampleCount);
    curves.push(curve);
}
createFirstCurve();

inputTimeHtml.addEventListener('keydown', (event) => {
    if (!selectionManager.selectedPoint) return;
    if (event.key === 'Enter') {
        toolbar.inputPositionPoint(selectionManager.selectedPoint, 'time');
        selectionManager.positionSelectionBox();
    }
})
inputValueHtml.addEventListener('keydown', (event) => {
    if (!selectionManager.selectedPoint) return;
    if (event.key === 'Enter') {
        toolbar.inputPositionPoint(selectionManager.selectedPoint, 'value');
        selectionManager.positionSelectionBox();
    }
})
inputSamplesHtml.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') {
        toolbar.inputSetSamples();
        curves.forEach(curve => {
            curve.draw(toolbar.sampleCount);
        });
    }
})
const observer = new ResizeObserver((entries) => {
    for (const entry of entries) {
        const { width, height } = entry.contentRect;

        curves.forEach(curve => {
            curve.draw(toolbar.sampleCount);
        });;
    }
})
observer.observe(canvasHtml);