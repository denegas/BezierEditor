import Point from '../point.js';

export default class PointHTML extends Point {
    constructor(x, y, type) {
        super(x, y, type);

        const pointHtml = document.createElement('div');
        pointHtml.classList.add('graph-point');
        pointHtml.style.left = `${this.x * 100}%`;
        pointHtml.style.top = `${(1 - this.y) * 100}%`;

        if (this.type === 'c') {
            pointHtml.classList.add('graph-control-point');
        }
    }
}