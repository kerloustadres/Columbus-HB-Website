"use client";

import { useEffect, useRef, useState } from "react";

/*
 * Hero 3D scene: a small Columbus street at dusk on a floating block of land. The windows light
 * up one by one, the main house gets a SOLD sign, and the view drifts with the mouse.
 *
 * Speed: the headline is the page's Largest Contentful Paint, so three.js is only downloaded once
 * the browser is idle after the first paint. The box keeps its size before and after loading, so
 * nothing shifts. The loop stops while the hero is off screen or the tab is hidden. Visitors who
 * ask for reduced motion get one still frame. If WebGL is missing the box stays empty.
 */
export default function HeroScene() {
  const mountRef = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);
  const [dragged, setDragged] = useState(false);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;
    let cleanup: (() => void) | undefined;
    let cancelled = false;

    const start = async () => {
      try {
        const THREE = await import("three");
        const { RoundedBoxGeometry } = await import("three/examples/jsm/geometries/RoundedBoxGeometry.js");
        if (cancelled) return;

        type Obj = InstanceType<typeof THREE.Object3D>;
        type Mesh = InstanceType<typeof THREE.Mesh>;
        type StdMat = InstanceType<typeof THREE.MeshStandardMaterial>;

        const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        const finePointer = window.matchMedia("(pointer: fine)").matches;

        const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
        const small = !finePointer || window.innerWidth < 760;
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, small ? 1.5 : 1.75));
        renderer.shadowMap.enabled = true;
        renderer.shadowMap.type = THREE.PCFSoftShadowMap;
        renderer.outputColorSpace = THREE.SRGBColorSpace;
        renderer.toneMapping = THREE.ACESFilmicToneMapping;
        renderer.toneMappingExposure = 1.05;
        renderer.domElement.className = "hero__canvas";
        // Without a graphics chip, WebGL is drawn on the CPU (SwiftShader, llvmpipe). A constant
        // animation there would hog the phone, so those devices get one still frame that still
        // turns when dragged.
        const gl = renderer.getContext();
        const dbg = gl.getExtension("WEBGL_debug_renderer_info");
        const gpu = String(dbg ? gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL) : gl.getParameter(gl.RENDERER));
        const still = reduceMotion || /swiftshader|llvmpipe|softpipe|software|basic render/i.test(gpu);
        mount.appendChild(renderer.domElement);

        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 200);
        const target = new THREE.Vector3(0, 0.4, 0.2);

        // Dusk light: cool sky, a moon from behind, a warm low key light from the front
        scene.add(new THREE.HemisphereLight(0x7d9fd6, 0x0a111d, 1.15));
        const moon = new THREE.DirectionalLight(0xbcd2ff, 1.5);
        moon.position.set(-7, 11, -5);
        moon.castShadow = true;
        moon.shadow.mapSize.set(small ? 512 : 1024, small ? 512 : 1024);
        Object.assign(moon.shadow.camera, { left: -9, right: 9, top: 9, bottom: -9, near: 1, far: 40 });
        moon.shadow.radius = 5;
        moon.shadow.bias = -0.0006;
        scene.add(moon);
        const warm = new THREE.DirectionalLight(0xffc58a, 0.9);
        warm.position.set(8, 4, 10);
        scene.add(warm);

        const mats: StdMat[] = [];
        const mat = (color: number, extra: Record<string, unknown> = {}) => {
          const m = new THREE.MeshStandardMaterial({ color, roughness: 0.9, metalness: 0, flatShading: true, ...extra });
          mats.push(m);
          return m;
        };
        const put = (mesh: Mesh, parent: Obj, x = 0, y = 0, z = 0, shadow = true) => {
          mesh.position.set(x, y, z);
          mesh.castShadow = shadow;
          mesh.receiveShadow = true;
          parent.add(mesh);
          return mesh;
        };
        const boxGeo = new THREE.BoxGeometry(1, 1, 1);
        const box = (w: number, h: number, d: number, m: StdMat, parent: Obj, x: number, y: number, z: number, shadow = true) => {
          const mesh = put(new THREE.Mesh(boxGeo, m), parent, x, y, z, shadow);
          mesh.scale.set(w, h, d);
          return mesh;
        };

        const world = new THREE.Group();
        scene.add(world);

        // Floating block of land
        const grass = new THREE.Mesh(new RoundedBoxGeometry(11.6, 0.5, 9.4, 4, 0.22), mat(0x2d6b59));
        put(grass, world, 0, -0.25, 0, false);
        const soil = new THREE.Mesh(new RoundedBoxGeometry(11.1, 1.3, 8.9, 4, 0.3), mat(0x16243d));
        put(soil, world, 0, -1.0, 0, false);
        // Road with a dashed center line, and a sidewalk
        box(11.6, 0.04, 1.6, mat(0x1b2536, { roughness: 1 }), world, 0, 0.02, 2.55, false);
        const dash = mat(0xe8e2cf);
        for (let x = -5; x <= 5; x += 1.25) box(0.55, 0.045, 0.08, dash, world, x, 0.03, 2.55, false);
        box(11.6, 0.08, 0.55, mat(0x8e9aab), world, 0, 0.04, 1.47, false);
        box(11.6, 0.08, 0.45, mat(0x8e9aab), world, 0, 0.04, 3.6, false);

        // Windows: each gets its own material so they can switch on one by one
        const windows: { m: StdMat; on: number; at: number }[] = [];
        const glassOff = 0x1d2a40;
        const windowAt = (parent: Obj, x: number, y: number, z: number, w: number, h: number, side = false) => {
          const m = new THREE.MeshStandardMaterial({ color: glassOff, emissive: 0xffc86b, emissiveIntensity: 0, roughness: 0.3 });
          mats.push(m);
          const frame = box(side ? 0.06 : w + 0.12, h + 0.12, side ? w + 0.12 : 0.06, mat(0xf3eee4), parent, x, y, z, false);
          frame.castShadow = false;
          const pane = box(side ? 0.08 : w, h, side ? w : 0.08, m, parent, x, y, z, false);
          pane.castShadow = false;
          windows.push({ m, on: 0.6 + Math.random() * 0.9, at: 0 });
        };

        // Gable roof: triangular prism
        const roofGeo = (w: number, d: number, h: number) => {
          const s = new THREE.Shape();
          s.moveTo(-w / 2 - 0.18, 0);
          s.lineTo(w / 2 + 0.18, 0);
          s.lineTo(0, h);
          s.closePath();
          const g = new THREE.ExtrudeGeometry(s, { depth: d + 0.35, bevelEnabled: false });
          g.translate(0, 0, -(d + 0.35) / 2);
          return g;
        };

        type HouseOpts = { x: number; z: number; w: number; d: number; h: number; roofH: number; wall: number; roof: number; door: number; floors?: number; chimney?: boolean };
        const house = (o: HouseOpts) => {
          const g = new THREE.Group();
          box(o.w, o.h, o.d, mat(o.wall), g, 0, o.h / 2 + 0.08, 0);
          box(o.w + 0.12, 0.16, o.d + 0.12, mat(0x9aa3ad), g, 0, 0.08, 0); // foundation
          put(new THREE.Mesh(roofGeo(o.w, o.d, o.roofH), mat(o.roof, { roughness: 0.75 })), g, 0, o.h + 0.08, 0);
          if (o.chimney) box(0.38, 0.9, 0.38, mat(0x8a4f3d), g, o.w * 0.25, o.h + 0.5 + o.roofH * 0.4, -o.d * 0.15);
          const front = o.d / 2 + 0.03;
          // Door, step and porch light
          box(0.5, 0.95, 0.06, mat(o.door), g, 0, 0.6, front);
          box(0.9, 0.08, 0.35, mat(0xb4bcc6), g, 0, 0.12, front + 0.18);
          const floors = o.floors ?? 1;
          const fh = o.h / floors;
          for (let f = 0; f < floors; f++) {
            const y = f * fh + fh * 0.58 + 0.08;
            const xs = f === 0 ? [-o.w * 0.3, o.w * 0.3] : [-o.w * 0.3, 0, o.w * 0.3];
            for (const x of xs) windowAt(g, x, y, front + 0.01, 0.42, 0.42);
            windowAt(g, o.w / 2 + 0.04, y, 0, 0.42, 0.42, true);
          }
          g.position.set(o.x, 0, o.z);
          world.add(g);
          return g;
        };

        house({ x: -4.15, z: -1.1, w: 2.1, d: 2.3, h: 1.35, roofH: 1.05, wall: 0xc4d3e2, roof: 0x24344f, door: 0x22725f });
        house({ x: -1.6, z: -1.35, w: 2.0, d: 2.2, h: 2.3, roofH: 0.95, wall: 0xe6d8bf, roof: 0x5b3a31, door: 0x16243d, floors: 2 });
        const main = house({ x: 1.15, z: -0.95, w: 2.9, d: 2.6, h: 1.65, roofH: 1.3, wall: 0xf6f2ea, roof: 0x16243d, door: 0x1a5091, chimney: true });
        house({ x: 4.15, z: -1.25, w: 2.0, d: 2.2, h: 1.4, roofH: 1.0, wall: 0xb9cbc1, roof: 0x2b3a55, door: 0x5b3a31 });
        // Light up the main house first, then the street
        windows.forEach((w, i) => (w.at = 0.45 + i * 0.07 + Math.random() * 0.12));

        // Trees
        const leafA = mat(0x3aa88d);
        const leafB = mat(0x2f8f78);
        const trunkM = mat(0x5e3f2b);
        const leafGeo = new THREE.IcosahedronGeometry(0.7, 0);
        const trunkGeo = new THREE.CylinderGeometry(0.08, 0.12, 0.7, 6);
        const tree = (x: number, z: number, s: number, alt = false) => {
          const t = new THREE.Group();
          put(new THREE.Mesh(trunkGeo, trunkM), t, 0, 0.35, 0);
          put(new THREE.Mesh(leafGeo, alt ? leafB : leafA), t, 0, 1.1, 0);
          const top = put(new THREE.Mesh(leafGeo, alt ? leafA : leafB), t, 0.1, 1.55, 0.05);
          top.scale.setScalar(0.62);
          t.position.set(x, 0, z);
          t.scale.setScalar(s);
          t.rotation.y = x * 1.7;
          world.add(t);
        };
        tree(-5.0, -3.6, 1.0);
        tree(-2.9, -3.7, 0.8, true);
        tree(0.0, -3.8, 1.1);
        tree(3.0, -3.6, 0.9, true);
        tree(5.1, -3.4, 1.05);
        tree(-5.0, 0.6, 0.7, true);
        tree(-3.0, 4.2, 0.75);
        tree(4.6, 4.2, 0.85, true);

        // Street lamps with real light
        const lamp = (x: number, z: number) => {
          box(0.07, 1.6, 0.07, mat(0x2b3a55), world, x, 0.8, z);
          const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.12, 12, 10), new THREE.MeshBasicMaterial({ color: 0xffe2a8 }));
          bulb.position.set(x, 1.65, z);
          world.add(bulb);
          const light = new THREE.PointLight(0xffc77a, 0, 5.5, 1.6);
          light.position.set(x, 1.55, z);
          world.add(light);
          return light;
        };
        const lamps = [lamp(-2.9, 1.3), lamp(3.0, 1.3)];

        // SOLD sign in the main house's front yard
        const c = document.createElement("canvas");
        c.width = 512;
        c.height = 256;
        const g2 = c.getContext("2d")!;
        g2.fillStyle = "#2f8f78";
        g2.fillRect(0, 0, 512, 256);
        g2.strokeStyle = "#ffffff";
        g2.lineWidth = 14;
        g2.strokeRect(16, 16, 480, 224);
        g2.fillStyle = "#ffffff";
        g2.font = "800 140px system-ui, -apple-system, Segoe UI, sans-serif";
        g2.textAlign = "center";
        g2.textBaseline = "middle";
        g2.fillText("SOLD", 256, 136);
        const tex = new THREE.CanvasTexture(c);
        tex.colorSpace = THREE.SRGBColorSpace;
        tex.anisotropy = 4;
        const face = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.6, emissive: 0xffffff, emissiveMap: tex, emissiveIntensity: 0.18 });
        mats.push(face);
        const edge = mat(0x22725f);
        const sign = new THREE.Group();
        box(0.07, 1.15, 0.07, mat(0xf3eee4), sign, -0.5, 0.58, 0);
        box(0.07, 1.15, 0.07, mat(0xf3eee4), sign, 0.5, 0.58, 0);
        const board = put(new THREE.Mesh(new THREE.BoxGeometry(1.25, 0.62, 0.06), [edge, edge, edge, edge, face, face]), sign, 0, 0.95, 0);
        board.castShadow = true;
        sign.position.set(main.position.x + 1.85, 0, 0.6);
        sign.rotation.y = -0.3;
        world.add(sign);

        // Stars
        const starCount = 260;
        const pos = new Float32Array(starCount * 3);
        for (let i = 0; i < starCount; i++) {
          const r = 22 + Math.random() * 10;
          const th = Math.random() * Math.PI * 2;
          const ph = Math.random() * Math.PI * 0.42;
          pos[i * 3] = r * Math.sin(ph) * Math.cos(th);
          pos[i * 3 + 1] = r * Math.cos(ph) - 4;
          pos[i * 3 + 2] = r * Math.sin(ph) * Math.sin(th) - 6;
        }
        const starGeo = new THREE.BufferGeometry();
        starGeo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
        const starMat = new THREE.PointsMaterial({ color: 0xcfe6ff, size: 0.09, transparent: true, opacity: 0.75, depthWrite: false });
        const stars = new THREE.Points(starGeo, starMat);
        scene.add(stars);

        // Camera framing follows the box size
        let baseDist = 25.5;
        const resize = () => {
          const w = mount.clientWidth;
          const h = mount.clientHeight;
          if (!w || !h) return;
          renderer.setSize(w, h, false);
          camera.aspect = w / h;
          baseDist = w / h < 1 ? 31 : 25.5;
          camera.updateProjectionMatrix();
        };
        resize();
        const ro = new ResizeObserver(resize);
        ro.observe(mount);

        // Mouse drift (desktop only)
        let mx = 0;
        let my = 0;
        const onMove = (e: PointerEvent) => {
          mx = (e.clientX / window.innerWidth) * 2 - 1;
          my = (e.clientY / window.innerHeight) * 2 - 1;
        };
        if (finePointer && !reduceMotion) window.addEventListener("pointermove", onMove, { passive: true });

        // Drag to turn: works with a finger or a mouse. The canvas uses touch-action: pan-y, so a
        // sideways swipe turns the street while an up/down swipe still scrolls the page.
        let spin = 0; // yaw added by dragging, kept after release
        let tilt = 0; // small pitch change, mouse only
        let vel = 0; // glide after release
        let dragId: number | null = null;
        let lastX = 0;
        let lastY = 0;
        let lastT = 0;
        const el = renderer.domElement;
        el.style.touchAction = "pan-y";
        el.style.cursor = "grab";
        const onDown = (e: PointerEvent) => {
          if (dragId !== null) return;
          dragId = e.pointerId;
          lastX = e.clientX;
          lastY = e.clientY;
          lastT = performance.now();
          vel = 0;
          el.style.cursor = "grabbing";
          if (e.pointerType === "mouse") el.setPointerCapture(e.pointerId);
          setDragged(true);
        };
        const onDrag = (e: PointerEvent) => {
          if (e.pointerId !== dragId) return;
          const now = performance.now();
          const dx = e.clientX - lastX;
          const dy = e.clientY - lastY;
          const w = Math.max(280, mount.clientWidth);
          const d = -(dx / w) * Math.PI * 1.4;
          spin += d;
          vel = d / Math.max(8, now - lastT);
          if (e.pointerType === "mouse") tilt = Math.min(0.32, Math.max(-0.28, tilt + (dy / w) * 1.2));
          lastX = e.clientX;
          lastY = e.clientY;
          lastT = now;
          if (still) {
            yaw = 0.62 + spin;
            pitch = 0.5 + tilt;
            frame(10);
          }
        };
        const onUp = (e: PointerEvent) => {
          if (e.pointerId !== dragId) return;
          dragId = null;
          el.style.cursor = "grab";
          if (performance.now() - lastT > 80) vel = 0;
        };
        el.addEventListener("pointerdown", onDown);
        el.addEventListener("pointermove", onDrag);
        el.addEventListener("pointerup", onUp);
        el.addEventListener("pointercancel", onUp);

        const clock = new THREE.Clock();
        let yaw = 0.62;
        let pitch = 0.5;
        let prevT = 0;
        const place = () => {
          camera.position.set(
            target.x + baseDist * Math.cos(pitch) * Math.sin(yaw),
            target.y + baseDist * Math.sin(pitch),
            target.z + baseDist * Math.cos(pitch) * Math.cos(yaw),
          );
          camera.lookAt(target);
        };

        const ease = (k: number) => 1 - Math.pow(1 - Math.min(1, Math.max(0, k)), 3);
        const back = (k: number) => {
          const x = Math.min(1, Math.max(0, k)) - 1;
          return 1 + 2.70158 * x ** 3 + 1.70158 * x ** 2;
        };

        const frame = (t: number) => {
          // Lights come on, then the sign pops up
          for (const w of windows) w.m.emissiveIntensity = w.on * ease((t - w.at) / 0.35);
          lamps.forEach((l, i) => (l.intensity = 6 * ease((t - 0.3 - i * 0.2) / 0.5)));
          sign.scale.setScalar(1.35 * Math.max(0.001, back((t - 1.9) / 0.55)));
          if (!still) {
            const dt = Math.min(0.05, t - prevT) * 1000;
            prevT = t;
            if (dragId === null && Math.abs(vel) > 0.00002) {
              spin += vel * dt;
              vel *= Math.pow(0.94, dt / 16.7);
            }
            world.position.y = Math.sin(t * 0.8) * 0.12;
            const dragging = dragId !== null;
            const wantYaw = 0.62 + spin + (dragging ? 0 : Math.sin(t * 0.12) * 0.22) + mx * 0.18;
            const wantPitch = 0.5 + tilt + my * 0.06;
            const k = dragging ? 0.35 : 0.06;
            yaw += (wantYaw - yaw) * k;
            pitch += (wantPitch - pitch) * k;
            stars.rotation.y = t * 0.01;
            starMat.opacity = 0.6 + Math.sin(t * 1.7) * 0.12;
          }
          place();
          renderer.render(scene, camera);
        };

        let raf = 0;
        let visible = true;
        // Phones draw at up to 30 frames a second, which looks the same here and saves battery.
        const minGap = small ? 32 : 0;
        let lastDraw = 0;
        const loop = (now = 0) => {
          raf = requestAnimationFrame(loop);
          if (!visible || document.hidden) return;
          if (now - lastDraw < minGap) return;
          lastDraw = now;
          frame(clock.getElapsedTime());
        };
        if (still) {
          frame(10); // everything on, one still frame
        } else {
          loop();
        }
        const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
        io.observe(mount);
        const onResizeStill = () => still && frame(10);
        window.addEventListener("resize", onResizeStill);
        setReady(true);

        cleanup = () => {
          cancelAnimationFrame(raf);
          io.disconnect();
          ro.disconnect();
          window.removeEventListener("pointermove", onMove);
          el.removeEventListener("pointerdown", onDown);
          el.removeEventListener("pointermove", onDrag);
          el.removeEventListener("pointerup", onUp);
          el.removeEventListener("pointercancel", onUp);
          window.removeEventListener("resize", onResizeStill);
          scene.traverse((o) => {
            const m = o as Mesh;
            if (m.geometry) m.geometry.dispose();
          });
          mats.forEach((m) => m.dispose());
          starMat.dispose();
          tex.dispose();
          renderer.dispose();
          renderer.domElement.remove();
        };
      } catch {
        // No WebGL: the hero simply shows its gradient.
      }
    };

    // Wait for an idle moment after the first paint so the headline is never delayed.
    let idleId: number | undefined;
    let timer: ReturnType<typeof setTimeout> | undefined;
    // Start after the page has fully loaded and the browser is idle, so the 3D never competes
    // with the headline, fonts or the first tap.
    // The first scroll, touch, key or mouse move starts it at once; otherwise it starts 3.5 s
    // after load. Either way the three.js download stays out of the way of the first paint.
    const wake = ["pointermove", "pointerdown", "touchstart", "scroll", "keydown", "wheel"] as const;
    let begun = false;
    const go = () => {
      if (begun) return;
      begun = true;
      wake.forEach((ev) => window.removeEventListener(ev, go));
      if (timer) clearTimeout(timer);
      if ("requestIdleCallback" in window) idleId = window.requestIdleCallback(() => start(), { timeout: 1000 });
      else start();
    };
    const begin = () => {
      wake.forEach((ev) => window.addEventListener(ev, go, { passive: true, once: true }));
      timer = setTimeout(go, 3500);
    };
    if (document.readyState === "complete") begin();
    else window.addEventListener("load", begin, { once: true });

    return () => {
      cancelled = true;
      if (idleId !== undefined) window.cancelIdleCallback(idleId);
      if (timer) clearTimeout(timer);
      window.removeEventListener("load", begin);
      wake.forEach((ev) => window.removeEventListener(ev, go));
      cleanup?.();
    };
  }, []);

  return (
    <div
      ref={mountRef}
      className={`hero__scene${ready ? " is-ready" : ""}`}
      role="img"
      aria-label="3D illustration of a Columbus street at dusk, with a SOLD sign in front of a house. Drag sideways to turn it."
    >
      {ready && !dragged && (
        <span className="hero__drag" aria-hidden="true">
          <svg className="icon" viewBox="0 0 24 24"><path d="M8 9 4.5 12 8 15M16 9l3.5 3L16 15M5 12h14" /></svg>
          Drag to turn
        </span>
      )}
    </div>
  );
}
