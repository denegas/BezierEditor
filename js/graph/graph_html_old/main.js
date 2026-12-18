import * as graph from './graph.js';
import Point from '../graph_scripts/point.js';
import Curve from './curve.js';

const defaultSamples = 20;

const p0 = new Point(.25, 0);
const p1 = new Point(1, 1);
const c0 = new Point(.3, .5, 'c');
const c1 = new Point(.8, .8, 'c');
const curve = new Curve(p0, p1, c0, c1, defaultSamples);

graph.setSamples(defaultSamples);
graph.addCurve(curve);