import { useEffect, useRef } from "react";
import * as THREE from "three";

// One field of particles behind the whole page. Each section has its own shape
// and the particles fly from one shape to the next as you scroll.

const rand = (a = 1) => (Math.random() - 0.5) * 2 * a;
const clamp = (n, a = 0, b = 1) => Math.min(b, Math.max(a, n));

const fill = (n, point) => {
  const out = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) out.set(point(i, i / n), i * 3);
  return out;
};

// Draws on a hidden canvas, then turns the painted pixels into particle positions.
function sampled(n, width, draw, depth = 0.35) {
  const c = document.createElement("canvas");
  c.width = 600;
  c.height = 400;
  const g = c.getContext("2d");
  g.fillStyle = g.strokeStyle = "#fff";
  g.textAlign = "center";
  g.textBaseline = "middle";
  draw(g);
  const data = g.getImageData(0, 0, 600, 400).data;
  const hits = [];
  for (let y = 0; y < 400; y += 2)
    for (let x = 0; x < 600; x += 2)
      if (data[(y * 600 + x) * 4 + 3] > 128) hits.push([x, y]);
  const k = width / 600;
  return fill(n, () => {
    const [x, y] = hits[(Math.random() * hits.length) | 0] || [300, 200];
    return [(x - 300 + rand(1)) * k, (200 - y + rand(1)) * k, rand(depth)];
  });
}

const word = (text, size) => (g) => {
  g.font = `800 ${size}px "Bricolage Grotesque", sans-serif`;
  g.fillText(text, 300, 200);
};

const bag = (g) => {
  g.lineWidth = 22;
  g.lineJoin = "round";
  g.beginPath();
  g.moveTo(175, 140);
  g.lineTo(425, 140);
  g.lineTo(455, 370);
  g.lineTo(145, 370);
  g.closePath();
  g.stroke();
  g.beginPath();
  g.arc(300, 140, 70, Math.PI, 0);
  g.stroke();
  g.font = '800 130px "Bricolage Grotesque", sans-serif';
  g.fillText("S", 300, 260);
};

function shapes(n) {
  const galaxy = fill(n, (i, t) => {
    const r = 1.2 + Math.pow(Math.random(), 1.6) * 6.5;
    const a = (i % 4) * (Math.PI / 2) + r * 0.85 + rand(0.35);
    return [Math.cos(a) * r, rand(0.5) * (1 - r / 9), Math.sin(a) * r];
  });
  const sphere = fill(n, (i, t) => {
    const y = 1 - 2 * t;
    const r = Math.sqrt(1 - y * y);
    const a = i * 2.39996;
    const s = i % 9 === 0 ? 4.1 : 3;
    return [Math.cos(a) * r * s, y * s, Math.sin(a) * r * s];
  });
  const tunnel = fill(n, (i) => {
    const ring = i % 26;
    const a = Math.random() * Math.PI * 2;
    const r = 5.4 + rand(0.12);
    return [Math.cos(a) * r, Math.sin(a) * r * 0.7, 6 - ring * 1.3];
  });
  const helix = fill(n, (i, t) => {
    const y = (t - 0.5) * 11;
    const a = y * 1.5 + (i % 2) * Math.PI;
    if (i % 7 === 0) {
      const k = rand(1);
      const step = Math.round(y * 3) / 3;
      return [Math.cos(step * 1.5) * 1.8 * k, step, Math.sin(step * 1.5) * 1.8 * k];
    }
    return [Math.cos(a) * 1.8 + rand(0.12), y, Math.sin(a) * 1.8 + rand(0.12)];
  });
  // hero, about, experience, work, apps, skills, contact
  return [
    galaxy,
    sphere,
    sampled(n, 9, word("</>", 230), 0.5),
    tunnel,
    sampled(n, 8, bag),
    helix,
    sampled(n, 12, word("SAY HI", 160)),
  ];
}

const ANCHORS = [".hero", "#about", "#experience", "#work", "#apps", "#skills", "#contact"];

// where each shape sits: x and y as a share of the screen, size, brightness, spin
const LOOK = [
  { x: 0, y: -0.02, s: 1, a: 0.85, tilt: 0.45, spin: 0.09 },
  { x: 0.3, y: 0, s: 0.95, a: 0.5, tilt: 0.2, spin: 0.16 },
  { x: 0.24, y: 0.02, s: 0.8, a: 0.5, tilt: 0, spin: 0 },
  { x: 0, y: 0, s: 1.15, a: 0.45, tilt: 0, spin: 0 },
  { x: 0.36, y: 0.3, s: 0.55, a: 0.7, tilt: 0, spin: 0 },
  { x: 0.42, y: 0, s: 0.85, a: 0.24, tilt: 0.1, spin: 0.5 },
  { x: 0, y: 0.3, s: 0.8, a: 0.65, tilt: 0, spin: 0 },
];

const vertex = `
  attribute vec3 target;
  attribute float seed;
  uniform float uMix, uTime, uSize, uRush;
  uniform vec2 uMouse;
  uniform float uAspect, uBirth, uShockAge;
  uniform vec2 uShock;
  varying float vSeed;
  void main() {
    vSeed = seed;
    float t = clamp(uMix * 1.5 - seed * 0.5, 0.0, 1.0);
    t = t * t * (3.0 - 2.0 * t);
    vec3 p = mix(position, target, t);
    // burst outwards in mid-flight
    float arc = sin(t * 3.14159);
    p += vec3(sin(seed * 91.0), cos(seed * 47.0), sin(seed * 23.0)) * arc * 2.6;
    p += vec3(sin(uTime * 0.7 + seed * 40.0), cos(uTime * 0.6 + seed * 70.0), 0.0) * 0.035;
    // big bang: everything flies out of one point on load
    float born = clamp(uBirth * 1.6 - seed * 0.6, 0.0, 1.0);
    born = 1.0 - pow(1.0 - born, 4.0);
    float twist = (1.0 - born) * 5.0;
    p.xz = mat2(cos(twist), -sin(twist), sin(twist), cos(twist)) * p.xz;
    p *= born;
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;
    // the pointer pushes particles away
    vec2 d = gl_Position.xy / gl_Position.w - uMouse;
    d.x *= uAspect;
    float near = smoothstep(0.34, 0.0, length(d));
    gl_Position.xy += normalize(d + 0.0001) * near * 0.14 * gl_Position.w;
    // a click sends a ring through the field
    vec2 sd = gl_Position.xy / gl_Position.w - uShock;
    sd.x *= uAspect;
    float ring = exp(-pow((length(sd) - uShockAge * 1.8) * 7.0, 2.0)) * max(0.0, 1.0 - uShockAge);
    gl_Position.xy += normalize(sd + 0.0001) * ring * 0.16 * gl_Position.w;
    near = max(near, ring);
    gl_PointSize = 2.4 * uSize * (0.6 + seed * 1.1) * (1.0 + uRush + near) / -mv.z;
  }
`;

const fragment = `
  uniform float uAlpha;
  varying float vSeed;
  void main() {
    float d = length(gl_PointCoord - 0.5);
    if (d > 0.5) discard;
    vec3 blue = vec3(0.45, 0.57, 1.0);
    vec3 white = vec3(0.95, 0.96, 1.0);
    vec3 color = mix(blue, white, step(0.82, vSeed));
    float core = smoothstep(0.21, 0.03, d);
    float glow = pow(1.0 - d * 2.0, 2.5) * 0.22;
    gl_FragColor = vec4(color, (core + glow) * uAlpha);
  }
`;

export default function Universe() {
  const host = useRef(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: false });
    } catch {
      return; // no WebGL: the page works without the particles
    }
    const el = host.current;
    const phone = window.innerWidth < 760;
    const n = phone ? 6500 : 16000;
    const dpr = Math.min(window.devicePixelRatio, 1.75);
    renderer.setPixelRatio(dpr);
    el.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(50, 1, 0.1, 100);
    camera.position.z = 12;

    const uniforms = {
      uMix: { value: 0 },
      uTime: { value: 0 },
      uSize: { value: 30 * dpr },
      uRush: { value: 0 },
      uAlpha: { value: 0 },
      uMouse: { value: new THREE.Vector2(9, 9) },
      uAspect: { value: 1 },
      uBirth: { value: 0 },
      uShock: { value: new THREE.Vector2(9, 9) },
      uShockAge: { value: 2 },
    };
    const material = new THREE.ShaderMaterial({
      uniforms,
      vertexShader: vertex,
      fragmentShader: fragment,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });

    const geometry = new THREE.BufferGeometry();
    const from = new THREE.BufferAttribute(new Float32Array(n * 3), 3);
    const to = new THREE.BufferAttribute(new Float32Array(n * 3), 3);
    geometry.setAttribute("position", from);
    geometry.setAttribute("target", to);
    geometry.setAttribute(
      "seed",
      new THREE.BufferAttribute(Float32Array.from({ length: n }, Math.random), 1)
    );
    const points = new THREE.Points(geometry, material);
    points.frustumCulled = false;
    scene.add(points);

    // far stars that stream towards you as you scroll
    const starCount = phone ? 500 : 1400;
    const starPos = new Float32Array(starCount * 6);
    for (let i = 0; i < starCount; i++) {
      const x = rand(30);
      const y = rand(20);
      const z = rand(20);
      starPos.set([x, y, z, x, y, z - 0.07], i * 6);
    }
    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute("position", new THREE.BufferAttribute(starPos, 3));
    const starMat = new THREE.LineBasicMaterial({ color: 0xaab8ff, transparent: true, opacity: 0.7 });
    const stars = [new THREE.LineSegments(starGeo, starMat), new THREE.LineSegments(starGeo, starMat)];
    scene.add(...stars);
    let warp = 0;

    let halfW = 1;
    let halfH = 1;
    const size = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      renderer.setSize(w, h);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      halfH = Math.tan(THREE.MathUtils.degToRad(25)) * camera.position.z;
      halfW = halfH * camera.aspect;
      uniforms.uAspect.value = camera.aspect;
    };
    size();

    const pointer = { x: 9, y: 9 };
    const move = (e) => {
      pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.y = 1 - (e.clientY / window.innerHeight) * 2;
    };
    const away = () => (pointer.x = pointer.y = 9);
    const click = (e) => {
      uniforms.uShock.value.set((e.clientX / window.innerWidth) * 2 - 1, 1 - (e.clientY / window.innerHeight) * 2);
      uniforms.uShockAge.value = 0;
    };
    window.addEventListener("pointerdown", click);
    window.addEventListener("resize", size);
    window.addEventListener("pointermove", move);
    document.addEventListener("pointerleave", away);

    let frame = 0;
    let dead = false;
    let lastY = window.scrollY;
    let shown = 0;
    let loaded = -1;
    let before = performance.now();

    const start = (all) => {
      const sections = ANCHORS.map((q) => document.querySelector(q));
      const load = (i) => {
        from.array.set(all[i]);
        to.array.set(all[Math.min(i + 1, all.length - 1)]);
        from.needsUpdate = to.needsUpdate = true;
        loaded = i;
      };
      const tick = () => {
        frame = requestAnimationFrame(tick);
        const now = performance.now();
        const dt = Math.min((now - before) / 1000, 0.05);
        before = now;
        const h = window.innerHeight;
        const goal = sections.reduce(
          (sum, s, i) => (i && s ? sum + clamp((h * 0.92 - s.getBoundingClientRect().top) / (h * 0.7)) : sum),
          0
        );
        shown += (goal - shown) * Math.min(1, dt * 5);
        const i = Math.min(Math.floor(shown), all.length - 2);
        const f = clamp(shown - i);
        if (i !== loaded) load(i);

        const a = LOOK[i];
        const b = LOOK[i + 1];
        const mix = (k) => a[k] + (b[k] - a[k]) * f;
        const time = (uniforms.uTime.value += dt);
        const wide = Math.min(1, halfW / 7.5);
        const narrow = camera.aspect < 0.9;

        points.position.set(narrow ? 0 : mix("x") * halfW, mix("y") * halfH, 0);
        points.scale.setScalar(mix("s") * Math.max(wide, 0.42));
        points.rotation.x = mix("tilt") + (pointer.y > 1 ? 0 : -pointer.y * 0.12);
        // shapes with no spin only sway, so words and icons stay readable
        const sway = Math.sin(time * 0.5) * 0.28;
        const turn = (look) => (look.spin ? Math.sin(time * look.spin) * Math.PI : sway);
        points.rotation.y = turn(a) * (1 - f) + turn(b) * f + (pointer.x > 1 ? 0 : pointer.x * 0.16);

        const speed = Math.abs(window.scrollY - lastY);
        lastY = window.scrollY;
        uniforms.uRush.value += (Math.min(speed / 60, 1.2) - uniforms.uRush.value) * 0.1;
        uniforms.uMix.value = f;
        uniforms.uBirth.value = Math.min(1, uniforms.uBirth.value + dt / 2.8);
        uniforms.uShockAge.value = Math.min(2, uniforms.uShockAge.value + dt * 0.9);
        warp += (Math.min(speed * 0.03, 1.6) - warp) * 0.12;
        for (let k = 0; k < starCount; k++) starPos[k * 6 + 5] = starPos[k * 6 + 2] - 0.07 - warp;
        starGeo.attributes.position.needsUpdate = true;
        // dimmer while flying between shapes, so text stays readable
        const alpha = mix("a") * (narrow && i > 0 && i < 5 ? 0.55 : 1) * (1 - 0.5 * Math.sin(Math.PI * f));
        uniforms.uAlpha.value += (alpha - uniforms.uAlpha.value) * 0.04;
        uniforms.uMouse.value.set(pointer.x, pointer.y);

        const depth = time * 0.6 + window.scrollY * 0.006;
        stars.forEach((s, k) => (s.position.z = ((depth + k * 20) % 40) - 30));

        renderer.render(scene, camera);
      };
      tick();
    };

    // wait for the display font so the words are drawn with it
    document.fonts.load('800 100px "Bricolage Grotesque"').finally(() => {
      if (!dead) start(shapes(n));
    });

    return () => {
      dead = true;
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", size);
      window.removeEventListener("pointerdown", click);
      window.removeEventListener("pointermove", move);
      document.removeEventListener("pointerleave", away);
      [geometry, material, starGeo, starMat, renderer].forEach((o) => o.dispose());
      renderer.domElement.remove();
    };
  }, []);

  return <div className="universe" ref={host} aria-hidden="true" />;
}
