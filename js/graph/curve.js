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
    #p0;
    #p1;
    #c0;
    #c1;
    #samples;

    constructor(p0, p1, c0, c1, samples) {
        this.p0 = p0;
        this.p1 = p1;
        this.c0 = c0;
        this.c1 = c1;
        this.samples = samples ? samples : DEFAULT_SAMPLES;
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
        this.#samples = samples ? samples : this.#samples;
    }
}