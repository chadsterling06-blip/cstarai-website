// CSTAR hero scene: an iridescent star in a warm sunset sky, surrounded by floating glossy shapes
// and drifting glitter. Pure eye candy: move the mouse to parallax, click to burst, scroll to scatter.
// Source file. Bundled to assets/hero3d.js by `npm run build` (esbuild). Edit here, then rebuild.
import {
  WebGLRenderer, Scene, PerspectiveCamera, Shape, ExtrudeGeometry, MeshPhysicalMaterial, Mesh,
  Group, PMREMGenerator, PointLight, AmbientLight, DirectionalLight, BufferGeometry, BufferAttribute,
  Points, ShaderMaterial, AdditiveBlending, Color, TorusGeometry, SphereGeometry, TorusKnotGeometry,
  IcosahedronGeometry, CapsuleGeometry, ConeGeometry, OctahedronGeometry, BoxGeometry,
  Vector2, Vector3, ACESFilmicToneMapping, SRGBColorSpace, MathUtils
} from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

const PAL = {
  forge: '#FF6A1A', coral: '#FF5A3C', peach: '#FF9A5C', cream: '#FFE3C4',
  lilac: '#8F6BFF', sky: '#3FB6FF', sun: '#FFB81F', mint: '#2FD3A5', pink: '#FF5C9E'
};

export function mountHero(canvas, opts = {}) {
  const reduced = !!opts.reduced;
  let renderer;
  try {
    renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
  } catch (e) { return null; }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.toneMapping = ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.1;
  renderer.outputColorSpace = SRGBColorSpace;

  const scene = new Scene();
  const pmrem = new PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;

  const camera = new PerspectiveCamera(35, 1, 0.1, 100);
  camera.position.set(0, 0, 10);

  // ---- the star ----
  const star = new Group();
  scene.add(star);
  const shape = new Shape();
  const R = 1.5, r = 0.64;
  for (let i = 0; i < 10; i++) {
    const a = Math.PI / 2 + i * Math.PI / 5;
    const rad = i % 2 === 0 ? R : r;
    i === 0 ? shape.moveTo(Math.cos(a) * rad, Math.sin(a) * rad) : shape.lineTo(Math.cos(a) * rad, Math.sin(a) * rad);
  }
  shape.closePath();
  const geo = new ExtrudeGeometry(shape, { depth: 0.46, bevelEnabled: true, bevelThickness: 0.18, bevelSize: 0.12, bevelSegments: 8, curveSegments: 4 });
  geo.center();
  const starMat = new MeshPhysicalMaterial({
    color: new Color(PAL.forge), metalness: 0.55, roughness: 0.16, clearcoat: 1, clearcoatRoughness: 0.08,
    iridescence: 1, iridescenceIOR: 1.45, iridescenceThicknessRange: [180, 620],
    emissive: new Color('#4a1400'), emissiveIntensity: 0.35
  });
  star.add(new Mesh(geo, starMat));

  // ---- floating shapes ----
  const glossy = (hex, extra = {}) => new MeshPhysicalMaterial({ color: new Color(hex), roughness: 0.32, metalness: 0, clearcoat: 0.8, clearcoatRoughness: 0.15, envMapIntensity: 0.45, ...extra });
  const defs = [
    [new SphereGeometry(0.55, 48, 48), glossy(PAL.coral), [-3.6, 1.6, -1.2]],
    [new TorusGeometry(0.5, 0.2, 32, 80), glossy(PAL.peach), [3.4, 1.9, -0.6]],
    [new TorusKnotGeometry(0.36, 0.13, 140, 20), glossy(PAL.lilac, { iridescence: 0.8 }), [3.7, -1.6, -0.8]],
    [new IcosahedronGeometry(0.5, 0), glossy(PAL.sky, { flatShading: true }), [-3.3, -1.8, -0.4]],
    [new CapsuleGeometry(0.22, 0.6, 8, 24), glossy(PAL.sun), [-1.9, 2.7, -2.2]],
    [new ConeGeometry(0.38, 0.8, 40), glossy(PAL.mint), [1.8, -2.7, -1.6]],
    [new SphereGeometry(0.34, 48, 48), glossy(PAL.cream, { transmission: 0.9, thickness: 0.8, roughness: 0.05, ior: 1.4 }), [1.4, 2.5, 0.6]],
    [new OctahedronGeometry(0.42, 0), glossy(PAL.pink, { metalness: 0.4 }), [-1.4, -2.6, 0.3]],
    [new BoxGeometry(0.6, 0.6, 0.6), glossy(PAL.peach, { metalness: 0.3 }), [5.2, 0.2, -2.6]],
    [new SphereGeometry(0.26, 32, 32), glossy(PAL.sun, { metalness: 0.9, roughness: 0.15 }), [-5.1, 0.1, -2.0]],
    [new TorusGeometry(0.32, 0.12, 24, 60), glossy(PAL.mint), [-4.6, 2.9, -3.4]],
    [new IcosahedronGeometry(0.3, 1), glossy(PAL.lilac), [4.8, 3.0, -3.0]]
  ];
  const floaters = defs.map(([g, m, p], i) => {
    const mesh = new Mesh(g, m);
    mesh.position.set(...p);
    scene.add(mesh);
    return { mesh, home: new Vector3(...p), vel: new Vector3(), off: new Vector3(), spin: new Vector3(Math.random() - 0.5, Math.random() - 0.5, Math.random() - 0.5).multiplyScalar(0.9), phase: i * 1.7, depth: 1 + (p[2] + 4) * 0.25 };
  });

  // ---- lights: warm key, pink rim, cool fill for contrast ----
  scene.add(new AmbientLight(0xffffff, 0.25));
  const key = new DirectionalLight(0xfff0e0, 1.6); key.position.set(3, 5, 6); scene.add(key);
  const rim = new PointLight(0xff8fb8, 40, 14, 2); rim.position.set(-4, 2.5, -1); scene.add(rim);
  const fill = new PointLight(0x7fd1ff, 22, 14, 2); fill.position.set(4, -2, 2); scene.add(fill);
  const glow = new PointLight(0xff6a1a, 30, 10, 2); glow.position.set(0, -1.5, 3); scene.add(glow);

  // ---- glitter ----
  const N = window.innerWidth < 720 ? 500 : 1100;
  const pos = new Float32Array(N * 3), vel = new Float32Array(N * 3), life = new Float32Array(N), seed = new Float32Array(N);
  const spawn = (i, burst) => {
    const p = i * 3;
    if (burst) {
      pos[p] = burst.x; pos[p + 1] = burst.y; pos[p + 2] = burst.z;
      const a = Math.random() * Math.PI * 2, s = 0.03 + Math.random() * 0.07;
      vel[p] = Math.cos(a) * s; vel[p + 1] = Math.sin(a) * s; vel[p + 2] = (Math.random() - 0.5) * 0.05;
    } else {
      pos[p] = (Math.random() - 0.5) * 16; pos[p + 1] = -5 - Math.random() * 2; pos[p + 2] = (Math.random() - 0.5) * 6 - 1;
      vel[p] = (Math.random() - 0.5) * 0.004; vel[p + 1] = 0.006 + Math.random() * 0.014; vel[p + 2] = 0;
    }
    life[i] = 1; seed[i] = Math.random();
  };
  for (let i = 0; i < N; i++) { spawn(i); pos[i * 3 + 1] = (Math.random() - 0.5) * 11; }
  const sg = new BufferGeometry();
  sg.setAttribute('position', new BufferAttribute(pos, 3));
  sg.setAttribute('life', new BufferAttribute(life, 1));
  sg.setAttribute('seed', new BufferAttribute(seed, 1));
  const sparkMat = new ShaderMaterial({
    transparent: true, depthWrite: false, blending: AdditiveBlending,
    uniforms: { uPR: { value: renderer.getPixelRatio() }, uA: { value: new Color(PAL.peach) }, uB: { value: new Color(PAL.pink) }, uC: { value: new Color(PAL.sun) } },
    vertexShader: `attribute float life; attribute float seed; varying float vL; varying float vS; uniform float uPR;
      void main(){ vL=life; vS=seed; vec4 mv=modelViewMatrix*vec4(position,1.0); gl_Position=projectionMatrix*mv;
      gl_PointSize=(2.0+seed*6.0)*uPR*(7.0/-mv.z)*life; }`,
    fragmentShader: `varying float vL; varying float vS; uniform vec3 uA; uniform vec3 uB; uniform vec3 uC;
      void main(){ float d=length(gl_PointCoord-0.5); if(d>0.5) discard; float a=smoothstep(0.5,0.0,d)*vL*0.9;
      vec3 c = vS<0.33?uA:(vS<0.66?uB:uC); gl_FragColor=vec4(c,a); }`
  });
  scene.add(new Points(sg, sparkMat));

  // ---- input ----
  const mouse = new Vector2(), target = new Vector2();
  const worldAt = (nx, ny) => {
    const v = new Vector3(nx, ny, 0.5).unproject(camera).sub(camera.position).normalize();
    return camera.position.clone().add(v.multiplyScalar(-camera.position.z / v.z));
  };
  let mouseWorld = null;
  const onMove = (e) => {
    const rect = canvas.getBoundingClientRect();
    if (e.clientY > rect.bottom) return;
    target.set(((e.clientX - rect.left) / rect.width) * 2 - 1, -((e.clientY - rect.top) / rect.height) * 2 + 1);
    mouseWorld = worldAt(target.x, target.y);
  };
  window.addEventListener('pointermove', onMove, { passive: true });
  let burstQueue = 0, burstAt = null, spinKick = 0;
  canvas.parentElement.addEventListener('pointerdown', (e) => {
    if (e.target.closest('a,button')) return;
    onMove(e);
    if (!mouseWorld) return;
    burstAt = mouseWorld.clone(); burstQueue = 120; spinKick = 1;
    floaters.forEach((f) => {
      const d = f.mesh.position.clone().sub(burstAt); const len = Math.max(0.6, d.length());
      f.vel.add(d.normalize().multiplyScalar(0.9 / len));
    });
  });

  // ---- size ----
  let sizeK = 1;
  const resize = () => {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.position.z = w < 720 ? 15 : w < 1100 ? 12 : 10;
    sizeK = w < 720 ? 0.95 : 1.15;
    star.userData.baseY = w < 720 ? 1.2 : 0.15;
    camera.updateProjectionMatrix();
  };
  resize();
  window.addEventListener('resize', resize);

  // ---- loop ----
  let visible = true, raf = 0, t0 = performance.now(), intro = 0;
  const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible && !raf && !reduced) raf = requestAnimationFrame(tick); });
  io.observe(canvas);

  function frame(t) {
    const time = (t - t0) / 1000;
    intro = Math.min(1, intro + 0.01);
    const ease = 1 - Math.pow(1 - intro, 3);
    mouse.lerp(target, 0.06);
    const scroll = Math.min(1, window.scrollY / (window.innerHeight || 1));
    spinKick *= 0.96;

    star.scale.setScalar(MathUtils.lerp(0.1, 1, ease) * sizeK * (1 - scroll * 0.3));
    star.rotation.y = Math.sin(time * 0.55) * 0.5 + mouse.x * 0.7 + scroll * 2.4 + (1 - ease) * Math.PI * 2 + spinKick * 6;
    star.rotation.x = -mouse.y * 0.45 + Math.sin(time * 0.7) * 0.08;
    star.position.y = (star.userData.baseY || 0) + Math.sin(time * 0.9) * 0.08;
    starMat.iridescenceThicknessRange = [180 + Math.sin(time * 0.6) * 80, 620 + Math.cos(time * 0.5) * 140];

    floaters.forEach((f, i) => {
      f.vel.multiplyScalar(0.94);
      f.off.add(f.vel); f.off.multiplyScalar(0.985);
      const bob = Math.sin(time * 0.8 + f.phase) * 0.18;
      const scatter = 1 + scroll * 0.9;
      f.mesh.position.set(
        f.home.x * scatter + f.off.x + mouse.x * 0.35 * f.depth,
        f.home.y * scatter + f.off.y + bob + mouse.y * 0.25 * f.depth,
        f.home.z + f.off.z
      );
      f.mesh.rotation.x += f.spin.x * 0.012 * (1 + spinKick * 8);
      f.mesh.rotation.y += f.spin.y * 0.012 * (1 + spinKick * 8);
      f.mesh.scale.setScalar(MathUtils.clamp(ease * 1.4 - i * 0.03, 0, 1));
    });
    glow.intensity = 26 + Math.sin(time * 2.3) * 5;
    rim.position.x = -4 + Math.sin(time * 0.4) * 1.5;

    const local = mouseWorld;
    for (let i = 0; i < N; i++) {
      const p = i * 3;
      vel[p] += Math.sin(time * 1.3 + seed[i] * 20) * 0.0003;
      if (local) {
        const dx = pos[p] - local.x, dy = pos[p + 1] - local.y, d2 = dx * dx + dy * dy;
        if (d2 < 2.5) { const f = 0.003 / (d2 + 0.15); vel[p] += dx * f; vel[p + 1] += dy * f; }
      }
      vel[p] *= 0.985; vel[p + 2] *= 0.985;
      pos[p] += vel[p]; pos[p + 1] += vel[p + 1]; pos[p + 2] += vel[p + 2];
      life[i] -= 0.0014 + seed[i] * 0.002;
      if (burstQueue > 0 && seed[i] > 0.55) { spawn(i, burstAt); burstQueue--; continue; }
      if (life[i] <= 0 || pos[p + 1] > 6.5) spawn(i);
    }
    sg.attributes.position.needsUpdate = true;
    sg.attributes.life.needsUpdate = true;
    renderer.render(scene, camera);
  }
  function tick(t) {
    raf = 0;
    if (!visible) return;
    frame(t);
    raf = requestAnimationFrame(tick);
  }
  if (reduced) { intro = 1; frame(t0 + 4000); }
  else raf = requestAnimationFrame(tick);
  canvas.classList.add('is-live');
  return { renderer };
}

// ---------------------------------------------------------------------------
// Page backdrop: the hero's small floating shapes (no star) drifting behind the
// whole page. One fixed full-screen canvas; the camera travels with scroll, so
// shapes slide past at a slower, parallax speed and wrap around forever.
// It only renders once the hero is mostly scrolled away, so the two scenes
// never run at the same time.
export function mountBackdrop(canvas, opts = {}) {
  const reduced = !!opts.reduced;
  let renderer;
  try {
    renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'low-power' });
  } catch (e) { return null; }
  const small = window.innerWidth < 720;
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, small ? 1.5 : 1.75));
  renderer.toneMapping = ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.1;
  renderer.outputColorSpace = SRGBColorSpace;

  const scene = new Scene();
  const pmrem = new PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  const camera = new PerspectiveCamera(35, 1, 0.1, 100);
  camera.position.set(0, 0, 14);

  scene.add(new AmbientLight(0xffffff, 0.3));
  const key = new DirectionalLight(0xfff0e0, 1.5); key.position.set(3, 5, 6); scene.add(key);
  const rim = new PointLight(0xff8fb8, 30, 18, 2); rim.position.set(-5, 2, 2); scene.add(rim);
  const fill = new PointLight(0x7fd1ff, 18, 18, 2); fill.position.set(5, -2, 3); scene.add(fill);

  const mat = (hex, extra = {}) => new MeshPhysicalMaterial({ color: new Color(hex), roughness: 0.32, metalness: 0, clearcoat: 0.8, clearcoatRoughness: 0.15, envMapIntensity: 0.45, ...extra });
  const makers = [
    () => new SphereGeometry(0.4, 40, 40),
    () => new TorusGeometry(0.36, 0.14, 24, 64),
    () => new TorusKnotGeometry(0.26, 0.09, 120, 16),
    () => new IcosahedronGeometry(0.36, 0),
    () => new CapsuleGeometry(0.16, 0.42, 8, 20),
    () => new ConeGeometry(0.28, 0.6, 32),
    () => new OctahedronGeometry(0.32, 0),
    () => new BoxGeometry(0.42, 0.42, 0.42)
  ];
  const colors = [PAL.coral, PAL.peach, PAL.lilac, PAL.sky, PAL.sun, PAL.mint, PAL.pink, PAL.cream];

  // Shapes live in a vertical band SPAN units tall that repeats as you scroll.
  const SPAN = 26;
  const count = small ? 9 : 16;
  const items = [];
  for (let i = 0; i < count; i++) {
    const g = makers[i % makers.length]();
    const m = mat(colors[(i * 3) % colors.length], i % 5 === 0 ? { metalness: 0.5, roughness: 0.2 } : {});
    const mesh = new Mesh(g, m);
    // keep shapes toward the edges so the middle column (where text sits) stays clear
    const side = i % 2 === 0 ? -1 : 1;
    const x = side * (small ? 1.6 + Math.random() * 1.4 : 3.2 + Math.random() * 3.2);
    const y = (i / count) * SPAN - SPAN / 2 + (Math.random() - 0.5) * 1.2;
    const z = -2.5 - Math.random() * 4.5;
    const s = 0.65 + Math.random() * 0.5;
    mesh.scale.setScalar(s);
    scene.add(mesh);
    items.push({ mesh, x, y, z, speed: 0.45 + (z + 7) * 0.1, phase: Math.random() * 6.28, spin: new Vector3(Math.random() - 0.5, Math.random() - 0.5, 0).multiplyScalar(0.6) });
  }

  const mouse = new Vector2(), target = new Vector2();
  window.addEventListener('pointermove', (e) => {
    target.set((e.clientX / window.innerWidth) * 2 - 1, -(e.clientY / window.innerHeight) * 2 + 1);
  }, { passive: true });

  const resize = () => {
    const w = window.innerWidth, h = window.innerHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  };
  resize();
  window.addEventListener('resize', resize);

  let raf = 0, t0 = performance.now(), fade = 0;
  const wrap = (v) => ((v % SPAN) + SPAN * 1.5) % SPAN - SPAN / 2;

  function frame(t) {
    const time = (t - t0) / 1000;
    mouse.lerp(target, 0.05);
    const vh = window.innerHeight || 1;
    const sy = window.scrollY / vh;            // scroll in screen heights
    // fade the layer in as the hero leaves
    const want = MathUtils.clamp((sy - 0.45) / 0.4, 0, 1) * 0.55;
    fade += (want - fade) * 0.08;
    canvas.style.opacity = fade.toFixed(3);
    items.forEach((it) => {
      const y = wrap(it.y + sy * 4.2 * it.speed);
      it.mesh.position.set(it.x + mouse.x * 0.3 * it.speed, y + Math.sin(time * 0.7 + it.phase) * 0.15, it.z);
      it.mesh.rotation.x += it.spin.x * 0.01;
      it.mesh.rotation.y += it.spin.y * 0.01;
    });
    camera.position.x = mouse.x * 0.25;
    camera.position.y = mouse.y * 0.15;
    renderer.render(scene, camera);
  }
  function tick(t) {
    raf = requestAnimationFrame(tick);
    if (document.hidden) return;
    // the hero scene owns the first screen; skip work while it's in view
    if (window.scrollY < window.innerHeight * 0.4 && fade < 0.01) { canvas.style.opacity = '0'; return; }
    frame(t);
  }
  if (reduced) {
    // static: one frame, shown at full strength, redrawn only on resize
    fade = 0.55; canvas.style.opacity = '0.55';
    const once = () => { items.forEach((it) => it.mesh.position.set(it.x, it.y, it.z)); renderer.render(scene, camera); };
    once(); window.addEventListener('resize', once);
  } else {
    raf = requestAnimationFrame(tick);
  }
  return { renderer };
}
