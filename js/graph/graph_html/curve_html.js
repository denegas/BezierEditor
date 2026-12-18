import Curve from "../graph_html_old/curve";

export default class CurveHTML extends Curve {
    #linesHtml = [];

    constructor(p0, p1, c0, c1, samples) {
        super(p0, p1, c0, c1, samples);

        for (let i = 0; i < samples; i++) {
            const lineHtml = this.createLine();
            this.#linesHtml.push(lineHtml);
        }
    }

    createLine(type) {
        type = type ? type : 'default';

        const lineHtml = document.createElement('div');
        lineHtml.classList.add('graph-line');
        

        if (type === 'c') {
            lineHtml.classList.add('graph-control-line');
        }

        return lineHtml;
    }

    drawLine(lineHtml, xy1, xy2) {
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

        lineHtml.style.left = `${midX * 100}%`;
        lineHtml.style.top = `${midY * 100}%`;
        lineHtml.style.width = `calc(${width * 100}% + 2px)`; // a few pixels are added to the width
        lineHtml.style.transform = `translate(-50%, -50%) rotate(${rotation}rad)`;
    }
}