const canvasHtml = document.querySelector('.graph-canvas-curves');

export default class Point {
    x = 0;
    y = 0;
    curveAs0 = null;
    curveAs1 = null;
    controlLineHtml = null;
    htmlElement = null;
    pointType = '';

    constructor(x, y, pointType) {
        pointType = pointType ? pointType : 'p';

        this.x = x;
        this.y = y;
        this.pointType = pointType;

        const pointHtml = document.createElement('div');
        pointHtml.style.left = `${x * 100}%`;
        pointHtml.style.top = `${(1 - y) * 100}%`;
        pointHtml.className = 'graph-point';
        if (pointType === 'c') {
            pointHtml.classList.add('graph-control-point');
        }
        canvasHtml.appendChild(pointHtml);
        this.htmlElement = pointHtml;
    }
    position(x, y) {
        this.x = x;
        this.y = y;

        this.htmlElement.style.left = `${x * 100}%`;
        this.htmlElement.style.top = `${(1 - y) * 100}%`;
        
        this.curveAs0?.draw();
        this.curveAs1?.draw();
    }
    showControlPointAndLine(show) {
        this.htmlElement.style.display = show ? 'block' : 'none';
        this.controlLineHtml.style.display = show ? 'block' : 'none';
    }
}