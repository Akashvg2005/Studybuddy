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

function createLabelSprite(text, borderHex, isClusterHub = false) {
  const canvas = document.createElement("canvas");
  const ctx = canvas.getContext("2d");
  const dpr = 2;
  const font = isClusterHub
    ? '600 22px "Inter", system-ui, sans-serif'
    : '600 18px "Inter", system-ui, sans-serif';
  ctx.font = font;
  const dotSpace = isClusterHub ? 22 : 0;
  const padX = isClusterHub ? 20 : 18;
  const clipped = text.length > 34 ? `${text.slice(0, 32)}…` : text;
  const textW = Math.ceil(ctx.measureText(clipped).width);
  const w = Math.max(110, textW + padX * 2 + dotSpace) * dpr;
  const h = (isClusterHub ? 44 : 36) * dpr;
  canvas.width = w;
  canvas.height = h;

  ctx.scale(dpr, dpr);
  const lw = w / dpr;
  const lh = h / dpr;

  ctx.fillStyle = isClusterHub ? "rgba(17, 18, 20, 0.9)" : "rgba(31, 32, 36, 0.94)";
  ctx.strokeStyle = borderHex || "#d6b88d";
  ctx.lineWidth = isClusterHub ? 2.2 : 1.8;
  ctx.beginPath();
  ctx.roundRect(1.5, 1.5, lw - 3, lh - 3, lh / 2);
  ctx.fill();
  ctx.stroke();

  if (isClusterHub) {
    ctx.fillStyle = borderHex || "#d6b88d";
    ctx.beginPath();
    ctx.arc(padX + 5, lh / 2, 5.5, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.font = font;
  ctx.fillStyle = "#f2ece1";
  ctx.textAlign = isClusterHub ? "left" : "center";
  ctx.textBaseline = "middle";
  ctx.fillText(clipped, isClusterHub ? padX + dotSpace : lw / 2, lh / 2 + 0.5);

  const texture = new THREE.CanvasTexture(canvas);
  texture.minFilter = THREE.LinearFilter;
  const mat = new THREE.SpriteMaterial({
    map: texture,
    transparent: true,
    depthWrite: false,
    opacity: isClusterHub ? 0.92 : 0,
  });
  const sprite = new THREE.Sprite(mat);
  const scale = isClusterHub ? 0.028 : 0.024;
  sprite.scale.set(lw * scale, lh * scale, 1);
  sprite.renderOrder = isClusterHub ? 12 : 10;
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

    const sphereGeo = new THREE.SphereGeometry(0.42, 24, 24);
    const nodeMeshes = new Map();
    const meshList = [];
    const posById = new Map();
    const labelSprites = [];
    const clusterSprites = [];
    const clusterCentroids = new Map();

    nodes.forEach((node, idx) => {
      const colorHex = getClusterColor(node.cluster_id);
      const color = new THREE.Color(colorHex);
      const cCount = clusterCountMap.get(node.cluster_id) || 1;
      const baseRadiusScale = Math.min(1.45, 0.88 + Math.sqrt(cCount) * 0.14);

      const mat = new THREE.MeshStandardMaterial({
        color,
        roughness: 0.38,
        metalness: 0.08,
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

      const entry = clusterCentroids.get(node.cluster_id) || {
        sumX: 0,
        sumY: 0,
        sumZ: 0,
        maxY: -Infinity,
        count: 0,
        label: node.cluster_label || "Topic",
        colorHex,
      };
      entry.sumX += node.x;
      entry.sumY += node.y;
      entry.sumZ += node.z;
      entry.maxY = Math.max(entry.maxY, node.y);
      entry.count += 1;
      clusterCentroids.set(node.cluster_id, entry);

      // Node label sprite (shown on hover or when zoomed close)
      const labelText = `${node.source_file} · p.${node.page ?? 1}`;
      const sprite = createLabelSprite(labelText, colorHex, false);
      sprite.position.set(node.x, node.y + 0.95 * baseRadiusScale, node.z);
      sprite.userData = { chunkId: node.chunk_id, clusterId: node.cluster_id };
      graphGroup.add(sprite);
      labelSprites.push(sprite);
    });

    // Always-visible Topic Cluster Anchor Labels
    for (const [clusterId, info] of clusterCentroids.entries()) {
      const cx = info.sumX / info.count;
      const cz = info.sumZ / info.count;
      const topY = Math.max(info.sumY / info.count + 1.4, info.maxY + 1.2);
      const hubSprite = createLabelSprite(info.label, info.colorHex, true);
      hubSprite.position.set(cx, topY, cz);
      hubSprite.userData = { clusterId, targetOpacity: 0.92 };
      graphGroup.add(hubSprite);
      clusterSprites.push(hubSprite);
    }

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
          opacity: 0.34,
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
      clusterSprites,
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

      for (const cSprite of clusterSprites) {
        const targetOp = cSprite.userData.targetOpacity ?? 0.92;
        cSprite.material.opacity += (targetOp - cSprite.material.opacity) * 0.14;
        cSprite.visible = cSprite.material.opacity > 0.04;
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

    for (const cSprite of ctx.clusterSprites || []) {
      const outside =
        isolatedClusterId !== null && cSprite.userData.clusterId !== isolatedClusterId;
      cSprite.userData.targetOpacity = outside ? 0.15 : 0.94;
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

  const visibleNodes = useMemo(() => {
    return nodes.filter((n) => {
      if (searchQuery?.trim() && !matchedIds.has(n.chunk_id)) return false;
      if (isolatedClusterId !== null && n.cluster_id !== isolatedClusterId) return false;
      return true;
    });
  }, [nodes, searchQuery, matchedIds, isolatedClusterId]);

  const groupedClusters = useMemo(() => {
    const groups = new Map();
    for (const c of clusters) {
      groups.set(c.id, { cluster: c, items: [] });
    }
    for (const n of visibleNodes) {
      if (!groups.has(n.cluster_id)) {
        groups.set(n.cluster_id, {
          cluster: { id: n.cluster_id, label: n.cluster_label || "Topic", chunk_count: 1 },
          items: [],
        });
      }
      groups.get(n.cluster_id).items.push(n);
    }
    return [...groups.values()].filter((g) => g.items.length > 0);
  }, [clusters, visibleNodes]);

  const selectedList = visibleNodes.length > 0 ? visibleNodes : nodes;
  const selectedIndex = selectedNode
    ? selectedList.findIndex((n) => n.chunk_id === selectedNode.chunk_id)
    : -1;

  const stepNode = (delta) => {
    if (!selectedList.length) return;
    const base = selectedIndex >= 0 ? selectedIndex : 0;
    const nextIdx = (base + delta + selectedList.length) % selectedList.length;
    onSelectNode(selectedList[nextIdx]);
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
      {/* 3D Canvas or Clean Topic-Grouped List View */}
      {is2DMode ? (
        <div className="h-full w-full overflow-y-auto px-4 sm:px-6 pt-16 pb-28 max-w-4xl mx-auto space-y-5">
          {groupedClusters.length === 0 ? (
            <div className="py-16 text-center text-[14px] text-[#bdb4a4]">
              No matching notes in this topic or search filter.
            </div>
          ) : (
            groupedClusters.map(({ cluster, items }, gIdx) => {
              const color = getClusterColor(cluster.id);
              return (
                <section
                  key={cluster.id}
                  style={{ "--stagger": `${Math.min(gIdx, 8) * 60}ms` }}
                  className="anim-rise bg-[#1f2024] border border-[#2f3137] rounded-[22px] p-4 sm:p-5 shadow-warm space-y-3"
                >
                  <div className="flex items-center justify-between gap-3 flex-wrap">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span
                        className="w-3 h-3 rounded-full shrink-0"
                        style={{ backgroundColor: color, boxShadow: `0 0 8px ${color}66` }}
                        aria-hidden="true"
                      />
                      <h2 className="font-heading text-[18px] font-semibold text-[#f2ece1] truncate">
                        {cluster.label}
                      </h2>
                      <span className="text-[12px] text-[#878073] shrink-0">
                        {items.length} {items.length === 1 ? "note" : "notes"}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => onQuizMe(cluster.id)}
                      className="min-h-[34px] px-3 rounded-full bg-[#2e2820] border border-[#d6b88d]/30 text-[12px] font-medium text-[#d6b88d] hover:bg-[#d6b88d] hover:text-[#161719] transition-colors cursor-pointer"
                    >
                      Quiz this topic
                    </button>
                  </div>

                  <div role="list" aria-label={cluster.label} className="grid gap-2.5 sm:grid-cols-2">
                    {items.map((n) => {
                      const isSelected = selectedNode?.chunk_id === n.chunk_id;
                      return (
                        <button
                          key={n.chunk_id}
                          type="button"
                          role="listitem"
                          onClick={() => onSelectNode(n)}
                          className={`card-3d-hover text-left rounded-[16px] border p-3.5 cursor-pointer min-h-[44px] ${
                            isSelected
                              ? "border-[#d6b88d] bg-[#2e2820]"
                              : "border-[#2f3137] bg-[#161719]/65 hover:border-[#d6b88d]"
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2 mb-1">
                            <span className="font-medium text-[13.5px] text-[#f2ece1] truncate">
                              {n.source_file}
                            </span>
                            <span className="text-[11px] text-[#878073] shrink-0">
                              p.{n.page ?? 1}
                            </span>
                          </div>
                          <p className="text-[12.5px] text-[#bdb4a4] line-clamp-2">{n.preview}</p>
                        </button>
                      );
                    })}
                  </div>
                </section>
              );
            })
          )}
        </div>
      ) : (
        <div ref={mountRef} className="h-full w-full" aria-label="3D Knowledge Graph Canvas" />
      )}

      {/* Top-left floating status & simple quick-start guidance */}
      <div className="absolute top-4 left-4 z-10 flex items-center gap-2 flex-wrap pointer-events-none">
        <span className="map-glass border border-[#2f3137] rounded-full px-3.5 py-1.5 text-[12px] font-medium text-[#f2ece1] flex items-center gap-2 shadow-warm">
          <span className="w-2 h-2 rounded-full bg-[#6fa388]" aria-hidden="true" />
          {nodes.length} {nodes.length === 1 ? "note" : "notes"} · {clusters.length}{" "}
          {clusters.length === 1 ? "topic" : "topics"}
        </span>
        {!is2DMode && !selectedNode && (
          <span className="hidden sm:inline-flex map-glass border border-[#2f3137] rounded-full px-3.5 py-1.5 text-[12px] text-[#bdb4a4] shadow-warm">
            Click any dot to read · Click a topic below to focus
          </span>
        )}
        {searchQuery?.trim() && (
          <span className="map-glass border border-[#d6b88d]/40 rounded-full px-3.5 py-1.5 text-[12px] font-medium text-[#d6b88d] shadow-warm">
            {matchedIds.size} {matchedIds.size === 1 ? "match" : "matches"}
          </span>
        )}
      </div>

      {/* Informative hover tooltip */}
      {hoveredNode && !is2DMode && (
        <div
          role="tooltip"
          style={{ left: tooltipPos.x, top: tooltipPos.y }}
          className="absolute z-20 pointer-events-none bg-[#1f2024] border border-[#d6b88d]/50 text-[#f2ece1] rounded-[16px] px-3.5 py-2 text-[12px] shadow-warm-lg max-w-[260px] space-y-0.5"
        >
          <div className="flex items-center gap-1.5 font-semibold text-[#d6b88d]">
            <span
              className="w-2 h-2 rounded-full shrink-0"
              style={{ backgroundColor: getClusterColor(hoveredNode.cluster_id) }}
            />
            <span className="truncate">{hoveredNode.cluster_label}</span>
          </div>
          <div className="text-[#f2ece1] truncate">
            {hoveredNode.source_file} · p.{hoveredNode.page ?? 1}
          </div>
          {hoveredNode.preview && (
            <div className="text-[11px] text-[#bdb4a4] line-clamp-2 leading-snug">
              {hoveredNode.preview}
            </div>
          )}
        </div>
      )}

      {/* Bottom-left cluster legend */}
      <div className="absolute bottom-4 left-4 right-4 sm:right-auto z-10 pointer-events-auto">
        <ClusterLegend
          clusters={clusters}
          isolatedClusterId={isolatedClusterId}
          onToggleCluster={handleToggleCluster}
          onClearIsolation={() => setIsolatedClusterId(null)}
        />
      </div>

      {/* Bottom-right glass controls */}
      <div className="absolute bottom-4 right-4 z-10 hidden sm:block">
        <MapControls
          onZoomIn={() => zoomBy(0.76)}
          onZoomOut={() => zoomBy(1.3)}
          onFit={() => {
            setIsolatedClusterId(null);
            fitView();
          }}
          is2DMode={is2DMode}
          onSet2D={setIs2DMode}
          onToggle2D={() => setIs2DMode((v) => !v)}
        />
      </div>

      {/* Compact mobile top-right 3D/List toggle so it never collides with bottom legend */}
      <div className="absolute top-3.5 right-3.5 z-10 sm:hidden">
        <MapControls
          onZoomIn={() => zoomBy(0.76)}
          onZoomOut={() => zoomBy(1.3)}
          onFit={() => {
            setIsolatedClusterId(null);
            fitView();
          }}
          is2DMode={is2DMode}
          onSet2D={setIs2DMode}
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
        nodePositionLabel={
          selectedIndex >= 0 ? `${selectedIndex + 1} of ${selectedList.length}` : undefined
        }
        onPrevNode={selectedList.length > 1 ? () => stepNode(-1) : undefined}
        onNextNode={selectedList.length > 1 ? () => stepNode(1) : undefined}
        onClose={onCloseInspector}
        onAskAbout={onAskAbout}
        onQuizMe={onQuizMe}
      />
    </div>
  );
}
