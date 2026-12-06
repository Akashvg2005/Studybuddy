import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";

const REDUCED_MOTION = window.matchMedia("(prefers-reduced-motion: reduce)");

function makeLabelSprite(text, colorHex) {
  const canvas = document.createElement("canvas");
  const ctx = canvas.getContext("2d");
  const dpr = 2;
  const font = '600 21px "Inter", system-ui, sans-serif';
  ctx.font = font;
  const paddingX = 22;
  const textWidth = Math.ceil(ctx.measureText(text).width);
  const width = Math.max(120, textWidth + paddingX * 2) * dpr;
  const height = 44 * dpr;
  canvas.width = width;
  canvas.height = height;

  ctx.scale(dpr, dpr);
  const logicalW = width / dpr;
  const logicalH = height / dpr;

  ctx.fillStyle = "rgba(5, 7, 14, 0.9)";
  ctx.strokeStyle = colorHex || "#00b4ff";
  ctx.shadowColor = colorHex || "#00b4ff";
  ctx.shadowBlur = 12;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(1.5, 1.5, logicalW - 3, logicalH - 3, 14);
  ctx.fill();
  ctx.stroke();
  ctx.shadowBlur = 0;

  ctx.font = font;
  ctx.fillStyle = "#f3f7ff";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(text, logicalW / 2, logicalH / 2 + 1);

  const texture = new THREE.CanvasTexture(canvas);
  texture.minFilter = THREE.LinearFilter;
  const material = new THREE.SpriteMaterial({
    map: texture,
    transparent: true,
    depthWrite: false,
  });
  const sprite = new THREE.Sprite(material);
  const worldScale = 0.027;
  sprite.scale.set(logicalW * worldScale, logicalH * worldScale, 1);
  sprite.renderOrder = 10;
  return sprite;
}

function escapeHtml(text) {
  const div = document.createElement("div");
  div.textContent = text ?? "";
  return div.innerHTML;
}

export class KnowledgeMapView {
  constructor({
    container,
    emptyStateEl,
    loadingEl,
    statsPillEl,
    statsTextEl,
    legendEl,
    legendListEl,
    clearClusterBtn,
    controlsBarEl,
    zoomInBtn,
    zoomOutBtn,
    toggleEdgesBtn,
    autoRotateBtn,
    tooltipEl,
    searchInputEl,
    searchClearBtn,
    searchMetaEl,
    searchCountEl,
    prevMatchBtn,
    nextMatchBtn,
    resetCamBtn,
    onSelectNode,
    onRequestUpload,
    apiFetch,
  }) {
    this.container = container;
    this.emptyStateEl = emptyStateEl;
    this.loadingEl = loadingEl;
    this.statsPillEl = statsPillEl;
    this.statsTextEl = statsTextEl;
    this.legendEl = legendEl;
    this.legendListEl = legendListEl;
    this.clearClusterBtn = clearClusterBtn;
    this.controlsBarEl = controlsBarEl;
    this.zoomInBtn = zoomInBtn;
    this.zoomOutBtn = zoomOutBtn;
    this.toggleEdgesBtn = toggleEdgesBtn;
    this.autoRotateBtn = autoRotateBtn;
    this.tooltipEl = tooltipEl;
    this.searchInputEl = searchInputEl;
    this.searchClearBtn = searchClearBtn;
    this.searchMetaEl = searchMetaEl;
    this.searchCountEl = searchCountEl;
    this.prevMatchBtn = prevMatchBtn;
    this.nextMatchBtn = nextMatchBtn;
    this.resetCamBtn = resetCamBtn;
    this.onSelectNode = onSelectNode;
    this.onRequestUpload = onRequestUpload;
    this.apiFetch = apiFetch || ((u, o) => fetch(u, o));

    this.nodes = [];
    this.clusters = [];
    this.edges = [];
    this.neighborMap = new Map();
    this.nodeMeshes = new Map();
    this.meshList = [];
    this.edgeLines = null;
    this.showEdges = true;
    this.selectedId = null;
    this.hoveredId = null;
    this.focusedClusterId = null;
    this.matchedIds = [];
    this.activeMatchIdx = 0;

    this.entranceStart = null;
    this.cameraAnim = null;
    this.pointerDownPos = null;
    this.raycaster = new THREE.Raycaster();
    this.pointer = new THREE.Vector2();

    this._initScene();
    this._bindEvents();
    this._animate();
  }

  _initScene() {
    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color("#05070e");

    const width = Math.max(1, this.container.clientWidth);
    const height = Math.max(1, this.container.clientHeight);
    this.camera = new THREE.PerspectiveCamera(52, width / height, 0.1, 400);
    this.camera.position.set(0, 8, 28);

    this.renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: "high-performance" });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.setSize(width, height);
    this.container.appendChild(this.renderer.domElement);

    this.controls = new OrbitControls(this.camera, this.renderer.domElement);
    this.controls.enableDamping = !REDUCED_MOTION.matches;
    this.controls.dampingFactor = 0.07;
    this.controls.minDistance = 3.5;
    this.controls.maxDistance = 95;
    this.controls.autoRotate = false;
    this.controls.autoRotateSpeed = 0.65;

    const ambient = new THREE.AmbientLight(0xd6ebff, 0.88);
    const keyLight = new THREE.DirectionalLight(0x00b4ff, 1.25);
    keyLight.position.set(14, 22, 16);
    const rimLight = new THREE.DirectionalLight(0xff6b35, 1.05);
    rimLight.position.set(-16, -10, -14);
    this.scene.add(ambient, keyLight, rimLight);

    // Dual-tone Electric Blue & Sunset Orange ambient dust
    const dustCount = 240;
    const dustPositions = new Float32Array(dustCount * 3);
    const dustColors = new Float32Array(dustCount * 3);
    const cBlue = new THREE.Color("#00b4ff");
    const cOrange = new THREE.Color("#ff6b35");
    for (let i = 0; i < dustCount; i++) {
      dustPositions[i * 3] = (Math.random() - 0.5) * 90;
      dustPositions[i * 3 + 1] = (Math.random() - 0.5) * 90;
      dustPositions[i * 3 + 2] = (Math.random() - 0.5) * 90;
      const col = i % 3 === 0 ? cOrange : cBlue;
      dustColors[i * 3] = col.r;
      dustColors[i * 3 + 1] = col.g;
      dustColors[i * 3 + 2] = col.b;
    }
    const dustGeo = new THREE.BufferGeometry();
    dustGeo.setAttribute("position", new THREE.BufferAttribute(dustPositions, 3));
    dustGeo.setAttribute("color", new THREE.BufferAttribute(dustColors, 3));
    const dustMat = new THREE.PointsMaterial({
      size: 0.14,
      vertexColors: true,
      transparent: true,
      opacity: 0.42,
    });
    this.scene.add(new THREE.Points(dustGeo, dustMat));

    this.graphGroup = new THREE.Group();
    this.scene.add(this.graphGroup);
    this.sphereGeo = new THREE.SphereGeometry(0.36, 20, 20);
  }

  _bindEvents() {
    const dom = this.renderer.domElement;

    dom.addEventListener("pointerdown", (e) => {
      this.pointerDownPos = { x: e.clientX, y: e.clientY };
    });

    dom.addEventListener("pointerleave", () => {
      this._hideTooltip();
      if (this.hoveredId !== null) {
        this.hoveredId = null;
        this._refreshNodeStyles();
      }
    });

    dom.addEventListener("pointermove", (e) => {
      const rect = dom.getBoundingClientRect();
      this.pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      this.pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      this.raycaster.setFromCamera(this.pointer, this.camera);
      const hits = this.raycaster.intersectObjects(this.meshList, false);

      if (hits.length > 0) {
        const hitNode = hits[0].object.userData.node;
        dom.style.cursor = "pointer";
        if (this.hoveredId !== hitNode.chunk_id) {
          this.hoveredId = hitNode.chunk_id;
          this._refreshNodeStyles();
        }
        this._showTooltip(hitNode, e.clientX - rect.left, e.clientY - rect.top, rect);
      } else {
        dom.style.cursor = "grab";
        this._hideTooltip();
        if (this.hoveredId !== null) {
          this.hoveredId = null;
          this._refreshNodeStyles();
        }
      }
    });

    dom.addEventListener("pointerup", (e) => {
      if (!this.pointerDownPos) return;
      const dx = e.clientX - this.pointerDownPos.x;
      const dy = e.clientY - this.pointerDownPos.y;
      this.pointerDownPos = null;
      if (Math.hypot(dx, dy) > 5) return;

      const rect = dom.getBoundingClientRect();
      this.pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      this.pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      this.raycaster.setFromCamera(this.pointer, this.camera);
      const hits = this.raycaster.intersectObjects(this.meshList, false);
      if (hits.length > 0) {
        const chunkId = hits[0].object.userData.chunkId;
        this.selectNode(chunkId, { fly: false });
      }
    });

    this.searchInputEl.addEventListener("input", () => this._applySearch());
    this.searchClearBtn.addEventListener("click", () => {
      this.searchInputEl.value = "";
      this._applySearch();
    });
    this.prevMatchBtn.addEventListener("click", () => this._stepMatch(-1));
    this.nextMatchBtn.addEventListener("click", () => this._stepMatch(1));
    this.resetCamBtn.addEventListener("click", () => {
      this.focusedClusterId = null;
      this._updateLegendActiveState();
      this._refreshNodeStyles();
      this.resetCamera();
    });

    if (this.clearClusterBtn) {
      this.clearClusterBtn.addEventListener("click", () => {
        this.focusedClusterId = null;
        this._updateLegendActiveState();
        this._refreshNodeStyles();
        this.resetCamera();
      });
    }

    if (this.zoomInBtn) {
      this.zoomInBtn.addEventListener("click", () => this._zoomBy(0.75));
    }
    if (this.zoomOutBtn) {
      this.zoomOutBtn.addEventListener("click", () => this._zoomBy(1.33));
    }
    if (this.toggleEdgesBtn) {
      this.toggleEdgesBtn.addEventListener("click", () => {
        this.showEdges = !this.showEdges;
        if (this.edgeLines) this.edgeLines.visible = this.showEdges;
        this.toggleEdgesBtn.textContent = this.showEdges ? "Links: On" : "Links: Off";
        this.toggleEdgesBtn.classList.toggle("active", this.showEdges);
      });
    }
    if (this.autoRotateBtn) {
      this.autoRotateBtn.addEventListener("click", () => {
        this.controls.autoRotate = !this.controls.autoRotate;
        this.autoRotateBtn.textContent = this.controls.autoRotate ? "Orbit: On" : "Orbit: Off";
        this.autoRotateBtn.classList.toggle("active", this.controls.autoRotate);
      });
    }

    const observer = new ResizeObserver(() => this.resize());
    observer.observe(this.container);
  }

  _showTooltip(node, x, y, rect) {
    if (!this.tooltipEl) return;
    this.tooltipEl.innerHTML = `
      <div class="tooltip-top">
        <span class="legend-swatch" style="background:${node.color}; color:${node.color};"></span>
        <strong class="tooltip-file">${escapeHtml(node.source_file)}</strong>
        <span class="mono-badge" style="padding:1px 7px; font-size:10.5px;">p.${node.page}</span>
      </div>
      <div class="tooltip-cluster">${escapeHtml(node.cluster_label)}</div>
      <div class="tooltip-preview">${escapeHtml(node.preview)}</div>
    `;
    this.tooltipEl.classList.remove("hidden");
    const pad = 16;
    const maxLeft = Math.max(pad, rect.width - 290);
    const maxTop = Math.max(pad, rect.height - 130);
    this.tooltipEl.style.left = `${Math.min(maxLeft, x + 16)}px`;
    this.tooltipEl.style.top = `${Math.min(maxTop, y + 16)}px`;
  }

  _hideTooltip() {
    if (this.tooltipEl) this.tooltipEl.classList.add("hidden");
  }

  _zoomBy(factor) {
    const offset = this.camera.position.clone().sub(this.controls.target);
    const nextLen = THREE.MathUtils.clamp(offset.length() * factor, 4, 85);
    offset.setLength(nextLen);
    this.camera.position.copy(this.controls.target).add(offset);
    this.controls.update();
  }

  resize() {
    const width = Math.max(1, this.container.clientWidth);
    const height = Math.max(1, this.container.clientHeight);
    this.camera.aspect = width / height;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(width, height);
  }

  async refresh() {
    if (this.loadingEl) this.loadingEl.classList.remove("hidden");
    try {
      const res = await this.apiFetch("/api/map");
      if (!res.ok) return;
      const data = await res.json();
      this.renderGraph(data);
    } finally {
      if (this.loadingEl) this.loadingEl.classList.add("hidden");
    }
  }

  clear() {
    this.selectedId = null;
    this.focusedClusterId = null;
    this._hideTooltip();
    this.renderGraph({ nodes: [], clusters: [], edges: [] });
  }

  renderGraph({ nodes = [], clusters = [], edges = [] }) {
    this.nodes = nodes;
    this.clusters = clusters;
    this.edges = edges;
    this.edgeLines = null;
    this.neighborMap.clear();

    for (const edge of edges) {
      if (!this.neighborMap.has(edge.source)) this.neighborMap.set(edge.source, new Set());
      if (!this.neighborMap.has(edge.target)) this.neighborMap.set(edge.target, new Set());
      this.neighborMap.get(edge.source).add(edge.target);
      this.neighborMap.get(edge.target).add(edge.source);
    }

    while (this.graphGroup.children.length > 0) {
      const child = this.graphGroup.children[0];
      this.graphGroup.remove(child);
      if (child.material) {
        if (child.material.map) child.material.map.dispose();
        child.material.dispose();
      }
      if (child.geometry && child.geometry !== this.sphereGeo) {
        child.geometry.dispose();
      }
    }
    this.nodeMeshes.clear();
    this.meshList = [];

    const hasNodes = nodes.length > 0;
    this.emptyStateEl.classList.toggle("hidden", hasNodes);
    this.legendEl.classList.toggle("hidden", !hasNodes);
    if (this.statsPillEl) this.statsPillEl.classList.toggle("hidden", !hasNodes);
    if (this.controlsBarEl) this.controlsBarEl.classList.toggle("hidden", !hasNodes);

    if (!hasNodes) return;

    if (this.statsTextEl) {
      const docCount = new Set(nodes.map((n) => n.doc_id)).size;
      this.statsTextEl.textContent = `${nodes.length} concepts · ${clusters.length} topics · ${docCount} ${docCount === 1 ? "doc" : "docs"}`;
    }

    const clusterMaxY = new Map();
    const posById = new Map();
    nodes.forEach((node, idx) => {
      const color = new THREE.Color(node.color || "#00b4ff");
      const mat = new THREE.MeshStandardMaterial({
        color,
        emissive: color.clone().multiplyScalar(0.28),
        roughness: 0.32,
        metalness: 0.18,
        transparent: true,
        opacity: 0.95,
      });
      const mesh = new THREE.Mesh(this.sphereGeo, mat);
      mesh.position.set(node.x, node.y, node.z);
      if (!REDUCED_MOTION.matches) {
        mesh.scale.setScalar(0.01);
      }
      mesh.userData = {
        chunkId: node.chunk_id,
        node,
        baseColor: color,
        orderIndex: idx,
        targetScale: 1.0,
      };
      this.graphGroup.add(mesh);
      this.nodeMeshes.set(node.chunk_id, mesh);
      this.meshList.push(mesh);
      posById.set(node.chunk_id, mesh.position);

      const prevMax = clusterMaxY.get(node.cluster_id);
      if (prevMax === undefined || node.y > prevMax) {
        clusterMaxY.set(node.cluster_id, node.y);
      }
    });

    if (edges.length > 0) {
      const linePositions = [];
      for (const edge of edges) {
        const a = posById.get(edge.source);
        const b = posById.get(edge.target);
        if (!a || !b) continue;
        linePositions.push(a.x, a.y, a.z, b.x, b.y, b.z);
      }
      if (linePositions.length > 0) {
        const lineGeo = new THREE.BufferGeometry();
        lineGeo.setAttribute("position", new THREE.Float32BufferAttribute(linePositions, 3));
        const lineMat = new THREE.LineBasicMaterial({
          color: 0x00b4ff,
          transparent: true,
          opacity: 0.22,
        });
        this.edgeLines = new THREE.LineSegments(lineGeo, lineMat);
        this.edgeLines.visible = this.showEdges;
        this.graphGroup.add(this.edgeLines);
      }
    }

    this.legendListEl.innerHTML = "";
    for (const cluster of clusters) {
      const [cx, cy, cz] = cluster.center || [0, 0, 0];
      const topY = clusterMaxY.has(cluster.id) ? Math.max(cy + 1.6, clusterMaxY.get(cluster.id) + 1.45) : cy + 1.85;
      const sprite = makeLabelSprite(cluster.label, cluster.color);
      sprite.position.set(cx, topY, cz);
      this.graphGroup.add(sprite);

      const li = document.createElement("li");
      li.className = "legend-item";
      li.dataset.clusterId = String(cluster.id);
      li.innerHTML = `
        <span class="legend-swatch" style="background:${cluster.color}; color:${cluster.color};"></span>
        <span class="legend-name" title="${escapeHtml(cluster.label)}">${escapeHtml(cluster.label)}</span>
        <span class="legend-count">${cluster.chunk_count}</span>
      `;
      li.addEventListener("click", () => {
        if (this.focusedClusterId === cluster.id) {
          this.focusedClusterId = null;
          this.resetCamera();
        } else {
          this.focusedClusterId = cluster.id;
          this.flyTo(new THREE.Vector3(cx, cy, cz), 13.5);
        }
        this._updateLegendActiveState();
        this._refreshNodeStyles();
      });
      this.legendListEl.appendChild(li);
    }

    this._updateLegendActiveState();
    this.entranceStart = REDUCED_MOTION.matches ? null : performance.now();

    if (this.searchInputEl.value.trim()) {
      this._applySearch();
    } else {
      this._refreshNodeStyles();
      this.resetCamera();
    }
  }

  _updateLegendActiveState() {
    if (this.clearClusterBtn) {
      this.clearClusterBtn.classList.toggle("hidden", this.focusedClusterId === null);
    }
    this.legendListEl.querySelectorAll(".legend-item").forEach((el) => {
      const cid = Number(el.dataset.clusterId);
      el.classList.toggle("active", this.focusedClusterId === cid);
    });
  }

  selectNode(chunkId, { fly = true } = {}) {
    if (!this.nodeMeshes.has(chunkId)) return;
    this.selectedId = chunkId;
    this._refreshNodeStyles();
    if (fly) {
      const mesh = this.nodeMeshes.get(chunkId);
      this.flyTo(mesh.position.clone(), 9.0);
    }
    if (this.onSelectNode) {
      this.onSelectNode(chunkId);
    }
  }

  _applySearch() {
    const q = this.searchInputEl.value.trim().toLowerCase();
    if (!q) {
      this.matchedIds = [];
      this.activeMatchIdx = 0;
      this.searchClearBtn.classList.add("hidden");
      this.searchMetaEl.classList.add("hidden");
      this._refreshNodeStyles();
      return;
    }

    this.searchClearBtn.classList.remove("hidden");
    this.matchedIds = this.nodes
      .filter((n) => {
        const hay = `${n.text} ${n.source_file} ${n.cluster_label}`.toLowerCase();
        return hay.includes(q);
      })
      .map((n) => n.chunk_id);

    this.activeMatchIdx = 0;
    this.searchMetaEl.classList.remove("hidden");
    this.searchCountEl.textContent =
      this.matchedIds.length === 1 ? "1 match" : `${this.matchedIds.length} matches`;

    this._refreshNodeStyles();
    if (this.matchedIds.length > 0) {
      const targetMesh = this.nodeMeshes.get(this.matchedIds[0]);
      if (targetMesh) {
        this.flyTo(targetMesh.position.clone(), 9.5);
      }
    }
  }

  _stepMatch(delta) {
    if (this.matchedIds.length === 0) return;
    this.activeMatchIdx =
      (this.activeMatchIdx + delta + this.matchedIds.length) % this.matchedIds.length;
    const targetId = this.matchedIds[this.activeMatchIdx];
    const targetMesh = this.nodeMeshes.get(targetId);
    if (targetMesh) {
      this.flyTo(targetMesh.position.clone(), 9.5);
      this.selectNode(targetId, { fly: false });
    }
  }

  _refreshNodeStyles() {
    const hasSearch = this.searchInputEl.value.trim().length > 0;
    const matchSet = new Set(this.matchedIds);
    const activeMatchId = this.matchedIds[this.activeMatchIdx] || null;
    const selectedNeighbors = this.selectedId
      ? this.neighborMap.get(this.selectedId) || new Set()
      : new Set();

    for (const [cid, mesh] of this.nodeMeshes.entries()) {
      const node = mesh.userData.node;
      const isSelected = cid === this.selectedId;
      const isHovered = cid === this.hoveredId;
      const isNeighbor = selectedNeighbors.has(cid);
      const isMatch = matchSet.has(cid);
      const isActiveMatch = cid === activeMatchId;
      const outsideFocusedCluster =
        this.focusedClusterId !== null && node.cluster_id !== this.focusedClusterId;

      let targetScale = 1.0;
      if (isSelected || isActiveMatch) {
        targetScale = 1.75;
        mesh.material.opacity = 1.0;
        mesh.material.emissive.copy(mesh.userData.baseColor).multiplyScalar(0.95);
      } else if (isHovered) {
        targetScale = 1.48;
        mesh.material.opacity = 1.0;
        mesh.material.emissive.copy(mesh.userData.baseColor).multiplyScalar(0.78);
      } else if (hasSearch) {
        if (isMatch) {
          targetScale = 1.42;
          mesh.material.opacity = 1.0;
          mesh.material.emissive.copy(mesh.userData.baseColor).multiplyScalar(0.68);
        } else {
          targetScale = 0.65;
          mesh.material.opacity = 0.2;
          mesh.material.emissive.copy(mesh.userData.baseColor).multiplyScalar(0.05);
        }
      } else if (outsideFocusedCluster) {
        targetScale = 0.68;
        mesh.material.opacity = 0.2;
        mesh.material.emissive.copy(mesh.userData.baseColor).multiplyScalar(0.06);
      } else if (isNeighbor) {
        targetScale = 1.32;
        mesh.material.opacity = 1.0;
        mesh.material.emissive.copy(mesh.userData.baseColor).multiplyScalar(0.62);
      } else {
        targetScale = 1.0;
        mesh.material.opacity = 0.94;
        mesh.material.emissive.copy(mesh.userData.baseColor).multiplyScalar(0.28);
      }

      mesh.userData.targetScale = targetScale;
      if (this.entranceStart === null) {
        mesh.scale.setScalar(targetScale);
      }
    }
  }

  flyTo(targetVec, distance = 11) {
    const dir = this.camera.position.clone().sub(this.controls.target);
    if (dir.lengthSq() < 0.01) dir.set(0, 0.4, 1);
    dir.normalize().multiplyScalar(distance);
    const endPos = targetVec.clone().add(dir);

    if (REDUCED_MOTION.matches) {
      this.controls.target.copy(targetVec);
      this.camera.position.copy(endPos);
      this.controls.update();
      return;
    }

    this.cameraAnim = {
      startTime: performance.now(),
      duration: 520,
      startPos: this.camera.position.clone(),
      endPos,
      startTarget: this.controls.target.clone(),
      endTarget: targetVec.clone(),
    };
  }

  resetCamera() {
    if (this.nodes.length === 0) {
      this.flyTo(new THREE.Vector3(0, 0, 0), 28);
      return;
    }
    const box = new THREE.Box3();
    for (const mesh of this.meshList) {
      box.expandByPoint(mesh.position);
    }
    const center = box.getCenter(new THREE.Vector3());
    const size = box.getSize(new THREE.Vector3());
    const radius = Math.max(4, size.length() * 0.5);
    const dist = Math.min(48, Math.max(12, radius * 2.1));
    this.flyTo(center, dist);
  }

  _animate() {
    requestAnimationFrame(() => this._animate());

    if (this.entranceStart !== null) {
      const elapsed = performance.now() - this.entranceStart;
      let allDone = true;
      for (const mesh of this.meshList) {
        const delay = Math.min(240, mesh.userData.orderIndex * 18);
        const t = Math.max(0, Math.min(1, (elapsed - delay) / 360));
        if (t < 1) allDone = false;
        const ease = 1 - Math.pow(1 - t, 3);
        const s = Math.max(0.01, (mesh.userData.targetScale || 1.0) * ease);
        mesh.scale.setScalar(s);
      }
      if (allDone) {
        this.entranceStart = null;
      }
    }

    if (this.cameraAnim) {
      const now = performance.now();
      const t = Math.min(1, (now - this.cameraAnim.startTime) / this.cameraAnim.duration);
      const ease = 1 - Math.pow(1 - t, 3);
      this.camera.position.lerpVectors(this.cameraAnim.startPos, this.cameraAnim.endPos, ease);
      this.controls.target.lerpVectors(this.cameraAnim.startTarget, this.cameraAnim.endTarget, ease);
      if (t >= 1) this.cameraAnim = null;
    }

    if (
      !REDUCED_MOTION.matches &&
      this.entranceStart === null &&
      this.selectedId &&
      this.nodeMeshes.has(this.selectedId)
    ) {
      const pulse = 1.75 + Math.sin(performance.now() * 0.005) * 0.18;
      this.nodeMeshes.get(this.selectedId).scale.setScalar(pulse);
    }

    this.controls.update();
    this.renderer.render(this.scene, this.camera);
  }
}
