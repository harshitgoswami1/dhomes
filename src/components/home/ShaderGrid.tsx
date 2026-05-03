"use client";

import { useEffect, useRef, useCallback } from "react";

/* ─── GLSL ────────────────────────────────────────────────────────── */

const VERTEX = `#version 300 es
in vec2 a_position;
void main(){ gl_Position = vec4(a_position,0,1); }
`;

const FRAGMENT = `#version 300 es
precision highp float;

uniform vec2  u_resolution;
uniform float u_time;
uniform vec2  u_mouse;       // normalised 0‑1
uniform vec2  u_mousePrev;   // previous frame mouse
uniform float u_mouseSpeed;  // pointer velocity 0‑1
uniform float u_click;       // 0→1 on press, decays
uniform float u_hover;       // 0→1 when pointer is on canvas

out vec4 fragColor;

/* ── helpers ── */
float hash(vec2 p){
  return fract(sin(dot(p, vec2(127.1,311.7))) * 43758.5453123);
}

float hash21(vec2 p){
  vec3 p3 = fract(vec3(p.xyx) * vec3(.1031,.1030,.0973));
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x+p3.y)*p3.z);
}

mat2 rot(float a){ float c=cos(a),s=sin(a); return mat2(c,-s,s,c); }

float sdBox(vec2 p, vec2 b){
  vec2 d = abs(p)-b;
  return length(max(d,0.0)) + min(max(d.x,d.y),0.0);
}

/* simplex-ish noise for organic motion */
float noise(vec2 p){
  vec2 i = floor(p), f = fract(p);
  float a = hash(i);
  float b = hash(i+vec2(1,0));
  float c = hash(i+vec2(0,1));
  float d = hash(i+vec2(1,1));
  vec2 u = f*f*(3.0-2.0*f);
  return mix(mix(a,b,u.x), mix(c,d,u.x), u.y);
}

void main(){
  vec2 uv = gl_FragCoord.xy / u_resolution;
  float aspect = u_resolution.x / u_resolution.y;
  vec2 st = uv * vec2(aspect, 1.0);

  /* ── grid parameters ── */
  float gridSize = 12.0;  // fewer, larger cells
  
  /* flowing distortion — makes it feel alive */
  vec2 flow = vec2(
    noise(st * 2.0 + u_time * 0.15) - 0.5,
    noise(st * 2.0 + u_time * 0.15 + 100.0) - 0.5
  ) * 0.12;

  /* extra warp from mouse velocity */
  vec2 mouseAspect = u_mouse * vec2(aspect, 1.0);
  float mouseDist = length(st - mouseAspect);
  vec2 mouseDir = normalize(st - mouseAspect + 0.001);
  float pushStrength = smoothstep(0.5, 0.0, mouseDist) * u_mouseSpeed * 0.4;
  flow += mouseDir * pushStrength;

  vec2 warped = st + flow;

  vec2 cellId  = floor(warped * gridSize);
  vec2 cellUv  = fract(warped * gridSize) - 0.5;

  /* per-cell random */
  float rnd = hash21(cellId);

  /* ── proximity & interaction ── */
  vec2 cellCenter = (cellId + 0.5) / gridSize;
  float dist = length(cellCenter - mouseAspect);

  /* ripple wave from click — expands outward */
  float wave = sin(dist * 25.0 - u_time * 6.0) * 0.5 + 0.5;
  float clickRipple = wave * smoothstep(0.8, 0.0, dist) * u_click;

  /* hover proximity — big bright zone near cursor */
  float proximity = smoothstep(0.45, 0.0, dist) * u_hover;
  float innerGlow = smoothstep(0.2, 0.0, dist) * u_hover;

  /* ── cell animation ── */
  /* cells breathe — scale pulsing over time */
  float breathe = sin(u_time * 0.6 + rnd * 6.28) * 0.5 + 0.5;
  float cellScale = 0.38 + breathe * 0.06 + proximity * 0.04 + clickRipple * 0.03;

  /* rotation near cursor */
  float rotAngle = proximity * 0.3 * sin(u_time * 2.0 + rnd * 6.28);
  rotAngle += clickRipple * 0.5;
  vec2 rotatedUv = rot(rotAngle) * cellUv;

  /* ── cell shape ── */
  float box = sdBox(rotatedUv, vec2(cellScale));
  
  /* crisp edge */
  float edge = smoothstep(0.0, 0.015, box);
  float line = 1.0 - edge;

  /* inner fill — subtle, grows near cursor */
  float inner = smoothstep(0.02, -0.08, box);
  float fillBrightness = 0.03 + breathe * 0.02 + proximity * 0.15 + clickRipple * 0.2 + innerGlow * 0.12;
  float fill = inner * fillBrightness;

  /* ── grid lines base brightness ── */
  float lineAlpha = 0.08 + breathe * 0.04;
  lineAlpha += proximity * 0.55;
  lineAlpha += clickRipple * 0.5;
  lineAlpha += u_mouseSpeed * smoothstep(0.5, 0.0, dist) * 0.3;

  float mono = line * lineAlpha + fill;

  /* ── travelling highlight waves (ambient motion) ── */
  float travelWave1 = sin(cellId.x * 0.8 + cellId.y * 0.4 + u_time * 1.2) * 0.5 + 0.5;
  float travelWave2 = sin(cellId.x * 0.3 - cellId.y * 0.7 + u_time * 0.8 + 2.0) * 0.5 + 0.5;
  mono += line * travelWave1 * 0.04;
  mono += line * travelWave2 * 0.03;

  /* ── mouse trail glow ── */
  float trail = smoothstep(0.3, 0.0, mouseDist) * u_hover * 0.06;
  trail += smoothstep(0.12, 0.0, mouseDist) * u_hover * 0.08;
  mono += trail;

  /* ── vignette ── */
  float vig = 1.0 - length((uv - 0.5) * 1.5);
  vig = smoothstep(0.0, 0.75, vig);
  mono *= vig;

  /* ── colour ── */
  vec3 color = vec3(mono);

  /* subtle warm tint near cursor */
  vec3 warm = vec3(mono * 1.1, mono * 1.05, mono * 0.92);
  color = mix(color, warm, proximity * 0.4);

  /* accent flash on click */
  vec3 flash = vec3(1.0, 0.97, 0.9) * clickRipple * line * 0.15;
  color += flash;

  fragColor = vec4(color, 1.0);
}
`;

/* ─── React component ─────────────────────────────────────────────── */

export function ShaderGrid() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rafRef = useRef<number>(0);
  const glRef = useRef<WebGL2RenderingContext | null>(null);
  const programRef = useRef<WebGLProgram | null>(null);

  // Pointer state (outside React state for perf)
  const mouse = useRef({ x: 0.5, y: 0.5 });
  const mousePrev = useRef({ x: 0.5, y: 0.5 });
  const mouseSpeed = useRef(0);
  const mouseSmoothed = useRef({ x: 0.5, y: 0.5 });
  const hover = useRef(0);
  const hoverSmoothed = useRef(0);
  const click = useRef(0);
  const clickTarget = useRef(0);

  /* --- init --- */
  const init = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl = canvas.getContext("webgl2", { antialias: false, alpha: false });
    if (!gl) return;
    glRef.current = gl;

    const compile = (type: number, src: string) => {
      const s = gl.createShader(type)!;
      gl.shaderSource(s, src);
      gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
        console.error("Shader compile error:", gl.getShaderInfoLog(s));
      }
      return s;
    };
    const vs = compile(gl.VERTEX_SHADER, VERTEX);
    const fs = compile(gl.FRAGMENT_SHADER, FRAGMENT);
    const prog = gl.createProgram()!;
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
      console.error("Program link error:", gl.getProgramInfoLog(prog));
    }
    gl.useProgram(prog);
    programRef.current = prog;

    // fullscreen quad
    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW
    );
    const aPos = gl.getAttribLocation(prog, "a_position");
    gl.enableVertexAttribArray(aPos);
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);
  }, []);

  /* --- resize --- */
  const resize = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const dpr = Math.min(window.devicePixelRatio, 2);
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    glRef.current?.viewport(0, 0, canvas.width, canvas.height);
  }, []);

  /* --- animation loop --- */
  const animate = useCallback(
    (start: number) => {
      const gl = glRef.current;
      const prog = programRef.current;
      if (!gl || !prog) return;

      // cache uniform locations
      const locs = {
        resolution: gl.getUniformLocation(prog, "u_resolution"),
        time: gl.getUniformLocation(prog, "u_time"),
        mouse: gl.getUniformLocation(prog, "u_mouse"),
        mousePrev: gl.getUniformLocation(prog, "u_mousePrev"),
        mouseSpeed: gl.getUniformLocation(prog, "u_mouseSpeed"),
        click: gl.getUniformLocation(prog, "u_click"),
        hover: gl.getUniformLocation(prog, "u_hover"),
      };

      const tick = (now: number) => {
        const t = (now - start) / 1000;

        // smooth mouse (lerp for fluid feel)
        const lerp = 0.12;
        mouseSmoothed.current.x += (mouse.current.x - mouseSmoothed.current.x) * lerp;
        mouseSmoothed.current.y += (mouse.current.y - mouseSmoothed.current.y) * lerp;

        // mouse speed
        const dx = mouseSmoothed.current.x - mousePrev.current.x;
        const dy = mouseSmoothed.current.y - mousePrev.current.y;
        const rawSpeed = Math.sqrt(dx * dx + dy * dy) * 60; // scale up for visibility
        mouseSpeed.current += (Math.min(rawSpeed, 1.0) - mouseSpeed.current) * 0.1;
        mousePrev.current.x = mouseSmoothed.current.x;
        mousePrev.current.y = mouseSmoothed.current.y;

        // smooth hover
        hoverSmoothed.current += (hover.current - hoverSmoothed.current) * 0.06;

        // smooth click (decays)
        click.current += (clickTarget.current - click.current) * 0.1;
        clickTarget.current *= 0.95;

        gl.uniform2f(locs.resolution, gl.canvas.width, gl.canvas.height);
        gl.uniform1f(locs.time, t);
        gl.uniform2f(locs.mouse, mouseSmoothed.current.x, mouseSmoothed.current.y);
        gl.uniform2f(locs.mousePrev, mousePrev.current.x, mousePrev.current.y);
        gl.uniform1f(locs.mouseSpeed, mouseSpeed.current);
        gl.uniform1f(locs.click, click.current);
        gl.uniform1f(locs.hover, hoverSmoothed.current);

        gl.drawArrays(gl.TRIANGLES, 0, 6);
        rafRef.current = requestAnimationFrame(tick);
      };
      rafRef.current = requestAnimationFrame(tick);
    },
    []
  );

  /* --- pointer handlers --- */
  const handlePointerMove = useCallback(
    (e: React.PointerEvent<HTMLCanvasElement>) => {
      const rect = canvasRef.current?.getBoundingClientRect();
      if (!rect) return;
      mouse.current.x = (e.clientX - rect.left) / rect.width;
      mouse.current.y = 1.0 - (e.clientY - rect.top) / rect.height;
      hover.current = 1;
    },
    []
  );

  const handlePointerLeave = useCallback(() => {
    hover.current = 0;
  }, []);

  const handlePointerDown = useCallback(() => {
    clickTarget.current = 1;
  }, []);

  /* --- lifecycle --- */
  useEffect(() => {
    init();
    resize();
    animate(performance.now());

    const onResize = () => resize();
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("resize", onResize);
      cancelAnimationFrame(rafRef.current);
    };
  }, [init, resize, animate]);

  return (
    <canvas
      ref={canvasRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      onPointerDown={handlePointerDown}
      className="shader-grid-canvas"
    />
  );
}
