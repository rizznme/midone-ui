// The light on the frame: one wide ribbon sweeping up from the left to the top right, a cool
// edge (--ribbon-edge) along a body (--ribbon-body) that warms to red (--ribbon-warm) toward the
// right, with a little film grain, over the
// frame's night (--color-frame). A GLSL shader (the one Kez and Cosmic UI run) draws it live,
// drifting slowly, into one small WebGL canvas; each frame is then copied into every copy of
// the frame (FrameFill's [data-ribbon] canvases: behind the page, under the top bar, in the
// phone's drawer), all fixed to the window, so they line up. It stops while the tab is hidden
// and stands still for reduced motion. Without WebGL there is no ribbon and the night shows.

const VERT = "attribute vec2 p; void main() { gl_Position = vec4(p, 0.0, 1.0); }";

const FRAG = `
precision highp float;
uniform vec2 uRes;
uniform float uTime;
uniform vec3 uEdge, uBody, uWarm;
uniform float uRainbow;

float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
// A hue (0..1) at full saturation, for the rainbow.
vec3 hue(float h) { return clamp(abs(mod(h * 6.0 + vec3(0.0, 4.0, 2.0), 6.0) - 3.0) - 1.0, 0.0, 1.0); }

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
  // The body warms along its length: the theme's color on the left, a touch of red (--ribbon-warm)
  // by the time it turns over on the right.
  vec3 body = mix(uBody, uWarm, smoothstep(0.3, 0.95, u) * 0.6);
  body = mix(body, vec3(1.0, 0.55, 0.4), 0.12);
  // A rainbow along its length when --ribbon-rainbow asks for one (the light look): blue on the
  // left through cyan, green and yellow to orange where it turns, drifting slowly; its edge a
  // paler copy of the same hues.
  float h = 0.62 - 0.55 * u + 0.04 * s + 0.01 * sin(t * 0.1);
  body = mix(body, mix(vec3(1.0), hue(h), 0.8), uRainbow);
  edge = mix(edge, mix(vec3(1.0), hue(h + 0.06), 0.5), uRainbow * 0.6);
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

// The light is soft: half the window's size is plenty, and CSS stretches it back.
const SCALE = 0.5;
// Frames a second: the ribbon moves slowly, so 30 is smooth and halves the work.
const FPS = 30;

export function initRibbon() {
  const gl = Object.assign(document.createElement("canvas"), { width: 1, height: 1 }).getContext("webgl", { premultipliedAlpha: true, preserveDrawingBuffer: true, antialias: false });
  if (!gl) return;
  const shader = (type: number, src: string) => {
    const sh = gl.createShader(type)!;
    gl.shaderSource(sh, src);
    gl.compileShader(sh);
    return sh;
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
  // Its colors come from CSS (--ribbon-edge, --ribbon-body, --ribbon-warm), which differ for light and dark:
  // read again whenever <html>'s class changes (the theme button).
  const uEdge = gl.getUniformLocation(prog, "uEdge");
  const uBody = gl.getUniformLocation(prog, "uBody");
  const uWarm = gl.getUniformLocation(prog, "uWarm");
  const uRainbow = gl.getUniformLocation(prog, "uRainbow");
  const colors = () => {
    const css = getComputedStyle(document.documentElement);
    gl.uniform3f(uEdge, ...rgb(css.getPropertyValue("--ribbon-edge"), "#14a0e6"));
    gl.uniform3f(uBody, ...rgb(css.getPropertyValue("--ribbon-body"), "#ca4122"));
    gl.uniform3f(uWarm, ...rgb(css.getPropertyValue("--ribbon-warm"), "#f43f5e"));
    // How much of a rainbow its body takes (0 to 1): --ribbon-rainbow, none unless the look sets it.
    gl.uniform1f(uRainbow, Math.min(1, Math.max(0, parseFloat(css.getPropertyValue("--ribbon-rainbow")) || 0)));
  };
  colors();
  const uRes = gl.getUniformLocation(prog, "uRes");
  const uTime = gl.getUniformLocation(prog, "uTime");
  const source = gl.canvas as HTMLCanvasElement;
  const copies = [...document.querySelectorAll<HTMLCanvasElement>("canvas[data-ribbon]")].map((c) => ({ c, ctx: c.getContext("2d") }));

  function size() {
    const w = Math.max(1, Math.round(innerWidth * SCALE));
    const h = Math.max(1, Math.round(innerHeight * SCALE));
    source.width = w;
    source.height = h;
    gl!.viewport(0, 0, w, h);
    gl!.uniform2f(uRes, w, h);
    for (const { c } of copies) {
      c.width = w;
      c.height = h;
    }
  }

  // Starts where the still picture used to be, then drifts on at the shader's own pace.
  const start = performance.now();
  function draw(now: number) {
    gl!.uniform1f(uTime, 8 + (now - start) / 1000);
    gl!.drawArrays(gl!.TRIANGLES, 0, 3);
    for (const { c, ctx } of copies) {
      // A copy that is not on screen (the closed drawer) is left alone.
      if (!ctx || !c.getClientRects().length) continue;
      ctx.clearRect(0, 0, c.width, c.height);
      ctx.drawImage(source, 0, 0);
    }
  }

  size();
  draw(start);
  let timer = 0;
  addEventListener("resize", () => {
    clearTimeout(timer);
    timer = window.setTimeout(() => (size(), draw(performance.now())), 150);
  });
  new MutationObserver(() => (colors(), draw(performance.now()))).observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
  // The drawer's copy shows only when it opens: give it the current frame at once.
  document.querySelector("[data-site-menu]")?.addEventListener("toggle", () => draw(performance.now()));
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  let last = 0;
  const loop = (now: number) => {
    requestAnimationFrame(loop);
    if (document.hidden || now - last < 1000 / FPS - 2) return;
    last = now;
    draw(now);
  };
  requestAnimationFrame(loop);
}
