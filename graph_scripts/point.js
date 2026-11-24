import * as graph from './graph.js';
const canvasHtml = document.querySelector('.graph-canvas-curves');
import * as graph from './graph.js';

export default class Point {
    x = 0;
    y = 0;
    curveAs0 = null;
    curveAs1 = null;
    controlLineHtml = null;
    htmlElement = null;
    pointType = '';
    selected = false;
    #onSelect = (e) => this.select(e);
    #onUnselect = (e) => this.unselect(e);

    constructor(x, y, pointType) {
        pointType = pointType ? pointType : 'p';

        this.x = x;
        this.y = y;
        this.pointType = pointType;

        const pointHtml = document.createElement('div');
        pointHtml.style.left = `${x * 100}%`;
        pointHtml.style.top = `${(1 - y) * 100}%`;
        pointHtml.className = 'graph-point';
        if (pointType === 'c') pointHtml.classList.add('graph-control-point');
        canvasHtml.appendChild(pointHtml);
        this.htmlElement = pointHtml;

        pointHtml.addEventListener('pointerdown', this.#onSelect);
    }
    position(x, y) {
        this.x = x;
        this.y = y;

        this.htmlElement.style.left = `${x * 100}%`;
        this.htmlElement.style.top = `${(1 - y) * 100}%`;

        this.curveAs0?.draw();
        this.curveAs1?.draw();
    }
    select() {
        this.selected = true;
        this.htmlElement.classList.add('graph-point-selected');
        document.addEventListener('pointerdown', this.#onUnselect);
        graph.selectPoint(this);
    }
    unselect(event) {
        if (this.selected && this.htmlElement.contains(event.target)) return;
        if (event.target.closest('.graph-button')) return;

        this.htmlElement.classList.remove('graph-point-selected');
        document.removeEventListener('pointerdown', this.#onUnselect);

        graph.unselectPoint(this);
        this.selected = false;
    }
    showControlPointAndLine(show) {
        this.htmlElement.style.display = show ? 'block' : 'none';
        this.controlLineHtml.style.display = show ? 'block' : 'none';
    }
}
