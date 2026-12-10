const DEFAULT_SAMPLES_POINT = 20;
const DEFAULT_FIRST_CONTROL_POINT_TIME = 0.2;
const DEFAULT_SECOND_CONTROL_POINT_TIME = 0.8;
const DEFAULT_FIRST_POINT_TIME = 0;
const DEFAULT_FIRST_POINT_VALUE = 0;
const DEFAULT_SECOND_POINT_TIME = 1;
const DEFAULT_SECOND_POINT_VALUE = 1;

const canvasHtml = document.querySelector('.graph-canvas-curves');
const mainCanvasHtml = document.querySelector('.graph-canvas');
const selectionBoxHtml = document.querySelector('.graph-point-selection-box');
const inputValueHtml = document.querySelector('.graph-input-value input');
const inputTimeHtml = document.querySelector('.graph-input-time input');
const inputSamplesHtml = document.querySelector('.graph-input-samples input');
const graphCurves = [];


const dragCanvasData = {
    mouseXY: { x: 0, y: 0 },
    canvasXY: { x: 0, y: 0 },
}

let sampleCount;
let selectedPoint;

function isNumericString(str) {
    if (typeof str !== 'string') {
        return false;
    }
    return str.trim() !== '' && Number.isFinite(Number(str));
}
function decimalPlaces(value, maxDecimal) {
    maxDecimal = Math.pow(10, maxDecimal);

    return Math.round(value * maxDecimal) / maxDecimal;
}
function clamp(value, min, max) {
    return Math.min(Math.max(value, min), max);
}
function lerp(x, y, t) {
    return x + (y - x) * t;
}
function lerp2d(xy1, xy2, t) {
    return {
        x: lerp(xy1.x, xy2.x, t),
        y: lerp(xy1.y, xy2.y, t),
    }
}
function pointToXY(point) {
    return { x: point.time, y: point.value }
}
function dragPoint(event) {
    const rect = canvasHtml.getBoundingClientRect();

    let mouseX = (event.clientX - rect.x) / canvasHtml.clientWidth;
    let mouseY = (event.clientY - rect.y) / canvasHtml.clientHeight;

    //mouseX = clamp(mouseX, 0, 1); // remove both clamps once the editor can be moved and/or zoomed around
    //mouseY = clamp(mouseY, 0, 1);

    const value = 1 - mouseY;
    const time = mouseX;

    changePointTimeAndValue(selectedPoint, time, value);
}
function stopPointDrag() {
    document.removeEventListener('pointermove', dragPoint);
    document.removeEventListener('pointerup', stopPointDrag);
    document.removeEventListener('pointercancel', stopPointDrag);
}
function positionSelectionBox(point) {
    selectionBoxHtml.style.width = `${point.time * 100}%`;
    selectionBoxHtml.style.height = `${point.value * 100}%`;
}
function showControlPointAndLine(point, show) {
    let curveWhereSelfIs0 = selectedPoint.curveWhereSelfIs0;
    let curveWhereSelfIs1 = selectedPoint.curveWhereSelfIs1;

    let displayStyle = show ? 'block' : 'none';

    if (curveWhereSelfIs0) {
        curveWhereSelfIs0.c0.htmlElement.style.display = displayStyle;
        curveWhereSelfIs0.c1.htmlElement.style.display = displayStyle;
        curveWhereSelfIs0.c0.controlLineHtml.style.display = displayStyle;
        curveWhereSelfIs0.c1.controlLineHtml.style.display = displayStyle;
    }
    if (curveWhereSelfIs1) {
        curveWhereSelfIs1.c0.htmlElement.style.display = displayStyle;
        curveWhereSelfIs1.c1.htmlElement.style.display = displayStyle;
        curveWhereSelfIs1.c0.controlLineHtml.style.display = displayStyle;
        curveWhereSelfIs1.c1.controlLineHtml.style.display = displayStyle;
    }
}
function onDocumentPointerDown(event) {
    if (selectedPoint && selectedPoint.htmlElement.contains(event.target)) return;
    if (event.target.closest('.graph-button')) return;

    unselectPoint();
}
function unselectPoint() {
    if (!selectedPoint) return;

    const htmlElement = selectedPoint.htmlElement;
    htmlElement.classList.remove('graph-point-selected');
    selectionBoxHtml.style.display = 'none';

    document.removeEventListener('pointerdown', onDocumentPointerDown);

    showControlPointAndLine(selectedPoint, false);

    inputTimeHtml.value = '';
    inputValueHtml.value = '';

    inputTimeHtml.readOnly = true;
    inputValueHtml.readOnly = true;

    selectedPoint = null;
}
function selectPoint(point) {
    if (selectedPoint) unselectPoint();
    selectedPoint = point;

    document.addEventListener('pointermove', dragPoint);
    document.addEventListener('pointerup', stopPointDrag);
    document.addEventListener('pointercancel', stopPointDrag);

    const htmlElement = point.htmlElement;
    htmlElement.classList.add('graph-point-selected');

    selectionBoxHtml.style.display = 'block';

    positionSelectionBox(point);
    showControlPointAndLine(point, true);
    pointToInputValue(point);

    inputTimeHtml.readOnly = false;
    inputValueHtml.readOnly = false;

    setTimeout(() => {
        document.addEventListener('pointerdown', onDocumentPointerDown);
    }, 0);
}
function redrawCurve(curve) {
    curve.c0.controlLineHtml.remove();
    curve.c1.controlLineHtml.remove();

    const newCurve = createCurve(curve.p0, curve.p1, curve.c0, curve.c1);
    removeCurve(curve);
    return newCurve;
}
function pointToInputValue(point) {
    let time = Number(point.time);
    let value = Number(point.value);

    time = decimalPlaces(time, 3);
    value = decimalPlaces(value, 3);

    inputTimeHtml.value = time;
    inputValueHtml.value = value;
}
function changePointTimeAndValue(point, time, value) {
    const pointHtml = point.htmlElement

    point.time = time;
    point.value = value;

    pointHtml.style.left = `${time * 100}%`;
    pointHtml.style.top = `${(1 - value) * 100}%`;

    if (point == selectedPoint) {
        positionSelectionBox(point);
        pointToInputValue(point);
    }

    if (point.curveWhereSelfIs0) {
        redrawCurve(point.curveWhereSelfIs0)
    }
    if (point.curveWhereSelfIs1) {
        redrawCurve(point.curveWhereSelfIs1)
    }
}
function changePointTimeAndValueFromInput(inputType) {
    let time;
    let value;

    if (inputType == 'time') {
        let timeStr = inputTimeHtml.value;

        if (!isNumericString(timeStr)) {
            alert("Incorrect 'time' input");
            return;
        }

        value = selectedPoint.value;
        time = Number(timeStr);
    }
    if (inputType == 'value') {
        let valueStr = inputValueHtml.value;

        if (!isNumericString(valueStr)) {
            alert("Incorrect 'value' input");
            return;
        }

        time = selectedPoint.time;
        value = Number(valueStr);
    }

    changePointTimeAndValue(selectedPoint, time, value);
}
function createPoint(time, value, pointType) {
    const pointHtml = document.createElement('div');
    pointHtml.style.left = `${time * 100}%`;
    pointHtml.style.top = `${(1 - value) * 100}%`;
    pointHtml.className = 'graph-point';

    if (pointType == 'control') {
        pointHtml.classList.add('graph-control-point');
    }

    canvasHtml.appendChild(pointHtml);

    let point = {
        time: time,
        value: value,
        htmlElement: pointHtml,
        curveWhereSelfIs0: null,
        curveWhereSelfIs1: null,
        controlLineHtml: null,
    }

    pointHtml.addEventListener('pointerdown', () => {
        selectPoint(point);
    })
    return point;
}
function drawLine(xy1, xy2, lineType) {
    let x1 = xy1.x;
    let x2 = xy2.x;
    let y1 = 1 - xy1.y;
    let y2 = 1 - xy2.y;

    let midX = (x2 + x1) / 2;
    let midY = (y2 + y1) / 2;

    let dx = x2 - x1;
    let dy = y2 - y1;

    let ratio = canvasHtml.clientWidth / canvasHtml.clientHeight;

    let width = Math.hypot(dx, dy / ratio);
    let rotation = Math.atan2(dy, dx * ratio);

    const lineHtml = document.createElement('div');
    lineHtml.className = 'graph-line';

    lineHtml.style.left = `${midX * 100}%`;
    lineHtml.style.top = `${midY * 100}%`;
    lineHtml.style.width = `calc(${width * 100}% + 2px)`; // a few pixels are added to the width
    lineHtml.style.transform = `translate(-50%, -50%) rotate(${rotation}rad)`;

    if (lineType == 'control') {
        lineHtml.classList.add('graph-control-line');
    }

    canvasHtml.appendChild(lineHtml);

    return lineHtml;
}
function removeCurve(curve) {
    curve.linesHtml.forEach(lineHtml => {
        lineHtml.remove();
    });

    Object.keys(curve).forEach(key => delete curve[key]);

    graphCurves.splice(graphCurves.indexOf(curve), 1);
}
function createCurve(p0, p1, c0, c1) {
    const linesHtml = [];

    let prevXY = pointToXY(p0);
    for (let i = 1; i < sampleCount + 1; i++) {
        let t = i / sampleCount;
        let xy1 = lerp2d(pointToXY(p0), pointToXY(c0), t);
        let xy2 = lerp2d(pointToXY(c0), pointToXY(c1), t);
        let xy3 = lerp2d(pointToXY(c1), pointToXY(p1), t);
        let xy4 = lerp2d(xy1, xy2, t);
        let xy5 = lerp2d(xy2, xy3, t);
        let nextXY = lerp2d(xy4, xy5, t);

        const lineHtml = drawLine(prevXY, nextXY, 'segment');
        linesHtml.push(lineHtml);
        prevXY = nextXY;
    }

    const curve = {
        p0: p0,
        p1: p1,
        c0: c0,
        c1: c1,
        linesHtml: linesHtml,
    }

    let c0Line = drawLine(pointToXY(p0), pointToXY(c0), 'control');
    let c1Line = drawLine(pointToXY(p1), pointToXY(c1), 'control');

    p0.curveWhereSelfIs0 = curve;
    p1.curveWhereSelfIs1 = curve;
    c0.curveWhereSelfIs0 = curve;
    c1.curveWhereSelfIs1 = curve;
    c0.controlLineHtml = c0Line;
    c1.controlLineHtml = c1Line;

    if (selectedPoint == p0 || selectedPoint == p1 || selectedPoint == c0 || selectedPoint == c1) {
        c0.controlLineHtml.style.display = 'block';
        c1.controlLineHtml.style.display = 'block';
    }

    graphCurves.push(curve);

    return curve;
}
function setSamples(samples) {
    sampleCount = samples;

    inputSamplesHtml.value = samples;

    redrawGraph();
}
function redrawGraph() {
    graphCurves.forEach(curve => {
        redrawCurve(curve);
    });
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
    canvasHtml.style.top = `${posY}%`;
}
function createFirstCurve() {
    let p0 = createPoint(DEFAULT_FIRST_POINT_TIME, DEFAULT_FIRST_POINT_VALUE, 'point');
    let p1 = createPoint(DEFAULT_SECOND_POINT_TIME, DEFAULT_SECOND_POINT_VALUE, 'point');

    let c0pos = lerp2d(pointToXY(p0), pointToXY(p1), DEFAULT_FIRST_CONTROL_POINT_TIME);
    let c1pos = lerp2d(pointToXY(p0), pointToXY(p1), DEFAULT_SECOND_CONTROL_POINT_TIME);

    let c0 = createPoint(c0pos.x, c0pos.y, 'control');
    let c1 = createPoint(c1pos.x, c1pos.y, 'control');

    return createCurve(p0, p1, c0, c1);
}

setSamples(DEFAULT_SAMPLES_POINT);
createFirstCurve();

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
inputTimeHtml.addEventListener('keydown', (event) => {
    if (!selectedPoint) {
        return;
    }
    if (event.key === 'Enter') {
        changePointTimeAndValueFromInput('time');
    }
})
inputValueHtml.addEventListener('keydown', (event) => {
    if (!selectedPoint) {
        return;
    }
    if (event.key === 'Enter') {
        changePointTimeAndValueFromInput('value');
    }
})
inputSamplesHtml.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') {
        setSamples(Number(inputSamplesHtml.value));
    }
})

const observer = new ResizeObserver((entries) => {
    for (const entry of entries) {
        const { width, height } = entry.contentRect;

        redrawGraph();
    }
})

observer.observe(canvasHtml);