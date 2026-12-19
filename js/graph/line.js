export default class Line {
    #x;
    #y;
    #length;
    #rot;
    containerHtml;

    constructor(xy1, xy2, containerHtml) {
        this.xy1 = xy1;
        this.xy2 = xy2;
        this.containerHtml = containerHtml;
    }

    draw(xy1, xy2) {
        let x1 = xy1.x;
        let x2 = xy2.x;
        let y1 = 1 - xy1.y;
        let y2 = 1 - xy2.y;

        let x = (x2 + x1) / 2;
        let y = (y2 + y1) / 2;

        let dx = x2 - x1;
        let dy = y2 - y1;

        let ratio = this.containerHtml.clientWidth / this.containerHtml.clientHeight;

        let length = Math.hypot(dx, dy / ratio);
        let rotation = Math.atan2(dy, dx * ratio);

        this.#x = x;
        this.#y = y;
        this.#length = length;
        this.#rot = rotation;
    }

    remove() { }
}