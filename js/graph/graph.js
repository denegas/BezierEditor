export default class Graph {
    #curves = [];
    #containerHtml;

    constructor(containerHtml) {
        this.#containerHtml = containerHtml;
    }

    addCurve(curve) {
        this.#curves.push(curve);
    }
}