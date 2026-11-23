const canvasHtml = document.querySelector('.graph-canvas-curves');

function lerp(x, y, t) {
    return x + (y - x) * t;
}
function lerp2d(xy1, xy2, t) {
    return {
        x: lerp(xy1.x, xy2.x, t),
        y: lerp(xy1.y, xy2.y, t),
    }
}

export default class Curve {
    p0 = null;
    p1 = null;
    c0 = null;
    c1 = null;
    samples = 0;
    #htmlLines = [];

    constructor(p0, p1, c0, c1, samples) {
        this.p0 = p0;
        this.p1 = p1;
        this.c0 = c0;
        this.c1 = c1;
        this.samples = samples;

        this.p0.curveAs0 = this;
        this.p1.curveAs1 = this;
        this.c0.curveAs0 = this;
        this.c1.curveAs1 = this;
        this.c0.controlLineHtml = this.createLine('control');
        this.c1.controlLineHtml = this.createLine('control');

        for (let i = 0; i < samples; i++) {
            const lineHtml = this.createLine();
            this.#htmlLines.push(lineHtml);
        }

        this.draw();
    }
    draw(samples) {
        if (samples) {
            const sampleDifference = samples - this.samples;
            const iterations = Math.abs(sampleDifference);

            if (sampleDifference > 0) {
                for (let i = 0; i < iterations; i++) {
                    const lineHtml = this.createLine();
                    this.#htmlLines.push(lineHtml);
                }
            }
            else if (sampleDifference < 0) {
                for (let i = 0; i < iterations; i++) {
                    const lineHtml = this.#htmlLines.pop();
                    lineHtml.remove();
                }
            }
            this.samples = samples;
        }

        let prevXY = this.p0;
        for (let i = 0; i < this.samples; i++) {
            let t = (i + 1) / this.samples;
            let xy1 = lerp2d(this.p0, this.c0, t);
            let xy2 = lerp2d(this.c0, this.c1, t);
            let xy3 = lerp2d(this.c1, this.p1, t);
            let xy4 = lerp2d(xy1, xy2, t);
            let xy5 = lerp2d(xy2, xy3, t);
            let nextXY = lerp2d(xy4, xy5, t);

            const lineHtml = this.#htmlLines[i];

            this.drawLine(lineHtml, prevXY, nextXY);
            prevXY = nextXY;
        }

        this.drawLine(this.c0.controlLineHtml, this.p0, this.c0);
        this.drawLine(this.c1.controlLineHtml, this.p1, this.c1);
    }
    createLine(lineType) {
        const lineHtml = document.createElement('div');
        lineHtml.className = 'graph-line';

        lineType = lineType ? lineType : 'default';
        if (lineType === 'control') {
            lineHtml.classList.add('graph-control-line');
        }

        canvasHtml.appendChild(lineHtml);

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