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