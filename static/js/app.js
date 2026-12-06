import { AuthController } from "./auth.js";
import { ChatView } from "./chat.js";
import { LibraryView } from "./library.js";
import { KnowledgeMapView } from "./map.js";
import { QuizView } from "./quiz.js";

function escapeHtml(text) {
  const div = document.createElement("div");
  div.textContent = text ?? "";
  return div.innerHTML;
}

function showToast(message, isError = false) {
  const container = document.getElementById("toastContainer");
  const toast = document.createElement("div");
  toast.className = `toast ${isError ? "error" : ""}`;
  toast.textContent = message;
  container.appendChild(toast);
  setTimeout(() => {
    toast.remove();
  }, 4200);
}

const navButtons = document.querySelectorAll(".nav-btn[data-view]");
const views = document.querySelectorAll(".view");
const detailPanel = document.getElementById("detailPanel");
const detailTitle = document.getElementById("detailTitle");
const detailBody = document.getElementById("detailBody");
const closeDetailBtn = document.getElementById("closeDetailBtn");

const uploadModal = document.getElementById("uploadModal");
const uploadDropzone = document.getElementById("uploadDropzone");
const uploadFileInput = document.getElementById("uploadFileInput");
const uploadQueue = document.getElementById("uploadQueue");

function switchView(viewName) {
  navButtons.forEach((btn) => {
    const active = btn.dataset.view === viewName;
    btn.classList.toggle("active", active);
    btn.setAttribute("aria-selected", active ? "true" : "false");
  });
  views.forEach((sec) => {
    sec.classList.toggle("active", sec.id === `view-${viewName}`);
  });
  if (viewName === "map") {
    requestAnimationFrame(() => mapView.resize());
    const copyBtn = detailBody.querySelector("#copyPassageBtn");
    if (copyBtn) {
      copyBtn.addEventListener("click", async () => {
        try {
          await navigator.clipboard.writeText(data.text || "");
          copyBtn.textContent = "Copied!";
          setTimeout(() => {
            copyBtn.textContent = "Copy";
          }, 1400);
        } catch {
          showToast("Could not copy passage.", true);
        }
      });
    }
  }
}

function openUploadModal() {
  uploadModal.classList.remove("hidden");
}

function closeUploadModal() {
  uploadModal.classList.add("hidden");
}

async function inspectChunk(chunkId) {
  if (!chunkId) return;
  detailPanel.classList.remove("collapsed");
  detailTitle.textContent = "Loading passage...";
  detailBody.innerHTML = `<p class="muted">Fetching chunk details...</p>`;

  try {
    const res = await authCtrl.apiFetch(`/api/chunks/${encodeURIComponent(chunkId)}`);
    if (!res.ok) throw new Error("Chunk not found.");
    const data = await res.json();

    detailTitle.textContent = data.source_file;
    const questions = data.questions || [];
    const questionsHtml =
      questions.length > 0
        ? questions
            .map(
              (q) => `
                <div class="detail-question-card">
                  <div style="font-weight:600; color:var(--cyan); margin-bottom:4px;">${escapeHtml(q.question)}</div>
                  <div class="muted" style="font-size:12px;">${escapeHtml((q.answer || "").slice(0, 180))}${(q.answer || "").length > 180 ? "..." : ""}</div>
                </div>
              `
            )
            .join("")
        : `<p class="muted" style="margin:0;">No saved questions have retrieved this chunk yet.</p>`;

    detailBody.innerHTML = `
      <div class="detail-meta-grid">
        <span class="mono-badge">Page ${data.page}</span>
        <span class="mono-badge">Chunk #${data.chunk_index}</span>
        <span class="mono-badge" style="border-color:${escapeHtml(data.cluster_color || "#4cc9f0")};">
          ${escapeHtml(data.cluster_label || `Cluster ${data.cluster_id}`)}
        </span>
      </div>
      <div>
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:6px;">
          <div class="detail-kicker">Passage Text</div>
          <button class="chip-btn" id="copyPassageBtn" type="button">Copy</button>
        </div>
        <div class="detail-passage">${escapeHtml(data.text)}</div>
      </div>
      <div>
        <div class="detail-kicker" style="margin-bottom:6px;">Questions That Retrieved This (${questions.length})</div>
        <div style="display:flex; flex-direction:column; gap:8px;">
          ${questionsHtml}
        </div>
      </div>
    `;
    requestAnimationFrame(() => mapView.resize());
    const copyBtn = detailBody.querySelector("#copyPassageBtn");
    if (copyBtn) {
      copyBtn.addEventListener("click", async () => {
        try {
          await navigator.clipboard.writeText(data.text || "");
          copyBtn.textContent = "Copied!";
          setTimeout(() => {
            copyBtn.textContent = "Copy";
          }, 1400);
        } catch {
          showToast("Could not copy passage.", true);
        }
      });
    }
  } catch (err) {
    detailTitle.textContent = "Source Inspector";
    detailBody.innerHTML = `<p class="muted">${escapeHtml(err.message)}</p>`;
  }
}

closeDetailBtn.addEventListener("click", () => {
  detailPanel.classList.add("collapsed");
  setTimeout(() => mapView.resize(), 220);
});

const mapView = new KnowledgeMapView({
  container: document.getElementById("mapCanvasWrap"),
  emptyStateEl: document.getElementById("mapEmptyState"),
  loadingEl: document.getElementById("mapLoadingOverlay"),
  statsPillEl: document.getElementById("mapStatsPill"),
  statsTextEl: document.getElementById("mapStatsText"),
  legendEl: document.getElementById("mapLegend"),
  legendListEl: document.getElementById("mapLegendList"),
  clearClusterBtn: document.getElementById("mapClearClusterBtn"),
  controlsBarEl: document.getElementById("mapControlsBar"),
  zoomInBtn: document.getElementById("mapZoomInBtn"),
  zoomOutBtn: document.getElementById("mapZoomOutBtn"),
  toggleEdgesBtn: document.getElementById("mapToggleEdgesBtn"),
  autoRotateBtn: document.getElementById("mapAutoRotateBtn"),
  tooltipEl: document.getElementById("mapTooltip"),
  searchInputEl: document.getElementById("mapSearchInput"),
  searchClearBtn: document.getElementById("mapSearchClearBtn"),
  searchMetaEl: document.getElementById("mapSearchMeta"),
  searchCountEl: document.getElementById("mapSearchCount"),
  prevMatchBtn: document.getElementById("mapPrevMatchBtn"),
  nextMatchBtn: document.getElementById("mapNextMatchBtn"),
  resetCamBtn: document.getElementById("mapResetCamBtn"),
  onSelectNode: (chunkId) => inspectChunk(chunkId),
  onRequestUpload: openUploadModal,
  apiFetch: (...args) => authCtrl.apiFetch(...args),
});

const chatView = new ChatView({
  feedEl: document.getElementById("chatFeed"),
  emptyStateEl: document.getElementById("askEmptyState"),
  formEl: document.getElementById("askForm"),
  inputEl: document.getElementById("askInput"),
  topKSelectEl: document.getElementById("askTopK"),
  submitBtn: document.getElementById("askSubmitBtn"),
  modeBadgeEl: document.getElementById("askModeBadge"),
  onInspectChunk: (chunkId) => inspectChunk(chunkId),
  onLocateOnMap: (chunkId) => {
    switchView("map");
    mapView.selectNode(chunkId, { fly: true });
  },
  onNotesUpdated: () => libraryView.refresh(),
  showToast,
  apiFetch: (...args) => authCtrl.apiFetch(...args),
});

const quizView = new QuizView({
  contentEl: document.getElementById("quizContent"),
  emptyStateEl: document.getElementById("quizEmptyState"),
  clusterListEl: document.getElementById("quizClusterList"),
  stageEl: document.getElementById("quizStage"),
  onInspectChunk: (chunkId) => inspectChunk(chunkId),
  onQuizCompleted: () => libraryView.refresh(),
  showToast,
  apiFetch: (...args) => authCtrl.apiFetch(...args),
});

const libraryView = new LibraryView({
  kpisEl: document.getElementById("dashboardKpis"),
  docCountBadgeEl: document.getElementById("docCountBadge"),
  docsWrapEl: document.getElementById("documentsTableWrap"),
  quizAvgBadgeEl: document.getElementById("quizAvgBadge"),
  quizChartWrapEl: document.getElementById("quizChartWrap"),
  quizHistoryListEl: document.getElementById("quizHistoryList"),
  onOpenUpload: openUploadModal,
  onDocumentsChanged: async () => {
    await refreshAll();
  },
  showToast,
  apiFetch: (...args) => authCtrl.apiFetch(...args),
});

const authCtrl = new AuthController({
  overlayEl: document.getElementById("authOverlay"),
  tabSignInBtn: document.getElementById("tabSignIn"),
  tabRegisterBtn: document.getElementById("tabRegister"),
  googleBtn: document.getElementById("googleSignInBtn"),
  formEl: document.getElementById("authForm"),
  nameFieldEl: document.getElementById("authNameField"),
  nameInputEl: document.getElementById("authNameInput"),
  emailInputEl: document.getElementById("authEmailInput"),
  passwordInputEl: document.getElementById("authPasswordInput"),
  errorBoxEl: document.getElementById("authErrorBox"),
  submitBtn: document.getElementById("authSubmitBtn"),
  profileCardEl: document.getElementById("userProfileCard"),
  avatarEl: document.getElementById("userAvatar"),
  userNameEl: document.getElementById("userName"),
  userEmailEl: document.getElementById("userEmail"),
  signOutBtn: document.getElementById("signOutBtn"),
  onAuthenticated: async () => {
    await refreshAll();
  },
  onSignedOut: () => {
    detailPanel.classList.add("collapsed");
    uploadQueue.innerHTML = "";
    mapView.clear();
    chatView.clear();
    quizView.clear();
    libraryView.clear();
  },
});

async function refreshAll() {
  await Promise.all([
    mapView.refresh(),
    chatView.refresh(),
    quizView.refresh(),
    libraryView.refresh(),
  ]);
}

async function checkHealth() {
  try {
    const res = await fetch("/api/health");
    if (!res.ok) return;
    const data = await res.json();
    const pill = document.getElementById("llmStatusPill");
    const statusText = document.getElementById("llmStatusText");
    pill.classList.toggle("llm-live", Boolean(data.has_llm_key));
    const providerLabel = data.llm_provider === "gemini" ? "Gemini" : "Claude";
    statusText.textContent = data.has_llm_key
      ? `${providerLabel} API active`
      : "Passage mode (no key)";
    chatView.setMode(Boolean(data.has_llm_key), data.llm_provider);
  } catch {
    // Ignore transient startup checks
  }
}

async function uploadSingleFile(file) {
  const token = await authCtrl.getIdToken();
  return new Promise((resolve) => {
    const item = document.createElement("div");
    item.className = "upload-item";
    item.innerHTML = `
      <div class="upload-item-row">
        <strong style="min-width:0; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${escapeHtml(file.name)}</strong>
        <span class="mono-badge" data-status>Uploading 0%</span>
      </div>
      <div class="upload-progress-track">
        <div class="upload-progress-bar" data-bar></div>
      </div>
    `;
    uploadQueue.prepend(item);
    const statusEl = item.querySelector("[data-status]");
    const barEl = item.querySelector("[data-bar]");

    const xhr = new XMLHttpRequest();
    xhr.open("POST", "/api/upload");
    if (token) {
      xhr.setRequestHeader("Authorization", `Bearer ${token}`);
    }

    xhr.upload.addEventListener("progress", (e) => {
      if (!e.lengthComputable) return;
      const pct = Math.min(75, Math.round((e.loaded / e.total) * 75));
      barEl.style.width = `${pct}%`;
      statusEl.textContent = `Uploading ${Math.round((e.loaded / e.total) * 100)}%`;
    });

    xhr.upload.addEventListener("load", () => {
      barEl.style.width = "82%";
      statusEl.textContent = "Chunking & embedding...";
    });

    xhr.addEventListener("load", () => {
      let payload = {};
      try {
        payload = JSON.parse(xhr.responseText || "{}");
      } catch {
        payload = {};
      }
      if (xhr.status >= 200 && xhr.status < 300) {
        barEl.style.width = "100%";
        const nChunks = payload.document?.num_chunks ?? 0;
        statusEl.textContent = `Done (${nChunks} chunks)`;
        statusEl.style.color = "var(--emerald)";
        resolve(true);
      } else {
        barEl.style.width = "100%";
        barEl.style.background = "var(--rose)";
        statusEl.textContent = payload.detail || "Upload failed";
        statusEl.style.color = "var(--rose)";
        resolve(false);
      }
    });

    xhr.addEventListener("error", () => {
      barEl.style.width = "100%";
      barEl.style.background = "var(--rose)";
      statusEl.textContent = "Network error";
      statusEl.style.color = "var(--rose)";
      resolve(false);
    });

    const formData = new FormData();
    formData.append("file", file);
    xhr.send(formData);
  });
}

async function handleSelectedFiles(fileList) {
  const files = Array.from(fileList || []);
  if (files.length === 0) return;

  let anySuccess = false;
  for (const file of files) {
    const ok = await uploadSingleFile(file);
    if (ok) anySuccess = true;
  }

  if (anySuccess) {
    await refreshAll();
    showToast("Notes indexed and 3D map updated.");
  }
}

// Navigation & Modal Listeners
navButtons.forEach((btn) => {
  btn.addEventListener("click", () => switchView(btn.dataset.view));
});

document.getElementById("openUploadModalBtn").addEventListener("click", openUploadModal);
document.getElementById("closeUploadModalBtn").addEventListener("click", closeUploadModal);
document.querySelectorAll('[data-action="open-upload"]').forEach((btn) => {
  btn.addEventListener("click", openUploadModal);
});

uploadModal.addEventListener("click", (e) => {
  if (e.target === uploadModal) closeUploadModal();
});

document.getElementById("browseFilesBtn").addEventListener("click", (e) => {
  e.stopPropagation();
  uploadFileInput.click();
});

uploadDropzone.addEventListener("click", () => uploadFileInput.click());
uploadDropzone.addEventListener("keydown", (e) => {
  if (e.key === "Enter" || e.key === " ") {
    e.preventDefault();
    uploadFileInput.click();
  }
});

uploadFileInput.addEventListener("change", () => {
  handleSelectedFiles(uploadFileInput.files);
  uploadFileInput.value = "";
});

["dragenter", "dragover"].forEach((evt) => {
  uploadDropzone.addEventListener(evt, (e) => {
    e.preventDefault();
    uploadDropzone.classList.add("dragover");
  });
});

["dragleave", "drop"].forEach((evt) => {
  uploadDropzone.addEventListener(evt, (e) => {
    e.preventDefault();
    uploadDropzone.classList.remove("dragover");
  });
});

uploadDropzone.addEventListener("drop", (e) => {
  handleSelectedFiles(e.dataTransfer?.files);
});

// Initial load
const initialSlug = window.location.pathname.replace(/^\/+|\/+$/g, "").toLowerCase();
if (["map", "ask", "quiz", "library"].includes(initialSlug)) {
  switchView(initialSlug);
}
checkHealth();
authCtrl.init();
