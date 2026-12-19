import Line from "./line";

const DEFAULT_SAMPLES = 10;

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
    containerHtml;
    #p0;
    #p1;
    #c0;
    #c1;
    #samples;
    #lines;

    constructor(containerHtml, p0, p1, c0, c1, samples) {
        this.containerHtml = containerHtml;
        this.p0 = p0;
        this.p1 = p1;
        this.c0 = c0;
        this.c1 = c1;
        this.samples = samples ? samples : DEFAULT_SAMPLES;

        this.p0.curveAs0 = this;
        this.p1.curveAs1 = this;
    }

    get p0() { return this.#p0; } set p0(p0) { this.#p0 = p0; draw(); }
    get p1() { return this.#p1; } set p1(p1) { this.#p1 = p1; draw(); }
    get c0() { return this.#c0; } set c0(c0) { this.#c0 = c0; draw(); }
    get c1() { return this.#c1; } set c1(c1) { this.#c1 = c1; draw(); }

    get samples() { return this.#samples; }
    set samples(samples) {
        if (samples <= 0) {
            throw new Error('Samples must be above 0!')
        }
        this.#samples = samples;
        this.draw();
    }

    draw(samples) {
        if (samples) {
            const sampleDifference = samples - this.samples;
            if (sampleDifference === 0) return;
            const iterations = Math.abs(sampleDifference);

            if (sampleDifference > 0) {
                for (let i = 0; i < iterations; i++) {
                    const line = new Line();
                    this.#lines.push(lineHtml);
                }
            }
            else if (sampleDifference < 0) {
                for (let i = 0; i < iterations; i++) {
                    const line = this.#lines.pop();
                    line.remove();
                }
            }
            this.samples = samples;

            let prevXY = this.p0;
            for (let i = 0; i < this.samples; i++) {
                let t = (i + 1) / this.samples;
                let xy1 = lerp2d(this.p0, this.c0, t);
                let xy2 = lerp2d(this.c0, this.c1, t);
                let xy3 = lerp2d(this.c1, this.p1, t);
                let xy4 = lerp2d(xy1, xy2, t);
                let xy5 = lerp2d(xy2, xy3, t);
                let nextXY = lerp2d(xy4, xy5, t);

                const line = this.#lines[i];
                line.draw(prevXY, nextXY);

                prevXY = nextXY;
            }
        }
    }
}