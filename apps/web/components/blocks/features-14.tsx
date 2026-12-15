"use client";

import { motion, useReducedMotion, type Variants } from "motion/react";
import { useEffect, useRef, useState } from "react";
import * as THREE from "three";

const STAGES = [
  {
    label: "Upload",
    value: "4.2 MB",
    detail: "RAW, HEIC, PNG or TIFF, straight from your bucket.",
    reach: -0.667,
  },
  {
    label: "Compress",
    value: "580 KB",
    detail: "Perceptual encoding finds the lowest quality anyone can see.",
    reach: 0,
  },
  {
    label: "Deliver",
    value: "18 ms",
    detail: "AVIF, WebP or JPEG, picked per device from 300 cities.",
    reach: 0.667,
  },
];

const ACCENT = "#c6ff3a";
const ACCENT_INK = "#4f8a00";
const CYCLE = 3.9;

interface Plate {
  focus: (index: number | null) => void;
  destroy: () => void;
}

const hexToRgb = (hex: string): [number, number, number] => {
  const value = Number.parseInt(hex.slice(1), 16);
  return [((value >> 16) & 255) / 255, ((value >> 8) & 255) / 255, (value & 255) / 255];
};

const travel = (time: number) => {
  const t = time % CYCLE;
  const ease = (x: number) => x * x * (3 - 2 * x);
  if (t < 1.25) return -1.2 + 1.13 * ease(t / 1.25);
  if (t < 2.05) return -0.07 + 0.14 * ((t - 1.25) / 0.8);
  if (t < 3.3) return 0.07 + 1.13 * ease((t - 2.05) / 1.25);
  return 1.6;
};

const toLinear = (value: number) => (value <= 0.04045 ? value / 12.92 : Math.pow((value + 0.055) / 1.055, 2.4));


const passVertex = `
out vec2 vUv;

void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`;

const lineFragment = `
precision highp float;
uniform vec2 uResolution;
uniform vec2 uCenter;
uniform vec2 uAxis;
uniform float uEdge;
uniform float uPixelRatio;
uniform float uLineCount;
uniform float uThickness;
uniform float uSpread;
uniform float uGhost;
uniform float uSweep;
uniform float uBreath;
uniform float uTime;
uniform float uEnergy;
uniform vec3 uLine;
uniform vec3 uCore;
uniform float uFlare;
uniform vec3 uAccent;
uniform float uPulse;
uniform float uPulseAmp;
uniform vec3 uFocus;
uniform float uFocusOn;
in vec2 vUv;
out vec4 fragColor;

void main() {
  float unit = 0.5 * uResolution.y;
  vec2 offset = (gl_FragCoord.xy - uCenter) / unit;
  vec2 p = vec2(dot(offset, uAxis), dot(offset, vec2(-uAxis.y, uAxis.x)));
  float spread = uSpread * uBreath;
  float kmax = 2.0 * spread / (uEdge * uEdge + spread * spread);
  float r2 = dot(p, p) + 1e-7;
  float k = 2.0 * p.y / r2 / kmax;
  float phase = k * uLineCount * 0.5 - uSweep;
  float fw = max(fwidth(phase), 1e-5);
  float d = abs(fract(phase + 0.5) - 0.5);
  float widthPx = uThickness * uPixelRatio;
  float line = 1.0 - smoothstep(0.5 * widthPx - 0.5, 0.5 * widthPx + 0.6, d / fw);
  line = mix(line, min(widthPx * fw, 8.0), smoothstep(0.2, 0.5, fw));
  float ak = abs(k);
  float kappaEdge = kmax * 0.92;
  float cx = min(abs(p.x) * kappaEdge, 1.0);
  float edgePx = (1.0 - sqrt(1.0 - cx * cx)) / kappaEdge * unit;
  float yPx = abs(p.y) * unit;
  float cover = clamp(max(edgePx, 0.5 * widthPx) + 0.5 - yPx, 0.0, 1.0);
  float window = cover * (1.0 - smoothstep(0.82, 1.12, yPx / max(edgePx, 4.0)));
  float reach = abs(p.x) / uEdge;
  float band = exp(-pow(yPx / max(spread * unit * 1.5, 1.0), 2.0));
  float ghost = (1.0 - smoothstep(1.0, 2.6, ak)) * smoothstep(0.75, 1.1, ak) * 0.045 * uGhost * smoothstep(0.15, 0.5, reach) * band;
  float heat = exp(-reach * 3.2);
  float signedReach = p.x / uEdge;
  float scan = exp(-pow((signedReach - uPulse) / 0.038, 2.0));
  float spreadAway = smoothstep(0.15, 0.85, yPx / max(edgePx, 4.0));
  float pulse = scan * uPulseAmp * mix(0.12, 1.0, spreadAway);
  float left = 1.0 - smoothstep(-0.6, -0.22, signedReach);
  float middle = exp(-pow(signedReach / 0.2, 2.0));
  float right = smoothstep(0.22, 0.6, signedReach);
  float focus = dot(uFocus, vec3(left, middle, right));
  float dim = mix(1.0, mix(0.3, 1.5, focus), uFocusOn);
  vec3 tint = mix(uLine, uCore, clamp(heat * (1.3 + uFlare * 0.6), 0.0, 1.0));
  tint = mix(tint, uAccent, clamp(scan * uPulseAmp * 1.6, 0.0, 1.0));
  float gain = 1.4 * dim * (1.0 + uEnergy * 0.35 * heat) * (1.0 + uFlare * 0.45) * (1.0 + pulse * 1.7);
  float body = line * (window + ghost);
  fragColor = vec4(tint * body * gain, body * gain);
}
`;

const brightFragment = `
precision highp float;
uniform sampler2D uSource;
uniform vec2 uTexel;
uniform float uThreshold;
in vec2 vUv;
out vec4 fragColor;

void main() {
  vec4 c = texture(uSource, vUv + uTexel * vec2(-0.5, -0.5));
  c += texture(uSource, vUv + uTexel * vec2(0.5, -0.5));
  c += texture(uSource, vUv + uTexel * vec2(-0.5, 0.5));
  c += texture(uSource, vUv + uTexel * vec2(0.5, 0.5));
  c *= 0.25;
  float knee = 0.45;
  float soft = clamp(c.a - uThreshold + knee, 0.0, 2.0 * knee);
  soft = soft * soft / (4.0 * knee);
  c *= max(soft, c.a - uThreshold) / max(c.a, 1e-4);
  fragColor = c;
}
`;

const blurFragment = `
precision highp float;
uniform sampler2D uSource;
uniform vec2 uStep;
in vec2 vUv;
out vec4 fragColor;

void main() {
  vec4 sum = texture(uSource, vUv) * 0.1964825502;
  sum += (texture(uSource, vUv + uStep * 1.4117647059) + texture(uSource, vUv - uStep * 1.4117647059)) * 0.2969069647;
  sum += (texture(uSource, vUv + uStep * 3.2941176471) + texture(uSource, vUv - uStep * 3.2941176471)) * 0.0944703979;
  sum += (texture(uSource, vUv + uStep * 5.1764705882) + texture(uSource, vUv - uStep * 5.1764705882)) * 0.0103813624;
  fragColor = sum;
}
`;

const compositeFragment = `
precision highp float;
uniform sampler2D uLines;
uniform sampler2D uGlow;
uniform sampler2D uWide;
uniform vec3 uBackground;
uniform vec3 uInk;
uniform float uGlowAmount;
uniform float uExposure;
uniform float uMode;
in vec2 vUv;
out vec4 fragColor;

vec3 encode(vec3 c) {
  c = clamp(c, 0.0, 1.0);
  return mix(c * 12.92, 1.055 * pow(c, vec3(1.0 / 2.4)) - 0.055, step(vec3(0.0031308), c));
}

void main() {
  vec4 lineSample = texture(uLines, vUv);
  vec4 bloomSample = texture(uGlow, vUv) * 0.8 + texture(uWide, vUv) * 0.18;
  vec3 lines = lineSample.rgb;
  vec3 bloom = bloomSample.rgb;
  vec3 light = lines + bloom * uGlowAmount;
  float grain = (fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715)))) - 0.5) / 255.0;
  vec3 color;
  if (uMode < 0.5) {
    vec3 exposed = 1.0 - exp(-light * uExposure);
    color = uBackground + (1.0 - uBackground) * exposed;
  } else {
    float energy = lineSample.a + bloomSample.a * uGlowAmount * 0.4;
    vec3 hue = (lines + bloom * uGlowAmount * 0.4) / max(energy, 1e-4);
    float cover = clamp(1.0 - exp(-energy * uExposure * 1.6), 0.0, 0.94);
    color = mix(uBackground, hue * uInk, cover);
  }
  fragColor = vec4(encode(color) + grain, 1.0);
}
`;

function createPlate(root: HTMLElement, band: HTMLElement, stages: (HTMLElement | null)[]): Plate | null {
  const doc = root.ownerDocument;
  const view = doc.defaultView ?? window;
  const canvas = doc.createElement("canvas");
  canvas.setAttribute("aria-hidden", "true");
  canvas.style.cssText = "position:absolute;inset:0;z-index:-1;width:100%;height:100%;display:block;pointer-events:none";
  let renderer: THREE.WebGLRenderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, alpha: false, antialias: false, powerPreference: "high-performance" });
  } catch {
    return null;
  }
  if (!renderer.capabilities.isWebGL2) {
    renderer.dispose();
    return null;
  }
  root.prepend(canvas);
  renderer.autoClear = false;
  const texelType =
    renderer.extensions.has("EXT_color_buffer_float") || renderer.extensions.has("EXT_color_buffer_half_float")
      ? THREE.HalfFloatType
      : THREE.UnsignedByteType;

  const motionQuery = view.matchMedia("(prefers-reduced-motion: reduce)");
  let reduced = motionQuery.matches;
  const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  const plane = new THREE.PlaneGeometry(2, 2);
  const material = (fragmentShader: string, uniforms: Record<string, THREE.IUniform>) =>
    new THREE.ShaderMaterial({
      glslVersion: THREE.GLSL3,
      uniforms,
      vertexShader: passVertex,
      fragmentShader,
      depthTest: false,
      depthWrite: false,
      blending: THREE.NoBlending,
    });
  const lineMaterial = material(lineFragment, {
    uResolution: { value: new THREE.Vector2(1, 1) },
    uCenter: { value: new THREE.Vector2(0, 0) },
    uAxis: { value: new THREE.Vector2(1, 0) },
    uEdge: { value: 1.6 },
    uPixelRatio: { value: 1 },
    uLineCount: { value: 22 },
    uThickness: { value: 0.7 },
    uSpread: { value: 0.78 },
    uGhost: { value: 0.4 },
    uSweep: { value: 0 },
    uBreath: { value: 1 },
    uTime: { value: 0 },
    uEnergy: { value: 0 },
    uLine: { value: new THREE.Vector3(0.62, 0.62, 0.62) },
    uCore: { value: new THREE.Vector3(1, 1, 1) },
    uFlare: { value: 0 },
    uAccent: { value: new THREE.Vector3() },
    uPulse: { value: 2 },
    uPulseAmp: { value: 0 },
    uFocus: { value: new THREE.Vector3() },
    uFocusOn: { value: 0 },
  });
  const brightMaterial = material(brightFragment, {
    uSource: { value: null },
    uTexel: { value: new THREE.Vector2(1, 1) },
    uThreshold: { value: 0.6 },
  });
  const blurMaterial = material(blurFragment, {
    uSource: { value: null },
    uStep: { value: new THREE.Vector2() },
  });
  const compositeMaterial = material(compositeFragment, {
    uLines: { value: null },
    uGlow: { value: null },
    uWide: { value: null },
    uBackground: { value: new THREE.Vector3(0, 0, 0) },
    uInk: { value: new THREE.Vector3(0.62, 0.62, 0.62) },
    uGlowAmount: { value: 0.45 },
    uExposure: { value: 0.75 },
    uMode: { value: 0 },
  });
  const mesh = new THREE.Mesh(plane, lineMaterial);
  mesh.frustumCulled = false;
  const scene = new THREE.Scene();
  scene.add(mesh);

  const target = (w: number, h: number) =>
    new THREE.WebGLRenderTarget(Math.max(1, w), Math.max(1, h), {
      type: texelType,
      format: THREE.RGBAFormat,
      minFilter: THREE.LinearFilter,
      magFilter: THREE.LinearFilter,
      depthBuffer: false,
      stencilBuffer: false,
      generateMipmaps: false,
    });
  let lineTarget: THREE.WebGLRenderTarget | null = null;
  let glowTarget: THREE.WebGLRenderTarget | null = null;
  let glowSpare: THREE.WebGLRenderTarget | null = null;
  let wideTarget: THREE.WebGLRenderTarget | null = null;
  let wideSpare: THREE.WebGLRenderTarget | null = null;

  const probe = doc.createElement("canvas").getContext("2d", { willReadFrequently: true });
  const focusWeights = new THREE.Vector3();
  let colorKey = "";
  let width = 1;
  let height = 1;
  let pixelRatio = 1;
  let centerY = 0.5;
  let fan = 0.3;
  let anchors = STAGES.map((stage) => stage.reach);
  let clock = 0.6;
  let sweep = 0;
  let focusOn = 0;
  let focused: number | null = null;
  let lit = -1;
  let raf = 0;
  let last = 0;
  let visible = false;
  let destroyed = false;
  let lost = false;

  const release = () => {
    [lineTarget, glowTarget, glowSpare, wideTarget, wideSpare].forEach((item) => item?.dispose());
    lineTarget = glowTarget = glowSpare = wideTarget = wideSpare = null;
  };

  const pass = (shader: THREE.ShaderMaterial, output: THREE.WebGLRenderTarget | null) => {
    mesh.material = shader;
    renderer.setRenderTarget(output);
    renderer.render(scene, camera);
  };

  const blur = (from: THREE.WebGLRenderTarget, spare: THREE.WebGLRenderTarget) => {
    const uniforms = blurMaterial.uniforms;
    uniforms.uSource.value = from.texture;
    uniforms.uStep.value.set(1 / from.width, 0);
    pass(blurMaterial, spare);
    uniforms.uSource.value = spare.texture;
    uniforms.uStep.value.set(0, 1 / from.height);
    pass(blurMaterial, from);
  };

  const syncColors = () => {
    if (!probe) return false;
    probe.clearRect(0, 0, 1, 1);
    probe.fillStyle = "#0a0a0a";
    let node: HTMLElement | null = root;
    let fill = "rgba(0, 0, 0, 0)";
    while (node) {
      const value = view.getComputedStyle(node).backgroundColor;
      if (!/rgba?\(\s*0,\s*0,\s*0,\s*0\s*\)|transparent/.test(value)) {
        fill = value;
        break;
      }
      node = node.parentElement;
    }
    probe.fillStyle = fill;
    probe.fillRect(0, 0, 1, 1);
    const [r, g, b] = probe.getImageData(0, 0, 1, 1).data;
    const key = `${r},${g},${b}`;
    if (key === colorKey) return false;
    colorKey = key;
    const ink = (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255 > 0.5;
    compositeMaterial.uniforms.uBackground.value.set(toLinear(r / 255), toLinear(g / 255), toLinear(b / 255));
    compositeMaterial.uniforms.uMode.value = ink ? 1 : 0;
    const accent = hexToRgb(ink ? ACCENT_INK : ACCENT).map(toLinear) as [number, number, number];
    lineMaterial.uniforms.uAccent.value.set(...accent);
    lineMaterial.uniforms.uLine.value.set(...(ink ? [0.42, 0.42, 0.42] : [0.55, 0.55, 0.55]));
    lineMaterial.uniforms.uCore.value.set(...(ink ? [0.08, 0.08, 0.08] : [1, 1, 1]));
    return true;
  };

  const mark = (index: number) => {
    if (index === lit) return;
    lit = index;
    stages.forEach((stage, i) => {
      if (stage) stage.dataset.lit = i === index ? "true" : "false";
    });
  };

  const render = () => {
    if (!lineTarget || !glowTarget || !glowSpare || !wideTarget || !wideSpare) return;
    const w = width * pixelRatio;
    const h = height * pixelRatio;
    const uniforms = lineMaterial.uniforms;
    uniforms.uResolution.value.set(w, h);
    uniforms.uCenter.value.set(w / 2, h * (1 - centerY));
    uniforms.uEdge.value = Math.max(0.2, w / 2 / (0.5 * h));
    uniforms.uSpread.value = fan;
    uniforms.uPixelRatio.value = pixelRatio;
    uniforms.uSweep.value = sweep;
    uniforms.uBreath.value = reduced ? 1 : 1 + 0.05 * Math.sin(clock * 0.23);
    uniforms.uTime.value = clock;
    const front = reduced ? 2 : travel(clock);
    uniforms.uPulse.value = front;
    uniforms.uPulseAmp.value = reduced ? 0 : 1 - focusOn * 0.6;
    uniforms.uFocus.value.copy(focusWeights);
    uniforms.uFocusOn.value = focusOn;
    if (focused !== null) mark(focused);
    else if (reduced) mark(-1);
    else {
      let near = -1;
      anchors.forEach((reach, index) => {
        if (Math.abs(front - reach) < 0.2) near = index;
      });
      mark(near);
    }
    pass(lineMaterial, lineTarget);
    const bright = brightMaterial.uniforms;
    bright.uSource.value = lineTarget.texture;
    bright.uTexel.value.set(1 / lineTarget.width, 1 / lineTarget.height);
    bright.uThreshold.value = 0.6;
    pass(brightMaterial, glowTarget);
    blur(glowTarget, glowSpare);
    if (pixelRatio > 1.4) blur(glowTarget, glowSpare);
    bright.uSource.value = glowTarget.texture;
    bright.uTexel.value.set(4 / lineTarget.width, 4 / lineTarget.height);
    bright.uThreshold.value = 0;
    pass(brightMaterial, wideTarget);
    blur(wideTarget, wideSpare);
    blur(wideTarget, wideSpare);
    const composite = compositeMaterial.uniforms;
    composite.uLines.value = lineTarget.texture;
    composite.uGlow.value = glowTarget.texture;
    composite.uWide.value = wideTarget.texture;
    pass(compositeMaterial, null);
  };

  const schedule = () => {
    if (destroyed || lost || !visible || raf) return;
    raf = view.requestAnimationFrame(tick);
  };

  function tick(now: number) {
    raf = 0;
    if (destroyed || lost) return;
    const dt = last && now - last < 100 ? Math.min((now - last) / 1000, 0.05) : 1 / 60;
    last = now;
    if (!reduced) {
      clock += dt;
      sweep += dt * 0.35;
    }
    const goal = focused === null ? 0 : 1;
    focusOn += (goal - focusOn) * (reduced ? 1 : 1 - Math.exp(-dt / 0.25));
    render();
    if (!reduced || Math.abs(goal - focusOn) > 0.002) schedule();
    else last = 0;
  }

  const measure = () => {
    const rect = root.getBoundingClientRect();
    const area = band.getBoundingClientRect();
    centerY = (area.top + area.height / 2 - rect.top) / Math.max(rect.height, 1);
    fan = Math.max((area.height / 2) * 0.96, 24) / Math.max(rect.height / 2, 1);
    const measured = stages.map((stage, index) => {
      if (!stage || stage.offsetWidth === 0) return STAGES[index].reach;
      const box = stage.getBoundingClientRect();
      return (box.left + box.width / 2 - rect.left - rect.width / 2) / Math.max(rect.width / 2, 1);
    });
    const stacked = Math.max(...measured) - Math.min(...measured) < 0.2;
    anchors = stacked ? STAGES.map((stage) => stage.reach) : measured;
  };

  const resize = () => {
    const rect = root.getBoundingClientRect();
    width = Math.max(1, rect.width);
    height = Math.max(1, rect.height);
    measure();
    pixelRatio = Math.min(view.devicePixelRatio || 1, 2);
    renderer.setPixelRatio(pixelRatio);
    renderer.setSize(width, height, false);
    const w = Math.round(width * pixelRatio);
    const h = Math.round(height * pixelRatio);
    release();
    lineTarget = target(w, h);
    glowTarget = target(w >> 1, h >> 1);
    glowSpare = target(w >> 1, h >> 1);
    wideTarget = target(w >> 3, h >> 3);
    wideSpare = target(w >> 3, h >> 3);
    render();
    schedule();
  };

  const refresh = () => {
    if (syncColors()) {
      if (!raf && visible) render();
      schedule();
    }
  };

  const onMotion = () => {
    reduced = motionQuery.matches;
    last = 0;
    schedule();
  };

  const onLost = (event: Event) => {
    event.preventDefault();
    lost = true;
    view.cancelAnimationFrame(raf);
    raf = 0;
  };

  const onRestored = () => {
    lost = false;
    colorKey = "";
    syncColors();
    resize();
  };

  const resizeObserver = new ResizeObserver(resize);
  const intersection = new IntersectionObserver(
    ([entry]) => {
      visible = entry.isIntersecting;
      last = 0;
      schedule();
    },
    { rootMargin: "80px" },
  );
  const themes = new MutationObserver(refresh);
  const scheme = view.matchMedia("(prefers-color-scheme: dark)");
  themes.observe(doc.documentElement, { attributes: true, attributeFilter: ["class", "style", "data-theme"] });
  scheme.addEventListener("change", refresh);
  motionQuery.addEventListener("change", onMotion);
  canvas.addEventListener("webglcontextlost", onLost);
  canvas.addEventListener("webglcontextrestored", onRestored);
  resizeObserver.observe(root);
  resizeObserver.observe(band);
  intersection.observe(root);
  syncColors();
  resize();

  return {
    focus: (index: number | null) => {
      focused = index;
      focusWeights.set(index === 0 ? 1 : 0, index === 1 ? 1 : 0, index === 2 ? 1 : 0);
      if (index === null) mark(-1);
      schedule();
    },
    destroy: () => {
      destroyed = true;
      view.cancelAnimationFrame(raf);
      themes.disconnect();
      resizeObserver.disconnect();
      intersection.disconnect();
      scheme.removeEventListener("change", refresh);
      motionQuery.removeEventListener("change", onMotion);
      canvas.removeEventListener("webglcontextlost", onLost);
      canvas.removeEventListener("webglcontextrestored", onRestored);
      release();
      plane.dispose();
      [lineMaterial, brightMaterial, blurMaterial, compositeMaterial].forEach((item) => item.dispose());
      renderer.dispose();
      canvas.remove();
    },
  };
}

const sequence: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.05 } },
};

const rise: Variants = {
  hidden: { opacity: 0, y: 14, filter: "blur(6px)" },
  show: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
  },
};

export function Features14() {
  const reduceMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const plateRef = useRef<HTMLDivElement>(null);
  const stagesRef = useRef<(HTMLLIElement | null)[]>([]);
  const engineRef = useRef<Plate | null>(null);
  const [focused, setFocused] = useState<number | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const plate = plateRef.current;
    if (!section || !plate) return;
    const engine = createPlate(section, plate, stagesRef.current);
    engineRef.current = engine;
    return () => {
      engine?.destroy();
      engineRef.current = null;
    };
  }, []);

  useEffect(() => {
    engineRef.current?.focus(focused);
  }, [focused]);

  return (
    <section
      ref={sectionRef}
      className="relative isolate w-full overflow-hidden bg-white px-4 py-20 text-neutral-950 dark:bg-neutral-950 dark:text-white sm:px-6 lg:px-8 lg:py-28"
    >
      <motion.div
        variants={sequence}
        initial={reduceMotion ? false : "hidden"}
        whileInView="show"
        viewport={{ once: true, amount: 0.3 }}
        className="mx-auto w-full max-w-[1400px]"
      >
        <div className="grid max-w-3xl gap-5">
          <motion.h2
            variants={rise}
            className="max-w-[19ch] text-balance text-[2.25rem] font-medium leading-[1.04] tracking-[-0.04em] sm:text-5xl"
          >
            Every image, at a fraction of the weight.
          </motion.h2>
          <motion.p
            variants={rise}
            className="max-w-[44ch] text-pretty text-base leading-relaxed text-neutral-600 dark:text-neutral-400"
          >
            Upload anything. We compress it in flight and serve the smallest file each screen can show.
          </motion.p>
        </div>

        <motion.div variants={rise} className="relative mt-14 sm:mt-20">
          <div ref={plateRef} aria-hidden="true" className="relative h-[clamp(12rem,28vw,24rem)] w-full" />
          <ol className="grid grid-cols-1 gap-10 sm:grid-cols-3 sm:gap-6">
            {STAGES.map((stage, index) => (
              <li
                key={stage.label}
                ref={(element) => {
                  stagesRef.current[index] = element;
                }}
                tabIndex={0}
                onPointerEnter={(event) => {
                  if (event.pointerType === "mouse") setFocused(index);
                }}
                onPointerLeave={() => setFocused(null)}
                onFocus={() => setFocused(index)}
                onBlur={() => setFocused(null)}
                data-lit="false"
                className="group relative flex cursor-default flex-col rounded-md pt-8 outline-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-current sm:items-center sm:pt-10 sm:text-center"
              >
                <span
                  aria-hidden="true"
                  className="absolute bottom-[calc(100%-1.25rem)] left-1/2 hidden h-[calc(clamp(12rem,28vw,24rem)/2+1.25rem)] w-px -translate-x-1/2 bg-neutral-950/20 transition-colors duration-500 group-data-[lit=true]:bg-[#4f8a00] sm:block dark:bg-white/20 dark:group-data-[lit=true]:bg-[#c6ff3a]"
                />
                <span
                  aria-hidden="true"
                  className="absolute left-1/2 top-[calc(-1*clamp(12rem,28vw,24rem)/2-3px)] hidden size-1.5 -translate-x-1/2 rounded-full bg-neutral-950/40 transition-colors duration-500 group-data-[lit=true]:bg-[#4f8a00] sm:block dark:bg-white/50 dark:group-data-[lit=true]:bg-[#c6ff3a]"
                />
                <span className="text-sm text-neutral-500">{stage.label}</span>
                <span className="mt-2 text-[2.5rem] font-medium leading-none tracking-[-0.04em] tabular-nums transition-colors duration-500 group-data-[lit=true]:text-[#4f8a00] sm:text-5xl dark:group-data-[lit=true]:text-[#c6ff3a]">
                  {stage.value}
                </span>
                <span className="mt-4 max-w-[30ch] text-pretty text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
                  {stage.detail}
                </span>
              </li>
            ))}
          </ol>
        </motion.div>
      </motion.div>
    </section>
  );
}

export default Features14;
