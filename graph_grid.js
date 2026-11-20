const graphColumnTicks = document.querySelectorAll(".graph-grid-elements .graph-column-tick");
const graphColumnTickLines = document.querySelectorAll(".graph-grid-elements .graph-column-tick-line");
const graphColumnGridLines = document.querySelectorAll(".graph-grid-elements .graph-column-grid-line");

const graphRowTicks = document.querySelectorAll(".graph-grid-elements .graph-row-tick");
const graphRowTickLines = document.querySelectorAll(".graph-grid-elements .graph-row-tick-line");
const graphRowGridLines = document.querySelectorAll(".graph-grid-elements .graph-row-grid-line");

function positionGraphGridElements(elements, property, category) {
    let length = elements.length;
    
    for (let i = 0; i < length; i++) {
        const element = elements[i];

        let value = i / (length - 1) * 100;

        if (category == "ticks" && value % 50 === 0) {
            element.classList.add("graph-grid-tick-big");
        }
        
        elements[i].style[property] = `${value}%`;
    }
}
function positionColumnGraphGridElements() {
    positionGraphGridElements(graphColumnTicks, "bottom", "ticks");
    positionGraphGridElements(graphColumnTickLines, "bottom", "");
    positionGraphGridElements(graphColumnGridLines, "bottom", "");
}
function positionRowGraphGridElements() {
    positionGraphGridElements(graphRowTicks, "left", "ticks");
    positionGraphGridElements(graphRowTickLines, "left", "");
    positionGraphGridElements(graphRowGridLines, "left", "");
}
function positionAllGraphGridElements() {
    positionColumnGraphGridElements();
    positionRowGraphGridElements();
}

positionAllGraphGridElements();

// let graph = {
//     curve: {
//         p0: {time: 0, value: 0},
//         p1: {time: 0.45, value: 0.6},
//         c0: {time: 0.1, value: 1},
//         c1: {time: 0.35, value: 0.5},
//     },
//     curve: {
//         p0: {time: 0.45, value: 0.8},
//         p1: {time: 1, value: 1},
//         c0: {time: 0.75, value: .9},
//         c1: {time: 0.8, value: 0.6},
//     }
// }