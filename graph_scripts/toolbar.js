import * as selectionManager from './selection.js'

const inputValueHtml = document.querySelector('.graph-input-value input');
const inputTimeHtml = document.querySelector('.graph-input-time input');
const inputSamplesHtml = document.querySelector('.graph-input-samples input');

function isNumericString(str) {
    if (typeof str !== 'string') return false;
    return str.trim() !== '' && Number.isFinite(Number(str));
}
function inputPositionPoint(inputType) {
    let x;
    let y;

    if (inputType == 'time') {
        let xStr = inputTimeHtml.value;

        if (!isNumericString(xStr)) {
            alert("Incorrect 'time' input");
            return;
        }

        y = selectionManager.selectedPoint.y;
        x = Number(xStr);
    }
    else if (inputType == 'value') {
        let yStr = inputValueHtml.value;

        if (!isNumericString(yStr)) {
            alert("Incorrect 'value' input");
            return;
        }

        x = selectionManager.selectedPoint.x;
        y = Number(yStr);
    }
    
    selectionManager.selectedPoint.position(x, y);
    selectionManager.positionSelectionBox();
}
function inputSetSamples() {
    
}

inputTimeHtml.addEventListener('keydown', (event) => {
    if (!selectionManager.selectedPoint) return;
    if (event.key === 'Enter') {
        inputPositionPoint('time');
    }
})
inputValueHtml.addEventListener('keydown', (event) => {
    if (!selectionManager.selectedPoint) return;
    if (event.key === 'Enter') {
        inputPositionPoint('value');
    }
})
inputSamplesHtml.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') {
        setSamples(Number(inputSamplesHtml.value));
    }
})