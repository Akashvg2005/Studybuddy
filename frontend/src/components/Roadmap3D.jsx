import React, { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import {
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Compass,
  Maximize2,
  MessageCircle,
  Sparkles,
} from "lucide-react";
import { getClusterColor } from "../theme";

function createStepSprite(stepNumber, title, borderHex) {
  const canvas = document.createElement("canvas");
  const ctx = canvas.getContext("2d");
  const dpr = 2;
  const font = '600 18px "Inter", system-ui, sans-serif';
  ctx.font = font;
  const cleanTitle = (title || `Step ${stepNumber}`).trim();
  const clipped = cleanTitle.length > 28 ? `${cleanTitle.slice(0, 26)}…` : cleanTitle;
  const label = `${stepNumber}. ${clipped}`;
  const padX = 16;
  const textW = Math.ceil(ctx.measureText(label).width);
  const w = Math.max(100, textW + padX * 2) * dpr;
  const h = 38 * dpr;
  canvas.width = w;
  canvas.height = h;

  ctx.scale(dpr, dpr);
  const lw = w / dpr;
  const lh = h / dpr;

  ctx.fillStyle = "rgba(17, 18, 20, 0.92)";
  ctx.strokeStyle = borderHex || "#d6b88d";
  ctx.lineWidth = 2;
  if (typeof ctx.roundRect === "function") {
    ctx.beginPath();
    ctx.roundRect(1.5, 1.5, lw - 3, lh - 3, 18);
    ctx.fill();
    ctx.stroke();
  } else {
    ctx.fillRect(1.5, 1.5, lw - 3, lh - 3);
    ctx.strokeRect(1.5, 1.5, lw - 3, lh - 3);
  }

  ctx.font = font;
  ctx.fillStyle = "#f2ece1";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(label, lw / 2, lh / 2 + 0.5);

  const texture = new THREE.CanvasTexture(canvas);
  texture.minFilter = THREE.LinearFilter;
  const mat = new THREE.SpriteMaterial({
    map: texture,
    transparent: true,
    depthWrite: false,
    opacity: 0.95,
  });
  const sprite = new THREE.Sprite(mat);
  const scale = 0.025;
  sprite.scale.set(lw * scale, lh * scale, 1);
  sprite.renderOrder = 12;
  return sprite;
}

export function Roadmap3D({
  sections = [],
  docFilename = "",
  onOpenSectionInOutline,
  onAskAbout,
  onMakeCards,
}) {
  const mountRef = useRef(null);
  const sceneCtxRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [webglFailed, setWebglFailed] = useState(false);

  useEffect(() => {
    setActiveIndex(0);
  }, [docFilename, sections.length]);

  const points = useMemo(() => {
    return sections.map((_, idx) => {
      const x = (idx - (sections.length - 1) / 2) * 3.6;
      const y = idx * 0.45 - (sections.length - 1) * 0.2;
      const z = Math.sin(idx * 0.9) * 2.2;
      return new THREE.Vector3(x, y, z);
    });
  }, [sections]);

  useEffect(() => {
    if (webglFailed || sections.length === 0) return;
    const container = mountRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: "high-performance" });
    } catch {
      setWebglFailed(true);
      return;
    }

    const width = Math.max(1, container.clientWidth);
    const height = Math.max(1, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    container.innerHTML = "";
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color("#161719");

    const camera = new THREE.PerspectiveCamera(46, width / height, 0.1, 300);
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = !prefersReducedMotion;
    controls.dampingFactor = 0.08;
    controls.minDistance = 4;
    controls.maxDistance = 48;

    const ambient = new THREE.AmbientLight(0xf2ece1, 1.0);
    const key = new THREE.DirectionalLight(0xd6b88d, 1.15);
    key.position.set(10, 18, 14);
    const rim = new THREE.DirectionalLight(0x6fa388, 0.7);
    rim.position.set(-10, -6, -10);
    scene.add(ambient, key, rim);

    // Winding roadmap tube path connecting steps in sequence
    let tubeGeo = null;
    if (points.length >= 2) {
      const curve = new THREE.CatmullRomCurve3(points);
      tubeGeo = new THREE.TubeGeometry(curve, Math.max(24, points.length * 16), 0.1, 10, false);
      const tubeMat = new THREE.MeshStandardMaterial({
        color: 0xd6b88d,
        roughness: 0.45,
        metalness: 0.15,
        transparent: true,
        opacity: 0.62,
      });
      scene.add(new THREE.Mesh(tubeGeo, tubeMat));
    }

    // Milestone spheres + floating section labels
    const sphereGeo = new THREE.SphereGeometry(0.56, 26, 26);
    const stepMeshes = [];

    sections.forEach((sec, idx) => {
      const colorHex = idx === 0 ? "#d6b88d" : getClusterColor(sec.cluster_id ?? idx);
      const mat = new THREE.MeshStandardMaterial({
        color: new THREE.Color(colorHex),
        roughness: 0.32,
        metalness: 0.1,
        emissive: new THREE.Color(colorHex),
        emissiveIntensity: idx === 0 ? 0.35 : 0.12,
      });
      const mesh = new THREE.Mesh(sphereGeo, mat);
      mesh.position.copy(points[idx]);
      mesh.userData = { index: idx, baseColor: colorHex };
      scene.add(mesh);
      stepMeshes.push(mesh);

      const sprite = createStepSprite(idx + 1, sec.title, colorHex);
      sprite.position.set(points[idx].x, points[idx].y + 1.25, points[idx].z);
      scene.add(sprite);
    });

    // Subtle warm ground grid dots for depth perception
    const box = new THREE.Box3();
    points.forEach((p) => box.expandByPoint(p));
    const center = box.getCenter(new THREE.Vector3());
    const size = box.getSize(new THREE.Vector3());
    const fitDist = Math.max(10, Math.min(34, size.length() * 0.95));
    controls.target.copy(center);
    camera.position.copy(center).add(new THREE.Vector3(0, fitDist * 0.35, fitDist));
    controls.update();

    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    let downPos = null;

    const onDown = (e) => {
      downPos = { x: e.clientX, y: e.clientY };
    };
    const onMove = (e) => {
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(stepMeshes, false);
      renderer.domElement.style.cursor = hits.length > 0 ? "pointer" : "grab";
    };
    const onUp = (e) => {
      if (!downPos) return;
      const moved = Math.hypot(e.clientX - downPos.x, e.clientY - downPos.y);
      downPos = null;
      if (moved > 5) return;
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(stepMeshes, false);
      if (hits.length > 0) {
        setActiveIndex(hits[0].object.userData.index);
      }
    };

    renderer.domElement.addEventListener("pointerdown", onDown);
    renderer.domElement.addEventListener("pointermove", onMove);
    renderer.domElement.addEventListener("pointerup", onUp);

    const resizeObs = new ResizeObserver(() => {
      const w = Math.max(1, container.clientWidth);
      const h = Math.max(1, container.clientHeight);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    });
    resizeObs.observe(container);

    let flyTarget = null;
    let flyCam = null;
    sceneCtxRef.current = {
      stepMeshes,
      center,
      fitDist,
      flyTo: (t, c) => {
        if (prefersReducedMotion) {
          controls.target.copy(t);
          if (c) camera.position.copy(c);
          controls.update();
          return;
        }
        flyTarget = t.clone();
        flyCam = c ? c.clone() : null;
      },
    };

    const start = performance.now();
    let rafId = 0;
    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const elapsed = performance.now() - start;

      if (flyTarget) {
        controls.target.lerp(flyTarget, 0.1);
        if (flyCam) camera.position.lerp(flyCam, 0.1);
        if (
          controls.target.distanceTo(flyTarget) < 0.05 &&
          (!flyCam || camera.position.distanceTo(flyCam) < 0.1)
        ) {
          flyTarget = null;
          flyCam = null;
        }
      }

      stepMeshes.forEach((m) => {
        const isSel = m.userData.isSelected;
        const targetScale = isSel
          ? prefersReducedMotion
            ? 1.32
            : 1.28 + Math.sin(elapsed * 0.004) * 0.08
          : 1.0;
        m.scale.setScalar(targetScale);
        m.material.emissiveIntensity = isSel ? 0.52 : 0.12;
      });

      controls.update();
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(rafId);
      resizeObs.disconnect();
      renderer.domElement.removeEventListener("pointerdown", onDown);
      renderer.domElement.removeEventListener("pointermove", onMove);
      renderer.domElement.removeEventListener("pointerup", onUp);
      sphereGeo.dispose();
      if (tubeGeo) tubeGeo.dispose();
      renderer.dispose();
      sceneCtxRef.current = null;
    };
  }, [sections, points, webglFailed]);

  // Smoothly focus the active milestone in 3D when user clicks Next/Prev or a step dot
  useEffect(() => {
    const ctx = sceneCtxRef.current;
    if (!ctx) return;
    ctx.stepMeshes.forEach((m, i) => {
      m.userData.isSelected = i === activeIndex;
    });
    const pt = points[activeIndex];
    if (pt) {
      ctx.flyTo(pt, pt.clone().add(new THREE.Vector3(0, 3.2, 8.5)));
    }
  }, [activeIndex, points]);

  const resetView = () => {
    const ctx = sceneCtxRef.current;
    if (!ctx) return;
    ctx.flyTo(
      ctx.center,
      ctx.center.clone().add(new THREE.Vector3(0, ctx.fitDist * 0.35, ctx.fitDist))
    );
  };

  if (sections.length === 0) {
    return (
      <div className="bg-[#1f2024] border border-[#2f3137] rounded-[22px] p-8 text-center text-[14px] text-[#bdb4a4]">
        No sections available to build a 3D roadmap yet.
      </div>
    );
  }

  const activeSec = sections[activeIndex] || sections[0];

  return (
    <div className="space-y-4">
      {/* 3D Canvas OR accessible fallback */}
      <div className="relative h-[420px] sm:h-[480px] rounded-[22px] overflow-hidden border border-[#2f3137] bg-[#161719] shadow-warm-lg">
        {webglFailed ? (
          <div className="h-full overflow-y-auto p-5 space-y-2.5">
            {sections.map((sec, idx) => (
              <button
                key={sec.id || idx}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={`w-full text-left rounded-[16px] border p-3.5 cursor-pointer ${
                  idx === activeIndex
                    ? "border-[#d6b88d] bg-[#2e2820]"
                    : "border-[#2f3137] bg-[#1f2024]"
                }`}
              >
                <div className="text-[13.5px] font-semibold text-[#f2ece1]">
                  {idx + 1}. {sec.title}
                </div>
                <p className="text-[12px] text-[#bdb4a4] mt-0.5">{sec.summary}</p>
              </button>
            ))}
          </div>
        ) : (
          <div ref={mountRef} className="h-full w-full" aria-label="3D Document Roadmap" />
        )}

        {/* Clean top-left guidance pill */}
        <div className="absolute top-3.5 left-3.5 z-10 flex items-center gap-2 flex-wrap pointer-events-none">
          <span className="map-glass border border-[#2f3137] rounded-full px-3 py-1 text-[12px] font-medium text-[#f2ece1] flex items-center gap-1.5">
            <Compass className="w-3.5 h-3.5 text-[#d6b88d]" />
            <span>
              3D Roadmap · {sections.length} {sections.length === 1 ? "step" : "steps"}
            </span>
          </span>
          <span className="hidden sm:inline-flex map-glass border border-[#2f3137] rounded-full px-3 py-1 text-[11.5px] text-[#bdb4a4]">
            Click any milestone or use Prev / Next
          </span>
        </div>

        {/* Top-right Reset camera button */}
        {!webglFailed && (
          <button
            type="button"
            onClick={resetView}
            className="map-glass absolute top-3.5 right-3.5 z-10 min-h-[36px] px-3 rounded-full border border-[#2f3137] hover:border-[#d6b88d] text-[12px] font-medium text-[#f2ece1] flex items-center gap-1.5 cursor-pointer"
          >
            <Maximize2 className="w-3.5 h-3.5 text-[#d6b88d]" />
            <span>Overview</span>
          </button>
        )}

        {/* Bottom milestone quick pills */}
        <div className="absolute bottom-3.5 inset-x-3.5 z-10 flex items-center gap-1.5 overflow-x-auto pb-0.5">
          {sections.map((sec, idx) => (
            <button
              key={sec.id || idx}
              type="button"
              onClick={() => setActiveIndex(idx)}
              className={`shrink-0 min-h-[34px] px-3 rounded-full border text-[12px] font-medium transition-colors cursor-pointer ${
                idx === activeIndex
                  ? "bg-[#d6b88d] border-[#d6b88d] text-[#161719] font-semibold"
                  : "map-glass border-[#2f3137] text-[#bdb4a4] hover:border-[#d6b88d] hover:text-[#f2ece1]"
              }`}
            >
              {idx + 1}. {sec.title.length > 22 ? `${sec.title.slice(0, 20)}…` : sec.title}
            </button>
          ))}
        </div>
      </div>

      {/* Active Milestone Step Detail Card */}
      {activeSec && (
        <div className="anim-rise bg-[#1f2024] border border-[#2f3137] rounded-[22px] p-5 shadow-warm space-y-3.5">
          <div className="flex items-start justify-between gap-3 flex-wrap">
            <div>
              <div className="text-[11.5px] font-semibold uppercase tracking-wide text-[#d6b88d] mb-1">
                Step {activeIndex + 1} of {sections.length} · Page {activeSec.page ?? 1}
              </div>
              <h2 className="font-heading text-[22px] font-semibold text-[#f2ece1]">
                {activeSec.title}
              </h2>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={activeIndex === 0}
                onClick={() => setActiveIndex((i) => Math.max(0, i - 1))}
                className="min-h-[38px] px-3 rounded-full bg-[#111214] border border-[#2f3137] text-[12px] text-[#f2ece1] hover:border-[#d6b88d] disabled:opacity-40 flex items-center gap-1 cursor-pointer"
              >
                <ChevronLeft className="w-3.5 h-3.5" />
                <span>Prev</span>
              </button>
              <button
                type="button"
                disabled={activeIndex >= sections.length - 1}
                onClick={() => setActiveIndex((i) => Math.min(sections.length - 1, i + 1))}
                className="min-h-[38px] px-3 rounded-full bg-[#111214] border border-[#2f3137] text-[12px] text-[#f2ece1] hover:border-[#d6b88d] disabled:opacity-40 flex items-center gap-1 cursor-pointer"
              >
                <span>Next</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          <p className="text-[14px] text-[#f2ece1]/90 leading-relaxed">
            {activeSec.summary || activeSec.passage_text?.slice(0, 260)}
          </p>

          {(activeSec.key_terms || []).length > 0 && (
            <div className="flex flex-wrap gap-1.5">
              {activeSec.key_terms.map((t) => (
                <span
                  key={t}
                  className="px-2.5 py-0.5 rounded-full bg-[#111214] border border-[#2f3137] text-[11.5px] text-[#d6b88d]"
                >
                  {t}
                </span>
              ))}
            </div>
          )}

          <div className="flex items-center gap-2 flex-wrap pt-1">
            <button
              type="button"
              onClick={() => onOpenSectionInOutline?.(activeSec)}
              className="min-h-[40px] px-4 rounded-full bg-[#d6b88d] text-[#161719] text-[12.5px] font-semibold hover:bg-[#e5cba4] flex items-center gap-1.5 cursor-pointer"
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>Read &amp; see highlights</span>
            </button>
            <button
              type="button"
              onClick={() =>
                onAskAbout?.(
                  `Explain "${activeSec.title}" from ${docFilename || "my notes"}: ${activeSec.summary || ""}`
                )
              }
              className="min-h-[40px] px-4 rounded-full bg-[#111214] border border-[#2f3137] hover:border-[#d6b88d] text-[12.5px] font-medium text-[#f2ece1] flex items-center gap-1.5 cursor-pointer"
            >
              <MessageCircle className="w-3.5 h-3.5 text-[#d6b88d]" />
              <span>Ask AI</span>
            </button>
            <button
              type="button"
              onClick={() => onMakeCards?.()}
              className="min-h-[40px] px-4 rounded-full bg-[#2e2820] border border-[#d6b88d]/35 text-[12.5px] font-medium text-[#d6b88d] hover:bg-[#d6b88d] hover:text-[#161719] flex items-center gap-1.5 cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Make flashcards</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
