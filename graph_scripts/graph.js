import Point from './point.js';
const canvasHtml = document.querySelector('.graph-canvas-curves');
const selectionBoxHtml = document.querySelector('.graph-point-selection-box');
const inputValueHtml = document.querySelector('.graph-input-value input');
const inputTimeHtml = document.querySelector('.graph-input-time input');
const inputSamplesHtml = document.querySelector('.graph-input-samples input');

export const curves = [];
export let selectedPoint;
export let samplesCount;

export function addCurve(curve) {
    curves.push(curve);
}
export function selectPoint(point) {
    selectedPoint = point;
    selectionBoxHtml.display = 'block';
    showInputValues(true);
    showControlPointAndLine(point, true);
    positionSelectionBox(point);
    setInputValues(point);
    enablePointDrag();
}
export function unselectPoint() {
    if (!selectedPoint) return;
    selectionBoxHtml.display = 'none';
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
    selectionBoxHtml.style.width = `${point.x * 100}%`;
    selectionBoxHtml.style.height = `${point.y * 100}%`;
}
function setInputValues(point) {
    inputTimeHtml.value = decimalPlaces(point.x, 3);
    inputValueHtml.value = decimalPlaces(point.y, 3);
}
function setInputValuesUser() {
    const timeStr = inputTimeHtml.value;
    const valueStr = inputTimeHtml.value;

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

    selectedPoint.position(x, y);
    setInputValues(selectedPoint);
}
function setSamples(samples) {
    samplesCount = samples;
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

function decimalPlaces(value, maxDecimal) {
    maxDecimal = Math.pow(10, maxDecimal);

    return Math.round(value * maxDecimal) / maxDecimal;
}
function isNumericString(str) {
    if (typeof str !== 'string') return false;
    return str.trim() !== '' && Number.isFinite(Number(str));
}

inputTimeHtml.addEventListener('keydown', (event) => {
    if (selectedPoint) return;
    if (event.key === 'Enter') {
        setInputValuesUser();
    }
})
inputValueHtml.addEventListener('keydown', (event) => {
    if (selectedPoint) return;
    if (event.key === 'Enter') {
        setInputValuesUser();
    }
})
inputSamplesHtml.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') {
        setSamplesUser();
    }
})