import Point from './point.js';
import Curve from './curve.js';
import * as selectionManager from './selection.js';
import * as toolbar from './toolbar.js';

const canvasHtml = document.querySelector('.graph-canvas-curves')

function createFirstCurve() {
    const p0 = new Point(.1, 0.1);
    const p1 = new Point(.9, .9);
    const c0 = new Point(.3, .3, 'c');
    const c1 = new Point(.7, .7, 'c');
    const curve = new Curve(p0, p1, c0, c1, 20);
}
createFirstCurve();