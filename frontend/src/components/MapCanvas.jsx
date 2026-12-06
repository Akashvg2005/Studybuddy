import React, { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { Compass } from "lucide-react";
import { getClusterColor } from "../theme";
import { ClusterLegend } from "./ClusterLegend";
import { EmptyState } from "./EmptyState";
import { MapControls } from "./MapControls";
import { NodeInspector } from "./NodeInspector";
import { Skeleton, SmoothLoader } from "./Skeleton";

function createLabelSprite(text, borderHex) {
  const canvas = document.createElement("canvas");
  const ctx = canvas.getContext("2d");
  const dpr = 2;
  const font = '600 20px "Inter", system-ui, sans-serif';
  ctx.font = font;
  const padX = 20;
  const textW = Math.ceil(ctx.measureText(text).width);
  const w = Math.max(100, textW + padX * 2) * dpr;
  const h = 40 * dpr;
  canvas.width = w;
  canvas.height = h;

  ctx.scale(dpr, dpr);
  const lw = w / dpr;
  const lh = h / dpr;

  ctx.fillStyle = "rgba(31, 32, 36, 0.92)";
  ctx.strokeStyle = borderHex || "#d6b88d";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(1.5, 1.5, lw - 3, lh - 3, 18);
  ctx.fill();
  ctx.stroke();

  ctx.font = font;
  ctx.fillStyle = "#f2ece1";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(text, lw / 2, lh / 2 + 1);

  const texture = new THREE.CanvasTexture(canvas);
  texture.minFilter = THREE.LinearFilter;
  const mat = new THREE.SpriteMaterial({
    map: texture,
    transparent: true,
    depthWrite: false,
    opacity: 0,
  });
  const sprite = new THREE.Sprite(mat);
  const scale = 0.025;
  sprite.scale.set(lw * scale, lh * scale, 1);
  sprite.renderOrder = 10;
  return sprite;
}

export function MapCanvas({
  mapData,
  loading,
  error,
  onRetry,
  searchQuery,
  selectedNode,
  selectedDetail,
  detailLoading,
  onSelectNode,
  onCloseInspector,
  onAskAbout,
  onQuizMe,
  onOpenUpload,
}) {
  const mountRef = useRef(null);
  const sceneCtxRef = useRef(null);
  const [isolatedClusterId, setIsolatedClusterId] = useState(null);
  const [hoveredNode, setHoveredNode] = useState(null);
  const [tooltipPos, setTooltipPos] = useState({ x: 0, y: 0 });
  const [is2DMode, setIs2DMode] = useState(false);
  const [webglUnavailable, setWebglUnavailable] = useState(false);

  const nodes = mapData?.nodes || [];
  const clusters = mapData?.clusters || [];
  const edges = mapData?.edges || [];

  const clusterCountMap = useMemo(() => {
    const map = new Map();
    for (const c of clusters) map.set(c.id, c.chunk_count || 1);
    return map;
  }, [clusters]);

  const matchedIds = useMemo(() => {
    const q = (searchQuery || "").trim().toLowerCase();
    if (!q) return new Set();
    return new Set(
      nodes
        .filter((n) =>
          `${n.source_file} ${n.cluster_label} ${n.text || n.preview || ""}`
            .toLowerCase()
            .includes(q)
        )
        .map((n) => n.chunk_id)
    );
  }, [nodes, searchQuery]);

  // 3D Three.js Scene initialization
  useEffect(() => {
    if (is2DMode || webglUnavailable || nodes.length === 0) return;
    const container = mountRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: "high-performance" });
    } catch {
      setWebglUnavailable(true);
      setIs2DMode(true);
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

    const camera = new THREE.PerspectiveCamera(50, width / height, 0.1, 400);
    camera.position.set(0, 7, 26);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = !prefersReducedMotion;
    controls.dampingFactor = 0.08;
    controls.minDistance = 4;
    controls.maxDistance = 85;
    controls.autoRotate = !prefersReducedMotion;
    controls.autoRotateSpeed = 0.45;

    const pauseAutoRotate = () => {
      controls.autoRotate = false;
    };
    controls.addEventListener("start", pauseAutoRotate);

    const ambient = new THREE.AmbientLight(0xf2ece1, 0.9);
    const dirLight = new THREE.DirectionalLight(0xd6b88d, 1.15);
    dirLight.position.set(14, 24, 18);
    const fillLight = new THREE.DirectionalLight(0x6fa388, 0.75);
    fillLight.position.set(-14, -8, -14);
    scene.add(ambient, dirLight, fillLight);

    // Subtle drifting sand/ivory starfield behind the graph
    const starCount = 140;
    const starPos = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount; i += 1) {
      const r = 34 + ((i * 19) % 45);
      const theta = i * 2.39996;
      const phi = Math.acos(1 - (2 * (i + 0.5)) / starCount);
      starPos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      starPos[i * 3 + 1] = r * Math.cos(phi);
      starPos[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);
    }
    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute("position", new THREE.BufferAttribute(starPos, 3));
    const starMat = new THREE.PointsMaterial({
      color: 0xd6b88d,
      size: 0.22,
      transparent: true,
      opacity: 0.28,
      sizeAttenuation: true,
    });
    const starField = new THREE.Points(starGeo, starMat);
    scene.add(starField);

    const graphGroup = new THREE.Group();
    scene.add(graphGroup);

    const sphereGeo = new THREE.SphereGeometry(0.32, 22, 22);
    const nodeMeshes = new Map();
    const meshList = [];
    const posById = new Map();
    const labelSprites = [];

    nodes.forEach((node, idx) => {
      const colorHex = getClusterColor(node.cluster_id);
      const color = new THREE.Color(colorHex);
      const cCount = clusterCountMap.get(node.cluster_id) || 1;
      const baseRadiusScale = Math.min(1.55, 0.88 + Math.sqrt(cCount) * 0.18);

      const mat = new THREE.MeshStandardMaterial({
        color,
        roughness: 0.42,
        metalness: 0.06,
        transparent: true,
        opacity: prefersReducedMotion ? 0.96 : 0,
      });
      const mesh = new THREE.Mesh(sphereGeo, mat);
      mesh.position.set(node.x, node.y, node.z);
      mesh.scale.setScalar(prefersReducedMotion ? baseRadiusScale : baseRadiusScale * 0.6);
      mesh.userData = {
        node,
        baseColor: color,
        baseScale: baseRadiusScale,
        targetScale: baseRadiusScale,
        orderIndex: idx,
      };
      graphGroup.add(mesh);
      nodeMeshes.set(node.chunk_id, mesh);
      meshList.push(mesh);
      posById.set(node.chunk_id, mesh.position);

      // Node label sprite (shown on hover or when zoomed in)
      const labelText = `${node.source_file} · p.${node.page ?? 1}`;
      const sprite = createLabelSprite(labelText, colorHex);
      sprite.position.set(node.x, node.y + 0.85 * baseRadiusScale, node.z);
      sprite.userData = { chunkId: node.chunk_id, clusterId: node.cluster_id };
      graphGroup.add(sprite);
      labelSprites.push(sprite);
    });

    // Edges
    let edgeGeo = null;
    let totalEdgeVertices = 0;
    if (edges.length > 0) {
      const linePos = [];
      for (const e of edges) {
        const a = posById.get(e.source);
        const b = posById.get(e.target);
        if (!a || !b) continue;
        linePos.push(a.x, a.y, a.z, b.x, b.y, b.z);
      }
      if (linePos.length > 0) {
        edgeGeo = new THREE.BufferGeometry();
        edgeGeo.setAttribute("position", new THREE.Float32BufferAttribute(linePos, 3));
        totalEdgeVertices = linePos.length / 3;
        if (!prefersReducedMotion) {
          edgeGeo.setDrawRange(0, 0);
        }
        const edgeMat = new THREE.LineBasicMaterial({
          color: 0x464850,
          transparent: true,
          opacity: 0.58,
        });
        graphGroup.add(new THREE.LineSegments(edgeGeo, edgeMat));
      }
    }

    // Fit camera to bounding box initially
    const box = new THREE.Box3();
    meshList.forEach((m) => box.expandByPoint(m.position));
    const boxCenter = box.getCenter(new THREE.Vector3());
    const boxSize = box.getSize(new THREE.Vector3());
    const fitDist = Math.min(46, Math.max(12, boxSize.length() * 1.1));
    controls.target.copy(boxCenter);
    camera.position.copy(boxCenter).add(new THREE.Vector3(0, fitDist * 0.28, fitDist));
    controls.update();

    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    let pointerDown = null;
    let hoveredIdLocal = null;

    const onPointerDown = (e) => {
      pointerDown = { x: e.clientX, y: e.clientY };
    };

    const onPointerMove = (e) => {
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(meshList, false);
      if (hits.length > 0) {
        const hitNode = hits[0].object.userData.node;
        renderer.domElement.style.cursor = "pointer";
        hoveredIdLocal = hitNode.chunk_id;
        setHoveredNode(hitNode);
        setTooltipPos({
          x: Math.min(rect.width - 230, Math.max(12, e.clientX - rect.left + 14)),
          y: Math.min(rect.height - 72, Math.max(12, e.clientY - rect.top + 14)),
        });
      } else {
        renderer.domElement.style.cursor = "grab";
        if (hoveredIdLocal !== null) {
          hoveredIdLocal = null;
          setHoveredNode(null);
        }
      }
    };

    const onPointerUp = (e) => {
      if (!pointerDown) return;
      const distMoved = Math.hypot(e.clientX - pointerDown.x, e.clientY - pointerDown.y);
      pointerDown = null;
      if (distMoved > 5) return;
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(meshList, false);
      if (hits.length > 0) {
        onSelectNode(hits[0].object.userData.node);
      }
    };

    renderer.domElement.addEventListener("pointerdown", onPointerDown);
    renderer.domElement.addEventListener("pointermove", onPointerMove);
    renderer.domElement.addEventListener("pointerup", onPointerUp);

    const resizeObs = new ResizeObserver(() => {
      const w = Math.max(1, container.clientWidth);
      const h = Math.max(1, container.clientHeight);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    });
    resizeObs.observe(container);

    const startTime = performance.now();
    const edgeDuration = totalEdgeVertices > 0 ? 450 : 0;
    let rafId = 0;

    let flyToTarget = null;
    let flyToCamera = null;

    sceneCtxRef.current = {
      camera,
      controls,
      nodeMeshes,
      labelSprites,
      boxCenter,
      fitDist,
      hoveredIdRef: () => hoveredIdLocal,
      flyTo: (targetVec, camVec) => {
        if (prefersReducedMotion) {
          controls.target.copy(targetVec);
          if (camVec) camera.position.copy(camVec);
          controls.update();
          return;
        }
        flyToTarget = targetVec.clone();
        flyToCamera = camVec ? camVec.clone() : null;
      },
    };

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const elapsed = performance.now() - startTime;

      if (!prefersReducedMotion) {
        starField.rotation.y += 0.00045;
      }

      if (flyToTarget) {
        controls.target.lerp(flyToTarget, 0.09);
        if (flyToCamera) {
          camera.position.lerp(flyToCamera, 0.09);
        }
        if (
          controls.target.distanceTo(flyToTarget) < 0.06 &&
          (!flyToCamera || camera.position.distanceTo(flyToCamera) < 0.12)
        ) {
          flyToTarget = null;
          flyToCamera = null;
        }
      }

      // 1) Draw edges in first
      if (!prefersReducedMotion && edgeGeo && totalEdgeVertices > 0) {
        const edgeProgress = Math.min(1, elapsed / edgeDuration);
        const count = Math.floor((totalEdgeVertices / 2) * edgeProgress) * 2;
        edgeGeo.setDrawRange(0, count);
      }

      // 2) Pop nodes in (scale 0.6 -> 1) with 70ms stagger after edges
      const camDist = camera.position.distanceTo(controls.target);
      const zoomedIn = camDist < 17;

      for (const mesh of meshList) {
        const nodeElapsed = elapsed - (edgeDuration * 0.65 + mesh.userData.orderIndex * 70);
        const pulseScale =
          !prefersReducedMotion && mesh.userData.isSelected
            ? mesh.userData.baseScale * (1.38 + Math.sin(elapsed * 0.004) * 0.1)
            : mesh.userData.targetScale;
        if (!prefersReducedMotion && nodeElapsed < 320) {
          const t = Math.max(0, Math.min(1, nodeElapsed / 320));
          const ease = 1 - Math.pow(1 - t, 3);
          const s = (0.6 + 0.4 * ease) * pulseScale;
          mesh.scale.setScalar(s);
          mesh.material.opacity = ease * (mesh.userData.targetOpacity ?? 0.96);
        } else {
          mesh.scale.setScalar(pulseScale);
          mesh.material.opacity = mesh.userData.targetOpacity ?? 0.96;
        }
      }

      for (const sprite of labelSprites) {
        const isHovered = sprite.userData.chunkId === hoveredIdLocal;
        const showLabel = isHovered || zoomedIn;
        sprite.material.opacity = showLabel ? 0.95 : 0;
        sprite.visible = showLabel;
      }

      controls.update();
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(rafId);
      resizeObs.disconnect();
      controls.removeEventListener("start", pauseAutoRotate);
      renderer.domElement.removeEventListener("pointerdown", onPointerDown);
      renderer.domElement.removeEventListener("pointermove", onPointerMove);
      renderer.domElement.removeEventListener("pointerup", onPointerUp);
      sphereGeo.dispose();
      starGeo.dispose();
      starMat.dispose();
      renderer.dispose();
      sceneCtxRef.current = null;
    };
  }, [nodes, edges, is2DMode, webglUnavailable, clusterCountMap]);

  // Update node highlight/dim state on search, cluster isolation, or selection
  useEffect(() => {
    const ctx = sceneCtxRef.current;
    if (!ctx) return;
    const hasSearch = Boolean(searchQuery && searchQuery.trim());

    for (const [cid, mesh] of ctx.nodeMeshes.entries()) {
      const node = mesh.userData.node;
      const isSelected = selectedNode?.chunk_id === cid;
      mesh.userData.isSelected = isSelected;
      const isMatch = matchedIds.has(cid);
      const outsideCluster =
        isolatedClusterId !== null && node.cluster_id !== isolatedClusterId;

      if (isSelected) {
        mesh.userData.targetScale = mesh.userData.baseScale * 1.45;
        mesh.userData.targetOpacity = 1;
      } else if (hasSearch) {
        mesh.userData.targetScale = isMatch
          ? mesh.userData.baseScale * 1.25
          : mesh.userData.baseScale * 0.72;
        mesh.userData.targetOpacity = isMatch ? 1 : 0.16;
      } else if (outsideCluster) {
        mesh.userData.targetScale = mesh.userData.baseScale * 0.76;
        mesh.userData.targetOpacity = 0.18;
      } else {
        mesh.userData.targetScale = mesh.userData.baseScale;
        mesh.userData.targetOpacity = 0.96;
      }
    }

    if (selectedNode) {
      const selMesh = ctx.nodeMeshes.get(selectedNode.chunk_id);
      if (selMesh) {
        const dir = ctx.camera.position.clone().sub(ctx.controls.target).normalize();
        const camPos = selMesh.position.clone().add(dir.multiplyScalar(11));
        ctx.flyTo?.(selMesh.position, camPos);
      }
    } else if (isolatedClusterId !== null) {
      const clusterBox = new THREE.Box3();
      let count = 0;
      for (const mesh of ctx.nodeMeshes.values()) {
        if (mesh.userData.node.cluster_id === isolatedClusterId) {
          clusterBox.expandByPoint(mesh.position);
          count += 1;
        }
      }
      if (count > 0) {
        const center = clusterBox.getCenter(new THREE.Vector3());
        ctx.flyTo?.(center, null);
      }
    }
  }, [searchQuery, matchedIds, isolatedClusterId, selectedNode]);

  const zoomBy = (factor) => {
    const ctx = sceneCtxRef.current;
    if (!ctx) return;
    const offset = ctx.camera.position.clone().sub(ctx.controls.target);
    const nextLen = THREE.MathUtils.clamp(offset.length() * factor, 4, 80);
    offset.setLength(nextLen);
    ctx.flyTo?.(ctx.controls.target, ctx.controls.target.clone().add(offset));
  };

  const fitView = () => {
    const ctx = sceneCtxRef.current;
    if (!ctx) return;
    const camPos = ctx.boxCenter
      .clone()
      .add(new THREE.Vector3(0, ctx.fitDist * 0.28, ctx.fitDist));
    ctx.flyTo?.(ctx.boxCenter, camPos);
  };

  const handleToggleCluster = (clusterId) => {
    setIsolatedClusterId((prev) => (prev === clusterId ? null : clusterId));
  };

  if (loading) {
    return (
      <div className="h-full w-full p-6 flex flex-col items-center justify-center gap-5 bg-[#161719]">
        <SmoothLoader size="lg" label="Mapping 3D knowledge graph..." />
        <div className="w-full max-w-xl space-y-4">
          <Skeleton className="h-52 w-full rounded-[22px]" />
          <div className="flex justify-center gap-2">
            <Skeleton className="h-9 w-32 rounded-full" />
            <Skeleton className="h-9 w-32 rounded-full" />
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="h-full w-full p-6 flex items-center justify-center">
        <EmptyState
          icon={<Compass className="w-5 h-5" />}
          title="Could not load knowledge map"
          description={error}
          ctaLabel="Retry"
          onCta={onRetry}
        />
      </div>
    );
  }

  if (nodes.length === 0) {
    return (
      <div className="h-full w-full p-6 flex items-center justify-center">
        <EmptyState
          icon={<Compass className="w-5 h-5" />}
          title="Your knowledge map is empty"
          description="Upload PDFs, Markdown, or text notes to cluster topics and explore semantic connections in 3D space."
          ctaLabel="Upload notes"
          onCta={onOpenUpload}
        />
      </div>
    );
  }

  return (
    <div className="relative h-full w-full overflow-hidden bg-[#161719]">
      {/* 3D Canvas or 2D Accessible List Fallback */}
      {is2DMode ? (
        <div className="h-full w-full overflow-y-auto p-6 pt-20 pb-24 max-w-4xl mx-auto">
          {/* Animated SVG summary graph */}
          <div className="bg-[#1f2024] border border-[#2f3137] rounded-[22px] p-4 mb-5 shadow-warm">
            <svg
              viewBox="0 0 600 180"
              className="w-full h-[140px]"
              role="img"
              aria-label="2D topic connection overview"
            >
              {edges.slice(0, 40).map((e, i) => {
                const aIdx = nodes.findIndex((n) => n.chunk_id === e.source);
                const bIdx = nodes.findIndex((n) => n.chunk_id === e.target);
                if (aIdx < 0 || bIdx < 0) return null;
                const x1 = 40 + ((aIdx * 79) % 520);
                const y1 = 30 + ((aIdx * 47) % 120);
                const x2 = 40 + ((bIdx * 79) % 520);
                const y2 = 30 + ((bIdx * 47) % 120);
                return (
                  <line
                    key={`${e.source}-${e.target}-${i}`}
                    x1={x1}
                    y1={y1}
                    x2={x2}
                    y2={y2}
                    stroke="#2f3137"
                    strokeWidth="1.5"
                    className="anim-edge"
                    style={{ "--dash-len": 260 }}
                  />
                );
              })}
              {nodes.map((n, idx) => {
                const cx = 40 + ((idx * 79) % 520);
                const cy = 30 + ((idx * 47) % 120);
                const dimmed =
                  (searchQuery && !matchedIds.has(n.chunk_id)) ||
                  (isolatedClusterId !== null && n.cluster_id !== isolatedClusterId);
                return (
                  <circle
                    key={n.chunk_id}
                    cx={cx}
                    cy={cy}
                    r="6"
                    fill={getClusterColor(n.cluster_id)}
                    opacity={dimmed ? 0.2 : 0.95}
                    className="anim-pop cursor-pointer"
                    style={{ "--stagger": `${Math.min(idx, 15) * 70}ms` }}
                    onClick={() => onSelectNode(n)}
                  />
                );
              })}
            </svg>
          </div>

          <div
            role="list"
            aria-label="Knowledge map nodes"
            className="grid gap-3 sm:grid-cols-2"
          >
            {nodes.map((n, idx) => {
              const dimmed =
                (searchQuery && !matchedIds.has(n.chunk_id)) ||
                (isolatedClusterId !== null && n.cluster_id !== isolatedClusterId);
              const color = getClusterColor(n.cluster_id);
              const isSelected = selectedNode?.chunk_id === n.chunk_id;
              return (
                <button
                  key={n.chunk_id}
                  type="button"
                  role="listitem"
                  onClick={() => onSelectNode(n)}
                  style={{ "--stagger": `${Math.min(idx, 12) * 70}ms` }}
                  className={`anim-pop card-3d-hover text-left bg-[#1f2024] border rounded-[16px] p-4 shadow-warm cursor-pointer min-h-[44px] ${
                    isSelected
                      ? "border-[#d6b88d] ring-2 ring-[#d6b88d]/25"
                      : "border-[#2f3137] hover:border-[#d6b88d]"
                  } ${dimmed ? "opacity-35" : "opacity-100"}`}
                >
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <span className="inline-flex items-center gap-1.5 text-[12px] font-medium text-[#bdb4a4]">
                      <span
                        className="w-2.5 h-2.5 rounded-full"
                        style={{ backgroundColor: color }}
                      />
                      {n.cluster_label}
                    </span>
                    <span className="text-[11px] text-[#878073]">
                      p.{n.page ?? 1}
                    </span>
                  </div>
                  <div className="font-heading text-[15px] font-semibold text-[#f2ece1] mb-1 truncate">
                    {n.source_file}
                  </div>
                  <p className="text-[12.5px] text-[#bdb4a4] line-clamp-2">{n.preview}</p>
                </button>
              );
            })}
          </div>
        </div>
      ) : (
        <div ref={mountRef} className="h-full w-full" aria-label="3D Knowledge Graph Canvas" />
      )}

      {/* Top-left floating status & match pills */}
      <div className="absolute top-4 left-4 z-10 flex items-center gap-2 flex-wrap">
        <span className="map-glass border border-[#2f3137] rounded-full px-3.5 py-1.5 text-[12px] font-medium text-[#f2ece1] flex items-center gap-2 shadow-warm">
          <span className="w-2 h-2 rounded-full bg-[#6fa388]" aria-hidden="true" />
          Ready · {nodes.length} {nodes.length === 1 ? "node" : "nodes"}
        </span>
        {searchQuery?.trim() && (
          <span className="map-glass border border-[#2f3137] rounded-full px-3.5 py-1.5 text-[12px] font-medium text-[#d6b88d] shadow-warm">
            {matchedIds.size} {matchedIds.size === 1 ? "match" : "matches"}
          </span>
        )}
      </div>

      {/* Hover high-contrast sand pill tooltip */}
      {hoveredNode && !is2DMode && (
        <div
          role="tooltip"
          style={{ left: tooltipPos.x, top: tooltipPos.y }}
          className="absolute z-20 pointer-events-none bg-[#f2ece1] text-[#161719] rounded-full px-3.5 py-1.5 text-[12px] font-medium shadow-warm-lg flex items-center gap-2 max-w-[260px]"
        >
          <span className="truncate">{hoveredNode.source_file}</span>
          <span className="text-[#5c564b] shrink-0">
            · {clusterCountMap.get(hoveredNode.cluster_id) || 1} chunks
          </span>
        </div>
      )}

      {/* Bottom-left cluster legend */}
      <div className="absolute bottom-4 left-4 z-10">
        <ClusterLegend
          clusters={clusters}
          isolatedClusterId={isolatedClusterId}
          onToggleCluster={handleToggleCluster}
        />
      </div>

      {/* Bottom-right glass controls */}
      <div className="absolute bottom-4 right-4 z-10">
        <MapControls
          onZoomIn={() => zoomBy(0.76)}
          onZoomOut={() => zoomBy(1.3)}
          onFit={fitView}
          is2DMode={is2DMode}
          onToggle2D={() => setIs2DMode((v) => !v)}
        />
      </div>

      {/* Node Inspector floating card */}
      <NodeInspector
        node={selectedNode}
        detail={selectedDetail}
        loading={detailLoading}
        clusterChunkCount={
          selectedNode ? clusterCountMap.get(selectedNode.cluster_id) || 1 : 0
        }
        onClose={onCloseInspector}
        onAskAbout={onAskAbout}
        onQuizMe={onQuizMe}
      />
    </div>
  );
}
