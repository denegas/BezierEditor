import PointHTML from '../graph/graph_html/point_html.js';
import CurveHTML from '../graph/graph_html/point_html.js';
import GraphHTML from '../graph/graph_html/point_html.js';

const graphTest = document.querySelector(".graph-test");

const p0 = new PointHTML(0, 0, 'p');
const p1 = new PointHTML(1, 1, 'p');
const c0 = new PointHTML(.2, .4, 'c');
const c1 = new PointHTML(.7, .8, 'c');
const curve = new CurveHTML(p0, p1, c0, c1);
const graph = new GraphHTML(graphTest);

graph.addCurve(curve);