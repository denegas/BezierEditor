const inputValueHtml = document.querySelector('.graph-input-value input');
const inputTimeHtml = document.querySelector('.graph-input-time input');
const inputSamplesHtml = document.querySelector('.graph-input-samples input');

export let sampleCount = 0;
function isNumericString(str) {
    if (typeof str !== 'string') return false;
    return str.trim() !== '' && Number.isFinite(Number(str));
}
export function inputPositionPoint(point, inputType) {
    let x;
    let y;

    if (inputType == 'time') {
        let xStr = inputTimeHtml.value;

        if (!isNumericString(xStr)) {
            alert("Incorrect 'time' input");
            return;
        }

        y = point.y;
        x = Number(xStr);
    }
    else if (inputType == 'value') {
        let yStr = inputValueHtml.value;

        if (!isNumericString(yStr)) {
            alert("Incorrect 'value' input");
            return;
        }

        x = point.x;
        y = Number(yStr);
    }

    point.position(x, y);
}
export function inputSetSamples() {
    let samplesStr = inputSamplesHtml.value;

    if (!isNumericString(samplesStr)) {
        alert("Incorrect 'samples' input");
        return;
    }

    setSamples(Number(samplesStr));
}
export function setSamples(samples) {
    sampleCount = samples;

    inputSamplesHtml.value = samples;
}