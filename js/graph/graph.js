import Point from '../graph_scripts/point.js';
const canvasHtml = document.querySelector('.graph-canvas-curves');
const mainCanvasHtml = document.querySelector('.graph-canvas');
const selectionBoxHtml = document.querySelector('.graph-point-selection-box');
const inputValueHtml = document.querySelector('.graph-input-value input');
const inputTimeHtml = document.querySelector('.graph-input-time input');
const inputSamplesHtml = document.querySelector('.graph-input-samples input');

const dragCanvasData = {
    mouseXY: { x: 0, y: 0 },
    canvasXY: { x: 0, y: 0 },
}

export const curves = [];
export let selectedPoint;
export let samplesCount;

export function addCurve(curve) {
    curves.push(curve);
}
export function selectPoint(point) {
    selectedPoint = point;
    showInputValues(true);
    showControlPointAndLine(point, true);
    selectionBoxHtml.style.display = 'block';
    positionSelectionBox(point);
    setInputValues(point);
    enablePointDrag();
}
export function unselectPoint(point) {
    if (!selectedPoint) return;
    if (selectedPoint !== point) return;
    selectionBoxHtml.style.display = 'none';
    showInputValues(false);
    showControlPointAndLine(selectedPoint, false);
    disablePointDrag();
    selectedPoint = null;
}
function enablePointDrag() {
    document.addEventListener('pointermove', dragPoint);
    document.addEventListener('pointerup', disablePointDrag);
    document.addEventListener('pointercancel', disablePointDrag);
}
function disablePointDrag() {
    document.removeEventListener('pointermove', dragPoint);
    document.removeEventListener('pointerup', disablePointDrag);
    document.removeEventListener('pointercancel', disablePointDrag);
}
function dragPoint(event) {
    const rect = canvasHtml.getBoundingClientRect();

    let mouseX = (event.clientX - rect.x) / canvasHtml.clientWidth;
    let mouseY = (event.clientY - rect.y) / canvasHtml.clientHeight;

    const x = mouseX;
    const y = 1 - mouseY;

    positionSelectedPoint(x, y);
}
function positionSelectedPoint(x, y) {
    selectedPoint.position(x, y);
    positionSelectionBox(selectedPoint);
    setInputValues(selectedPoint);
}
function redrawCurves() {
    curves.forEach(curve => {
        curve.draw(samplesCount);
    });
}
function positionSelectionBox(point) {
    const canvasRect = canvasHtml.getBoundingClientRect();
    const mainCanvasRect = mainCanvasHtml.getBoundingClientRect();

    const xDiff = (canvasRect.left - mainCanvasRect.left) / canvasRect.width;
    const yDiff = (canvasRect.top - mainCanvasRect.top) / canvasRect.height;

    selectionBoxHtml.style.width = `${(point.x + xDiff) * 100}%`;
    selectionBoxHtml.style.height = `${(point.y - yDiff) * 100}%`;
}
function showInputValues(show) {
    inputTimeHtml.readOnly = !show;
    inputValueHtml.readOnly = !show;
    if (!show) {
        inputTimeHtml.value = '';
        inputValueHtml.value = '';
    }
}
function showControlPointAndLine(point, show) {
    const curveAs0 = point.curveAs0;
    const curveAs1 = point.curveAs1;

    if (curveAs0) {
        curveAs0.c0.showControlPointAndLine(show);
        curveAs0.c1.showControlPointAndLine(show);
    }
    if (curveAs1) {
        curveAs1.c0.showControlPointAndLine(show);
        curveAs1.c1.showControlPointAndLine(show);
    }
}
function setInputValues(point) {
    inputTimeHtml.value = decimalPlaces(point.x, 3);
    inputValueHtml.value = decimalPlaces(point.y, 3);
}
function setInputValuesUser() {
    const timeStr = inputTimeHtml.value;
    const valueStr = inputValueHtml.value;

    if (!isNumericString(timeStr)) {
        alert("Incorrect 'time' input");
        return
    }
    else if (!isNumericString(valueStr)) {
        alert("Incorrect 'value' input");
        return
    }

    const x = Number(timeStr);
    const y = Number(valueStr);

    positionSelectedPoint(x, y);
    setInputValues(selectedPoint);
}
export function setSamples(samples) {
    samplesCount = samples;
    inputSamplesHtml.value = samples;
    redrawCurves();
}
function setSamplesUser() {
    const samplesStr = inputSamplesHtml.value;
    if (!isNumericString(samplesStr)) {
        alert("Incorrect 'samples' input");
        return
    }
    const samples = Number(samplesStr);
    if (samples <= 0) {
        alert("'samples' must be greater than 0");
        return;
    }
    setSamples(samples);
}
function stopCanvasDrag() {
    document.removeEventListener('mousemove', dragCanvas);
    document.removeEventListener('mouseup', stopCanvasDrag);
}
function dragCanvas(event) {
    const rect = mainCanvasHtml.getBoundingClientRect();

    let mouseDeltaX = event.clientX - dragCanvasData.mouseXY.x;
    let mouseDeltaY = event.clientY - dragCanvasData.mouseXY.y;

    let posX = dragCanvasData.canvasXY.x + (mouseDeltaX / rect.width) * 100;
    let posY = dragCanvasData.canvasXY.y + (mouseDeltaY / rect.height) * 100;

    canvasHtml.style.left = `${posX}%`;
    // canvasHtml.style.top = `${posY}%`;
}

function decimalPlaces(value, maxDecimal) {
    maxDecimal = Math.pow(10, maxDecimal);
    return Math.round(value * maxDecimal) / maxDecimal;
}
function isNumericString(str) {
    if (typeof str !== 'string') return false;
    return str.trim() !== '' && Number.isFinite(Number(str));
}

inputTimeHtml.addEventListener('keydown', (event) => {
    if (!selectedPoint) return;
    if (event.key === 'Enter') {
        setInputValuesUser();
    }
})
inputValueHtml.addEventListener('keydown', (event) => {
    if (!selectedPoint) return;
    if (event.key === 'Enter') {
        setInputValuesUser();
    }
})
inputSamplesHtml.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') {
        setSamplesUser();
    }
})
mainCanvasHtml.addEventListener('mousedown', (event) => {
    dragCanvasData.mouseXY.x = event.clientX;
    dragCanvasData.mouseXY.y = event.clientY;
    dragCanvasData.canvasXY.x = parseFloat(canvasHtml.style.left) || 0;
    dragCanvasData.canvasXY.y = parseFloat(canvasHtml.style.top) || 0;

    if (event.button === 1) {
        document.addEventListener('mousemove', dragCanvas);
        document.addEventListener('mouseup', stopCanvasDrag)
    }
})

const observer = new ResizeObserver((entries) => {
    for (const entry of entries) {
        const { width, height } = entry.contentRect;

        redrawCurves();
    }
})
observer.observe(canvasHtml);