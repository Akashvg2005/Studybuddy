function escapeHtml(text) {
  const div = document.createElement("div");
  div.textContent = text ?? "";
  return div.innerHTML;
}

function formatDate(iso) {
  if (!iso) return "Not yet";
  const d = new Date(iso);
  return Number.isNaN(d.getTime()) ? "Not yet" : d.toLocaleDateString();
}

export class LibraryView {
  constructor({
    kpisEl,
    docCountBadgeEl,
    docsWrapEl,
    quizAvgBadgeEl,
    quizChartWrapEl,
    quizHistoryListEl,
    onOpenUpload,
    onDocumentsChanged,
    showToast,
    apiFetch,
  }) {
    this.kpisEl = kpisEl;
    this.docCountBadgeEl = docCountBadgeEl;
    this.docsWrapEl = docsWrapEl;
    this.quizAvgBadgeEl = quizAvgBadgeEl;
    this.quizChartWrapEl = quizChartWrapEl;
    this.quizHistoryListEl = quizHistoryListEl;
    this.onOpenUpload = onOpenUpload;
    this.onDocumentsChanged = onDocumentsChanged;
    this.showToast = showToast;
    this.apiFetch = apiFetch || ((u, o) => fetch(u, o));
  }

  async refresh() {
    const res = await this.apiFetch("/api/dashboard");
    if (!res.ok) return;
    const data = await res.json();
    this.render(data);
  }

  clear() {
    this.render({ summary: {}, documents: [], quiz_history: [] });
  }

  render({ summary = {}, documents = [], quiz_history = [] }) {
    this.kpisEl.innerHTML = `
      <div class="kpi-card glass-panel" style="--stagger:0ms">
        <div class="kpi-label">Documents</div>
        <div class="kpi-value">${summary.total_documents ?? 0}</div>
      </div>
      <div class="kpi-card glass-panel" style="--stagger:50ms">
        <div class="kpi-label">Indexed Chunks</div>
        <div class="kpi-value">${summary.total_chunks ?? 0}</div>
      </div>
      <div class="kpi-card glass-panel" style="--stagger:100ms">
        <div class="kpi-label">Saved Q&amp;A Notes</div>
        <div class="kpi-value">${summary.total_notes ?? 0}</div>
      </div>
      <div class="kpi-card glass-panel" style="--stagger:150ms">
        <div class="kpi-label">Quizzes Taken</div>
        <div class="kpi-value">${summary.total_quizzes ?? 0}</div>
      </div>
    `;

    this.docCountBadgeEl.textContent =
      documents.length === 1 ? "1 file" : `${documents.length} files`;

    if (documents.length === 0) {
      this.docsWrapEl.innerHTML = `
        <div style="text-align:center; padding:28px 16px;">
          <p class="muted" style="margin:0 0 14px;">
            No study documents uploaded yet. Upload a PDF, Markdown, or text file to start building your knowledge map.
          </p>
          <button class="btn btn-primary" type="button" id="libUploadEmptyBtn">Upload Your First File</button>
        </div>
      `;
      this.docsWrapEl
        .querySelector("#libUploadEmptyBtn")
        .addEventListener("click", () => this.onOpenUpload && this.onOpenUpload());
    } else {
      const rows = documents
        .map(
          (doc) => `
            <tr>
              <td>
                <strong>${escapeHtml(doc.filename)}</strong>
                <span class="mono-badge" style="margin-left:6px;">.${escapeHtml(doc.file_type)}</span>
              </td>
              <td style="font-family:var(--font-mono);">${doc.num_chunks}</td>
              <td class="muted">${formatDate(doc.last_studied_at)}</td>
              <td style="text-align:right;">
                <button class="btn btn-danger" type="button" data-delete-doc="${escapeHtml(doc.id)}">
                  Remove
                </button>
              </td>
            </tr>
          `
        )
        .join("");

      this.docsWrapEl.innerHTML = `
        <table class="doc-table">
          <thead>
            <tr>
              <th>Document</th>
              <th>Chunks</th>
              <th>Last Studied</th>
              <th></th>
            </tr>
          </thead>
          <tbody>${rows}</tbody>
        </table>
      `;

      this.docsWrapEl.querySelectorAll("[data-delete-doc]").forEach((btn) => {
        btn.addEventListener("click", () => this.deleteDocument(btn.dataset.deleteDoc));
      });
    }

    const avg = summary.average_quiz_score;
    this.quizAvgBadgeEl.textContent = avg !== null && avg !== undefined ? `Avg: ${avg}%` : "Avg: —";
    this.renderQuizChart(quiz_history);
    this.renderQuizHistory(quiz_history);
  }

  renderQuizChart(history) {
    if (!history.length) {
      this.quizChartWrapEl.innerHTML = `
        <p class="muted" style="padding:20px 0; text-align:center;">
          Complete a cluster quiz to track your score progression over time.
        </p>
      `;
      return;
    }

    const w = 480;
    const h = 165;
    const padX = 34;
    const padY = 18;
    const innerW = w - padX * 2;
    const innerH = h - padY * 2;

    const points = history.map((item, idx) => {
      const x =
        history.length === 1
          ? padX + innerW / 2
          : padX + (idx / (history.length - 1)) * innerW;
      const y = padY + (1 - Math.max(0, Math.min(100, item.percentage)) / 100) * innerH;
      return { x, y, item };
    });

    const polyPoints = points.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(" ");
    const areaPoints =
      points.length >= 2
        ? `${points[0].x.toFixed(1)},${padY + innerH} ${polyPoints} ${points[points.length - 1].x.toFixed(1)},${padY + innerH}`
        : "";

    const gridLines = [0, 50, 100]
      .map((pct) => {
        const y = padY + (1 - pct / 100) * innerH;
        return `
          <line x1="${padX}" y1="${y}" x2="${w - padX}" y2="${y}" stroke="rgba(255,255,255,0.09)" stroke-dasharray="3 3" />
          <text x="${padX - 8}" y="${y + 4}" text-anchor="end" fill="#98a4c7" font-size="10" font-family="JetBrains Mono, monospace">${pct}%</text>
        `;
      })
      .join("");

    const dots = points
      .map(
        (p, idx) => `
          <circle cx="${p.x}" cy="${p.y}" r="4.8" fill="#ff6b35" stroke="#05070e" stroke-width="2">
            <title>#${idx + 1} ${escapeHtml(p.item.cluster_label)}: ${p.item.score}/${p.item.total} (${p.item.percentage}%)</title>
          </circle>
        `
      )
      .join("");

    this.quizChartWrapEl.innerHTML = `
      <svg class="quiz-chart-svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="Quiz scores over time">
        <defs>
          <linearGradient id="scoreAreaGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#00b4ff" stop-opacity="0.38" />
            <stop offset="100%" stop-color="#ff6b35" stop-opacity="0.06" />
          </linearGradient>
          <linearGradient id="scoreLineGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stop-color="#00b4ff" />
            <stop offset="100%" stop-color="#ff6b35" />
          </linearGradient>
        </defs>
        ${gridLines}
        ${areaPoints ? `<polygon points="${areaPoints}" fill="url(#scoreAreaGrad)" />` : ""}
        ${points.length >= 2 ? `<polyline fill="none" stroke="url(#scoreLineGrad)" stroke-width="2.8" points="${polyPoints}" />` : ""}
        ${dots}
      </svg>
    `;
  }

  renderQuizHistory(history) {
    if (!history.length) {
      this.quizHistoryListEl.innerHTML = "";
      return;
    }

    const recent = [...history].reverse().slice(0, 6);
    this.quizHistoryListEl.innerHTML = `
      <div class="quiz-history-items">
        ${recent
          .map(
            (a) => `
              <div class="quiz-history-row">
                <span style="min-width:0; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">
                  ${escapeHtml(a.cluster_label)}
                </span>
                <span class="mono-badge">${a.score}/${a.total} · ${a.percentage}%</span>
              </div>
            `
          )
          .join("")}
      </div>
    `;
  }

  async deleteDocument(docId) {
    try {
      const res = await this.apiFetch(`/api/documents/${encodeURIComponent(docId)}`, {
        method: "DELETE",
      });
      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.detail || "Delete failed.");
      }
      this.showToast("Document removed and map updated.");
      if (this.onDocumentsChanged) await this.onDocumentsChanged();
    } catch (err) {
      this.showToast(err.message, true);
    }
  }
}
