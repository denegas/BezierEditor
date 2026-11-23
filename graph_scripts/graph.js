const selectionBoxHtml = document.querySelector('.graph-point-selection-box');
const inputValueHtml = document.querySelector('.graph-input-value input');
const inputTimeHtml = document.querySelector('.graph-input-time input');
const inputSamplesHtml = document.querySelector('.graph-input-samples input');

const curves = [];
let selectedPoint;
let samplesCount;

function selectPoint(point) {
    selectedPoint = point;
    selectionBoxHtml.display = 'block';
    positionSelectionBox(point);
    setInputValues(point);
    showControlPointAndLine(point, true);
}
function unselectPoint() {
    selectedPoint = null;
    selectionBoxHtml.display = 'none';
    hideInputValues();
    showControlPointAndLine(point, false);
}
function dragPoint(point, newX, newY) {
    positionSelectionBox(point);
    setInputValues(point);
    point.position(newX, newY);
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
    inputValueHtml.value = decimalPlaces(point.x, 3);
    inputValueHtml.value = decimalPlaces(point.y, 3);
}
function setInputValuesUser() {
    const timeStr = inputTimeHtml.value;
    const valueStr = inputTimeHtml.value;

    if (!isNumericString(timeStr)) {
        alert("Incorrect 'time' input");
        return
    }
    if (!isNumericString(valueStr)) {
        alert("Incorrect 'value' input");
        return
    }

    const time = Number(timeStr);
    const value = Number(valueStr);

    selectedPoint.position(time, value);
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
function hideInputValues() {
    inputValueHtml.value = '';
    inputValueHtml.value = '';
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