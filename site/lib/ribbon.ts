// The light on the frame: one wide ribbon sweeping up from the left to the top right, a cool
// edge (--ribbon-edge) along a warm body (--ribbon-body), with a little film grain, over the
// frame's night (--color-frame). Drawn once by a GLSL shader (the one Kez and Cosmic UI run
// live) and handed to CSS as --frame-ribbon, so every copy of the frame (behind the page,
// under the top bar, in the sheet's corners) shows the same picture, lined up. It is drawn
// again when the window is resized. Without WebGL there is no ribbon and the night shows.

const VERT = "attribute vec2 p; void main() { gl_Position = vec4(p, 0.0, 1.0); }";

const FRAG = `
precision highp float;
uniform vec2 uRes;
uniform float uTime;
uniform vec3 uEdge, uBody;

float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }

void main() {
  vec2 uv = gl_FragCoord.xy / uRes;
  float t = uTime;
  float aspect = uRes.x / uRes.y;
  float u = uv.x;

  // Its middle line: in at mid-height on the left of a wide screen (low on a phone), up to the
  // top right, with a slow S.
  float wide = step(1.0, aspect);
  float from = mix(-0.06, 0.3, wide);
  float rise = mix(0.5, 0.66, wide);
  float yc = from + rise * u + 0.08 * sin(u * 3.5 + t * 0.2) + 0.025 * sin(u * 8.0 - t * 0.3);
  float dy = (rise + 0.28 * cos(u * 3.5 + t * 0.2) + 0.2 * cos(u * 8.0 - t * 0.3)) / aspect;
  float d = (uv.y - yc) / sqrt(1.0 + dy * dy);

  // It turns over once, up on the right: narrow and bright there, its cool edge changing sides.
  float at = 0.76 + 0.05 * sin(t * 0.13);
  float twist = clamp((u - at) * 5.0, -1.0, 1.0);
  float width = (0.03 + 0.21 * pow(sin(3.14159 * clamp(0.1 + 0.65 * u, 0.0, 1.0)), 1.2)) * (0.2 + 0.8 * abs(twist)) * mix(0.55, 1.0, wide);
  float s = d / width;
  float side = twist < 0.0 ? 1.0 : -1.0;

  vec3 edge = mix(uEdge, vec3(1.0), 0.35);
  vec3 body = mix(uBody, vec3(1.0, 0.55, 0.4), 0.18);
  float core = exp(-s * s * 1.5);
  float rim = exp(-pow((s - side * 0.85) / 0.3, 2.0)) * smoothstep(0.05, 0.4, abs(twist));
  float hot = pow(1.0 - abs(twist), 5.0) * exp(-s * s * 2.5);

  // Only the light, see-through elsewhere, so the frame's own night shows around it. Held well
  // under full strength: white text sits on it and must keep its contrast.
  vec4 o = vec4(0.0);
  vec4 l;
  l = vec4(body, 0.1 * exp(-s * s * 0.15));                o = vec4(l.rgb * l.a + o.rgb * (1.0 - l.a), l.a + o.a * (1.0 - l.a));
  l = vec4(body, clamp(core * 0.5, 0.0, 1.0));            o = vec4(l.rgb * l.a + o.rgb * (1.0 - l.a), l.a + o.a * (1.0 - l.a));
  l = vec4(edge, clamp(rim * 0.45, 0.0, 1.0));            o = vec4(l.rgb * l.a + o.rgb * (1.0 - l.a), l.a + o.a * (1.0 - l.a));
  l = vec4(1.0, 0.93, 0.86, clamp(hot * 0.25, 0.0, 1.0)); o = vec4(l.rgb * l.a + o.rgb * (1.0 - l.a), l.a + o.a * (1.0 - l.a));
  o.rgb += (hash(gl_FragCoord.xy) - 0.5) * 0.06 * o.a;
  // Clear at the very top and bottom, so the ribbon has no hard end.
  float keep = smoothstep(1.0, 0.86, uv.y) * smoothstep(0.0, 0.16, uv.y);
  gl_FragColor = o * keep;
}`;

/** A CSS color (any form) as 0..1 rgb, by letting a 1px canvas paint it. */
function rgb(value: string, fallback: string): [number, number, number] {
  const ctx = Object.assign(document.createElement("canvas"), { width: 1, height: 1 }).getContext("2d", { willReadFrequently: true })!;
  ctx.fillStyle = fallback;
  ctx.fillStyle = value.trim() || fallback;
  ctx.fillRect(0, 0, 1, 1);
  const [r, g, b] = ctx.getImageData(0, 0, 1, 1).data;
  return [r / 255, g / 255, b / 255];
}

function paint() {
  // The light is soft: half the window's size is plenty, and CSS stretches it back.
  const w = Math.max(1, Math.round(innerWidth / 2));
  const h = Math.max(1, Math.round(innerHeight / 2));
  const canvas = Object.assign(document.createElement("canvas"), { width: w, height: h });
  const gl = canvas.getContext("webgl", { premultipliedAlpha: true, preserveDrawingBuffer: true, antialias: false });
  if (!gl) return;
  const shader = (type: number, src: string) => {
    const s = gl.createShader(type)!;
    gl.shaderSource(s, src);
    gl.compileShader(s);
    return s;
  };
  const prog = gl.createProgram()!;
  gl.attachShader(prog, shader(gl.VERTEX_SHADER, VERT));
  gl.attachShader(prog, shader(gl.FRAGMENT_SHADER, FRAG));
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
  gl.useProgram(prog);
  // One triangle larger than the screen covers every pixel.
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  const css = getComputedStyle(document.documentElement);
  gl.uniform2f(gl.getUniformLocation(prog, "uRes"), w, h);
  gl.uniform1f(gl.getUniformLocation(prog, "uTime"), 8);
  gl.uniform3f(gl.getUniformLocation(prog, "uEdge"), ...rgb(css.getPropertyValue("--ribbon-edge"), "#14a0e6"));
  gl.uniform3f(gl.getUniformLocation(prog, "uBody"), ...rgb(css.getPropertyValue("--ribbon-body"), "#ca4122"));
  gl.viewport(0, 0, w, h);
  gl.drawArrays(gl.TRIANGLES, 0, 3);
  document.documentElement.style.setProperty("--frame-ribbon", `url(${canvas.toDataURL("image/png")})`);
  gl.getExtension("WEBGL_lose_context")?.loseContext();
}

let timer = 0;
export function initRibbon() {
  paint();
  addEventListener("resize", () => {
    clearTimeout(timer);
    timer = window.setTimeout(paint, 200);
  });
}
