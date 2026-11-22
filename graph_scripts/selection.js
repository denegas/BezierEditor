const canvasHtml = document.querySelector('.graph-canvas-curves');
const selectionBoxHtml = document.querySelector('.graph-point-selection-box');
const inputValueHtml = document.querySelector('.graph-input-value input');
const inputTimeHtml = document.querySelector('.graph-input-time input');

export let selectedPoint = null;

function decimalPlaces(value, maxDecimal) {
    maxDecimal = Math.pow(10, maxDecimal);

    return Math.round(value * maxDecimal) / maxDecimal;
}
function onDocumentPointerDown(event) {
    if (selectedPoint && selectedPoint.htmlElement.contains(event.target)) return;
    if (event.target.closest('.graph-button')) return;

    unselectPoint();
}
export function selectPoint(point) {
    if (selectedPoint) unselectPoint();
    selectedPoint = point;

    const htmlElement = point.htmlElement;
    htmlElement.classList.add('graph-point-selected');

    document.addEventListener('pointermove', dragPoint);
    document.addEventListener('pointerup', stopDragPoint);
    document.addEventListener('pointercancel', stopDragPoint);
    setTimeout(() => {
        document.addEventListener('pointerdown', onDocumentPointerDown);
    }, 0);

    showControlPointAndLine(true);
    
    selectionBoxHtml.style.display = 'block';
    positionSelectionBox();
    
    showInputValues(true);
}
function unselectPoint() {
    if (!selectedPoint) return;

    const htmlElement = selectedPoint.htmlElement;
    htmlElement.classList.remove('graph-point-selected');

    document.removeEventListener('pointerdown', onDocumentPointerDown);

    showControlPointAndLine(false);

    selectionBoxHtml.style.display = 'none';

    showInputValues(false);

    selectedPoint = null;
}
function dragPoint(event) {
    const rect = canvasHtml.getBoundingClientRect();

    let mouseX = (event.clientX - rect.x) / canvasHtml.clientWidth;
    let mouseY = (event.clientY - rect.y) / canvasHtml.clientHeight;

    const x = mouseX;
    const y = 1 - mouseY;

    selectedPoint.position(x, y);
    positionSelectionBox();
    setInputValues();
}
function stopDragPoint() {
    document.removeEventListener('pointermove', dragPoint);
    document.removeEventListener('pointerup', stopDragPoint);
    document.removeEventListener('pointercancel', stopDragPoint);
}
function showControlPointAndLine(show) {
    let curveAs0 = selectedPoint.curveAs0;
    let curveAs1 = selectedPoint.curveAs1;

    let displayStyle = show ? 'block' : 'none';

    if (curveAs0) {
        curveAs0.c0.htmlElement.style.display = displayStyle;
        curveAs0.c1.htmlElement.style.display = displayStyle;
        curveAs0.c0.controlLineHtml.style.display = displayStyle;
        curveAs0.c1.controlLineHtml.style.display = displayStyle;
    }
    if (curveAs1) {
        curveAs1.c0.htmlElement.style.display = displayStyle;
        curveAs1.c1.htmlElement.style.display = displayStyle;
        curveAs1.c0.controlLineHtml.style.display = displayStyle;
        curveAs1.c1.controlLineHtml.style.display = displayStyle;
    }
}
export function positionSelectionBox() {
    selectionBoxHtml.style.width = `${selectedPoint.x * 100}%`;
    selectionBoxHtml.style.height = `${selectedPoint.y * 100}%`;
}
function showInputValues(show) {
    const x = show ? decimalPlaces(selectedPoint.x, 3) : '';
    const y = show ? decimalPlaces(selectedPoint.y, 3) : '';

    inputTimeHtml.value = x;
    inputValueHtml.value = y;
    
    inputTimeHtml.readOnly = !show;
    inputValueHtml.readOnly = !show;
}
function setInputValues() {
    inputTimeHtml.value = decimalPlaces(selectedPoint.x, 3);
    inputValueHtml.value = decimalPlaces(selectedPoint.y, 3);
}