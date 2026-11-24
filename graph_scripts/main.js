import * as graph from './graph.js';
import Point from './point.js';
import Curve from './curve.js';

const p0 = new Point(0, 0);
const p1 = new Point(1, 1);
const c0 = new Point(.2, .2, 'c');
const c1 = new Point(.8, .8, 'c');
const curve = new Curve(p0, p1, c0, c1, 20);
graph.addCurve(curve);