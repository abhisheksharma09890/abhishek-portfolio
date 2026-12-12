import type { Formation } from './formations';

/** How the field looks at one moment. `at` counts formations: 1.5 is halfway from the second to the third. */
export type Look = {
  at: number;
  /** Turn and tilt in radians, for the formation being left and the one being formed. */
  turn?: [number, number];
  tilt?: [number, number];
  /** 1 fades dots on the far side of a solid shape such as the globe. */
  solid?: [number, number];
  zoom?: number;
  /** Restlessness: how much each dot wanders. */
  stir?: number;
  x?: number;
  y?: number;
  fade?: number;
};

const VERT = `
attribute vec4 a, b, ca, cb;
attribute float s;
uniform float t, time, stir, zoom, aspect, px, fade;
uniform vec2 turn, tilt, solid, off;
uniform vec3 ptr;
varying vec4 c;
vec3 spin(vec3 p, float y, float x) {
  p.xz = mat2(cos(y), -sin(y), sin(y), cos(y)) * p.xz;
  p.yz = mat2(cos(x), sin(x), -sin(x), cos(x)) * p.yz;
  return p;
}
void main() {
  float k = clamp(t * 1.5 - s * .5, 0., 1.);
  k = k * k * (3. - 2. * k);
  vec3 from = spin(a.xyz, turn.x, tilt.x);
  vec3 to = spin(b.xyz, turn.y, tilt.y);
  vec3 p = mix(from, to, k);
  float mid = k * (1. - k) * 4.;
  vec3 w = vec3(sin(s * 91. + time * .5), cos(s * 57. + time * .4), sin(s * 73. + time * .3));
  p += w * (mid * .22 * min(1., distance(from, to) * 1.6) + stir);
  float near = 3.4 / max(3.4 - p.z * zoom, .05);
  vec2 q = p.xy * zoom * near + off;
  vec2 d = q - ptr.xy;
  q += normalize(d + 1e-4) * .13 * exp(-dot(d, d) * 26.) * ptr.z;
  c = mix(ca, cb, k);
  c.a *= fade * mix(1., smoothstep(-.3, .35, p.z), mix(solid.x, solid.y, k));
  gl_Position = vec4(q.x / aspect, q.y, 0., 1.);
  gl_PointSize = mix(a.w, b.w, k) * px * min(near, 3.) * (1. + (zoom - 1.) * .35);
}`;
const FRAG = `
precision mediump float;
varying vec4 c;
void main() {
  float d = length(gl_PointCoord - .5);
  float e = c.a * smoothstep(.5, .34, d);
  if (e < .01) discard;
  gl_FragColor = vec4(c.rgb * e, e);
}`;

export type Field = {
  draw: (look: Look, time: number, pointer: [number, number, number]) => void;
  resize: () => void;
  stop: () => void;
};

/** Draws thousands of dots on the graphics card and melts them from one formation into the next. */
export function createField(canvas: HTMLCanvasElement, shapes: Formation[]): Field | null {
  const gl = canvas.getContext('webgl', { alpha: true, antialias: false, powerPreference: 'low-power' });
  if (!gl) return null;
  const program = gl.createProgram()!;
  for (const [type, src] of [
    [gl.VERTEX_SHADER, VERT],
    [gl.FRAGMENT_SHADER, FRAG],
  ] as const) {
    const sh = gl.createShader(type)!;
    gl.shaderSource(sh, src);
    gl.compileShader(sh);
    gl.attachShader(program, sh);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
  gl.useProgram(program);
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);

  const load = (data: Float32Array) => {
    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
    return buf;
  };
  const n = shapes[0].pos.length / 4;
  const bufs = shapes.map((f) => ({ pos: load(f.pos), col: load(f.col) }));
  const seed = load(Float32Array.from({ length: n }, (_, i) => (i * 0.618034) % 1));
  const attr = (name: string, buf: WebGLBuffer | null, size: number) => {
    const at = gl.getAttribLocation(program, name);
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.enableVertexAttribArray(at);
    gl.vertexAttribPointer(at, size, gl.FLOAT, false, 0, 0);
  };
  attr('s', seed, 1);
  const spots = new Map<string, WebGLUniformLocation | null>();
  const u = (name: string) => {
    if (!spots.has(name)) spots.set(name, gl.getUniformLocation(program, name));
    return spots.get(name)!;
  };

  let bound = -1;
  let aspect = 1;
  const resize = () => {
    const dpr = Math.min(devicePixelRatio || 1, 1.75);
    const { clientWidth: w, clientHeight: h } = canvas;
    if (!w || !h) return;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    gl.viewport(0, 0, canvas.width, canvas.height);
    aspect = w / h;
    gl.uniform1f(u('aspect'), aspect);
    gl.uniform1f(u('px'), dpr * Math.max(0.75, Math.min(1.3, h / 900)));
  };
  resize();

  return {
    resize,
    draw(look, time, pointer) {
      const at = Math.min(Math.max(look.at, 0), shapes.length - 1);
      const from = Math.min(Math.floor(at), Math.max(shapes.length - 2, 0));
      const to = Math.min(from + 1, shapes.length - 1);
      if (bound !== from) {
        attr('a', bufs[from].pos, 4);
        attr('ca', bufs[from].col, 4);
        attr('b', bufs[to].pos, 4);
        attr('cb', bufs[to].col, 4);
        bound = from;
      }
      gl.uniform1f(u('t'), at - from);
      gl.uniform1f(u('time'), time);
      gl.uniform1f(u('stir'), look.stir ?? 0);
      gl.uniform1f(u('zoom'), look.zoom ?? 1);
      gl.uniform1f(u('fade'), look.fade ?? 1);
      gl.uniform2fv(u('turn'), look.turn ?? [0, 0]);
      gl.uniform2fv(u('tilt'), look.tilt ?? [0, 0]);
      gl.uniform2fv(u('solid'), look.solid ?? [0, 0]);
      gl.uniform2f(u('off'), look.x ?? 0, look.y ?? 0);
      gl.uniform3fv(u('ptr'), pointer);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.drawArrays(gl.POINTS, 0, n);
    },
    stop: () => gl.getExtension('WEBGL_lose_context')?.loseContext(),
  };
}
