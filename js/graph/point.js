export default class Point {
    curveAs0;
    curveAs1;

    constructor(x, y, type) {
        this.x = x;
        this.y = y;
        this.type = type;
    }

    move(x, y) {
        this.x = x;
        this.y = y;

        this.curveAs0?.draw();
        this.curveAs1?.draw();
    }
}