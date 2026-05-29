import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { motion, AnimatePresence } from "framer-motion";
import { SKILL_CATEGORIES, type SkillCategory } from "./data";

export function SkillsGlobe() {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [active, setActive] = useState<SkillCategory>(SKILL_CATEGORIES[0]);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const width = mount.clientWidth;
    const height = mount.clientHeight;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(50, width / height, 0.1, 100);
    camera.position.z = 4.4;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    mount.appendChild(renderer.domElement);

    const group = new THREE.Group();
    scene.add(group);

    // Wireframe sphere
    const sphereGeo = new THREE.SphereGeometry(1.6, 36, 28);
    const wire = new THREE.LineSegments(
      new THREE.WireframeGeometry(sphereGeo),
      new THREE.LineBasicMaterial({ color: 0x8b5cf6, transparent: true, opacity: 0.25 })
    );
    group.add(wire);

    // Inner glow sphere
    const innerMat = new THREE.MeshBasicMaterial({
      color: 0x312e81,
      transparent: true,
      opacity: 0.18,
    });
    const innerMesh = new THREE.Mesh(new THREE.SphereGeometry(1.55, 32, 24), innerMat);
    group.add(innerMesh);

    // Build skill nodes positioned on sphere using fibonacci sphere
    const allSkills: { name: string; color: number; pos: THREE.Vector3 }[] = [];
    SKILL_CATEGORIES.forEach((cat) => {
      const col = new THREE.Color(cat.color).getHex();
      cat.skills.forEach((s) => allSkills.push({ name: s, color: col, pos: new THREE.Vector3() }));
    });
    const N = allSkills.length;
    const phi = Math.PI * (Math.sqrt(5) - 1);
    allSkills.forEach((s, i) => {
      const y = 1 - (i / (N - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const theta = phi * i;
      s.pos.set(Math.cos(theta) * r * 1.65, y * 1.65, Math.sin(theta) * r * 1.65);
    });

    // Points
    const pointsGeo = new THREE.BufferGeometry();
    const positions = new Float32Array(N * 3);
    const colors = new Float32Array(N * 3);
    allSkills.forEach((s, i) => {
      positions[i * 3] = s.pos.x;
      positions[i * 3 + 1] = s.pos.y;
      positions[i * 3 + 2] = s.pos.z;
      const c = new THREE.Color(s.color);
      colors[i * 3] = c.r; colors[i * 3 + 1] = c.g; colors[i * 3 + 2] = c.b;
    });
    pointsGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    pointsGeo.setAttribute("color", new THREE.BufferAttribute(colors, 3));
    const pointsMat = new THREE.PointsMaterial({
      size: 0.08,
      vertexColors: true,
      transparent: true,
      opacity: 0.95,
    });
    const points = new THREE.Points(pointsGeo, pointsMat);
    group.add(points);

    // Text sprites for skill labels (canvas textures, cheap)
    function makeLabel(text: string, color: number) {
      const c = document.createElement("canvas");
      c.width = 256; c.height = 64;
      const ctx = c.getContext("2d")!;
      ctx.font = "600 28px Inter, system-ui, sans-serif";
      ctx.fillStyle = "#" + color.toString(16).padStart(6, "0");
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.shadowColor = ctx.fillStyle;
      ctx.shadowBlur = 12;
      ctx.fillText(text, 128, 32);
      const tex = new THREE.CanvasTexture(c);
      tex.anisotropy = 2;
      const mat = new THREE.SpriteMaterial({ map: tex, transparent: true });
      const sp = new THREE.Sprite(mat);
      sp.scale.set(0.9, 0.22, 1);
      return sp;
    }

    const labels: THREE.Sprite[] = allSkills.map((s) => {
      const sp = makeLabel(s.name, s.color);
      sp.position.copy(s.pos).multiplyScalar(1.18);
      group.add(sp);
      return sp;
    });

    // Drag rotation
    let isDown = false;
    let lastX = 0, lastY = 0;
    let rotX = 0, rotY = 0;
    let velX = 0, velY = 0;

    const onDown = (e: PointerEvent) => {
      isDown = true; lastX = e.clientX; lastY = e.clientY;
      (e.target as Element).setPointerCapture?.(e.pointerId);
    };
    const onMove = (e: PointerEvent) => {
      if (!isDown) return;
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      lastX = e.clientX; lastY = e.clientY;
      velY = dx * 0.005;
      velX = dy * 0.005;
    };
    const onUp = () => { isDown = false; };

    const el = renderer.domElement;
    el.style.touchAction = "none";
    el.addEventListener("pointerdown", onDown);
    el.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);

    // Resize
    const onResize = () => {
      const w = mount.clientWidth, h = mount.clientHeight;
      renderer.setSize(w, h);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };
    const ro = new ResizeObserver(onResize);
    ro.observe(mount);

    let raf = 0;
    const tick = () => {
      rotY += velY || 0.006;
      rotX += velX || 0.0008;
      velX *= 0.92; velY *= 0.92;
      group.rotation.y = rotY;
      group.rotation.x = Math.max(-0.6, Math.min(0.6, rotX));
      // Fade labels based on facing
      const camDir = new THREE.Vector3();
      camera.getWorldDirection(camDir);
      labels.forEach((sp) => {
        const world = sp.position.clone().applyMatrix4(group.matrixWorld).normalize();
        const dot = world.dot(new THREE.Vector3(0, 0, 1).applyQuaternion(camera.quaternion).negate());
        const m = sp.material as THREE.SpriteMaterial;
        m.opacity = Math.max(0, Math.min(1, dot * 1.6 + 0.2));
      });
      renderer.render(scene, camera);
      raf = requestAnimationFrame(tick);
    };
    tick();

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      el.removeEventListener("pointerdown", onDown);
      el.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      renderer.dispose();
      sphereGeo.dispose();
      pointsGeo.dispose();
      labels.forEach((l) => {
        (l.material as THREE.SpriteMaterial).map?.dispose();
        (l.material as THREE.SpriteMaterial).dispose();
      });
      mount.removeChild(renderer.domElement);
    };
  }, []);

  return (
    <section id="skills" className="relative px-4 py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 text-center">
          <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">My toolkit</p>
          <h2 className="mt-2 text-4xl font-bold tracking-tight sm:text-5xl">
            Skills <span className="text-gradient">Universe</span>
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-muted-foreground">
            A live 3D constellation of every tool I build with. Drag to orbit, tap a
            category below to focus.
          </p>
        </div>

        <div className="grid items-center gap-8 md:grid-cols-[1.1fr_1fr]">
          <div
            ref={mountRef}
            className="relative h-[440px] w-full overflow-hidden rounded-3xl glass"
            style={{
              background:
                "radial-gradient(60% 60% at 50% 50%, color-mix(in oklab, rgb(var(--neon-1)) 14%, transparent), transparent 70%)",
            }}
          />

          <div>
            <div className="flex flex-wrap gap-2">
              {SKILL_CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setActive(cat)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition ${
                    active.id === cat.id
                      ? "text-white shadow-[0_10px_30px_-10px_rgba(168,85,247,0.6)]"
                      : "glass text-foreground/80 hover:text-foreground"
                  }`}
                  style={
                    active.id === cat.id
                      ? { background: `linear-gradient(90deg, ${cat.color}, rgb(var(--neon-2)))` }
                      : undefined
                  }
                >
                  {cat.label}
                </button>
              ))}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.35 }}
                className="mt-6 flex flex-wrap gap-2"
              >
                {active.skills.map((s) => (
                  <span
                    key={s}
                    className="glass rounded-lg px-4 py-2 text-base font-medium"
                    style={{
                      borderColor: active.color,
                      boxShadow: `0 0 0 1px ${active.color}33, 0 8px 24px -12px ${active.color}66`,
                    }}
                  >
                    {s}
                  </span>
                ))}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}