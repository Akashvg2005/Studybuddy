function escapeHtml(text) {
  const div = document.createElement("div");
  div.textContent = text ?? "";
  return div.innerHTML;
}

function formatShortDate(iso) {
  if (!iso) return "Never reviewed";
  const d = new Date(iso);
  return Number.isNaN(d.getTime()) ? "Never reviewed" : d.toLocaleDateString();
}

export class QuizView {
  constructor({
    contentEl,
    emptyStateEl,
    clusterListEl,
    stageEl,
    onInspectChunk,
    onQuizCompleted,
    showToast,
    apiFetch,
  }) {
    this.contentEl = contentEl;
    this.emptyStateEl = emptyStateEl;
    this.clusterListEl = clusterListEl;
    this.stageEl = stageEl;
    this.onInspectChunk = onInspectChunk;
    this.onQuizCompleted = onQuizCompleted;
    this.showToast = showToast;
    this.apiFetch = apiFetch || ((u, o) => fetch(u, o));

    this.clusters = [];
    this.activeClusterId = null;
    this.currentQuiz = null;
  }

  async refresh() {
    const res = await this.apiFetch("/api/quiz/clusters");
    if (!res.ok) return;
    const { clusters = [] } = await res.json();
    this.clusters = clusters;

    if (clusters.length === 0) {
      this.contentEl.classList.add("hidden");
      this.emptyStateEl.classList.remove("hidden");
      return;
    }

    this.contentEl.classList.remove("hidden");
    this.emptyStateEl.classList.add("hidden");
    this.renderClusterList();
  }

  clear() {
    this.clusters = [];
    this.activeClusterId = null;
    this.currentQuiz = null;
    this.clusterListEl.innerHTML = "";
    this.stageEl.innerHTML = `
      <div class="quiz-placeholder">
        <h3>Choose a cluster on the left</h3>
        <p>StudyBuddy will generate a 5-question check grounded in that cluster's passages.</p>
      </div>
    `;
  }

  renderClusterList() {
    this.clusterListEl.innerHTML = "";
    this.clusters.forEach((cluster, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `cluster-card ${cluster.id === this.activeClusterId ? "active" : ""}`;
      btn.style.setProperty("--stagger", `${Math.min(idx, 8) * 45}ms`);
      const reviewLabel =
        cluster.review_count === 1 ? "1 review" : `${cluster.review_count} reviews`;
      btn.innerHTML = `
        <div class="cluster-card-top">
          <span class="legend-swatch" style="background:${cluster.color}; color:${cluster.color};"></span>
          <span>${escapeHtml(cluster.label)}</span>
        </div>
        <div class="cluster-card-meta">
          <span>${cluster.chunk_count} chunks · ${reviewLabel}</span>
          <span>${formatShortDate(cluster.last_reviewed_at)}</span>
        </div>
      `;
      btn.addEventListener("click", () => this.startQuiz(cluster.id));
      this.clusterListEl.appendChild(btn);
    });
  }

  async startQuiz(clusterId) {
    this.activeClusterId = clusterId;
    this.renderClusterList();
    this.stageEl.innerHTML = `
      <div class="quiz-skeleton">
        <div class="skeleton-bar" style="width:45%; height:20px;"></div>
        <div class="skeleton-bar" style="width:72%; height:13px; margin-bottom:14px;"></div>
        <div class="skeleton-card"></div>
        <div class="skeleton-card"></div>
        <div class="skeleton-card"></div>
      </div>
    `;

    try {
      const res = await this.apiFetch("/api/quiz/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ cluster_id: clusterId, num_questions: 5 }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.detail || "Failed to generate quiz.");
      this.currentQuiz = data;
      this.renderActiveQuiz();
    } catch (err) {
      this.showToast(err.message, true);
      this.stageEl.innerHTML = `
        <div class="quiz-placeholder">
          <h3>Could not start quiz</h3>
          <p>${escapeHtml(err.message)}</p>
        </div>
      `;
    }
  }

  renderActiveQuiz() {
    const quiz = this.currentQuiz;
    if (!quiz) return;

    const form = document.createElement("form");
    form.id = "activeQuizForm";

    const header = document.createElement("div");
    header.className = "view-header";
    header.innerHTML = `
      <div>
        <h2 style="margin:0 0 4px;">${escapeHtml(quiz.cluster_label)}</h2>
        <p class="view-subtitle">${quiz.questions.length} questions · ${
      quiz.used_llm ? "Generated via AI" : "Template-based from notes"
    }</p>
      </div>
    `;
    form.appendChild(header);

    quiz.questions.forEach((q, idx) => {
      const card = document.createElement("div");
      card.className = "quiz-question-card";
      card.style.setProperty("--stagger", `${idx * 55}ms`);

      let inputsHtml = "";
      if (q.options && q.options.length > 0) {
        inputsHtml = `<div class="quiz-options">${q.options
          .map(
            (opt) => `
              <label class="quiz-option">
                <input type="radio" name="q_${escapeHtml(q.id)}" value="${escapeHtml(opt)}" />
                <span>${escapeHtml(opt)}</span>
              </label>
            `
          )
          .join("")}</div>`;
      } else {
        inputsHtml = `
          <input
            type="text"
            class="quiz-short-input"
            name="q_${escapeHtml(q.id)}"
            placeholder="Type your answer..."
            autocomplete="off"
          />
        `;
      }

      card.innerHTML = `
        <p class="quiz-question-title">${idx + 1}. ${escapeHtml(q.question)}</p>
        ${inputsHtml}
      `;
      form.appendChild(card);
    });

    const submitRow = document.createElement("div");
    submitRow.style.display = "flex";
    submitRow.style.justifyContent = "flex-end";
    submitRow.style.marginTop = "12px";
    const submitBtn = document.createElement("button");
    submitBtn.type = "submit";
    submitBtn.className = "btn btn-primary";
    submitBtn.textContent = "Check Answers & Save Score";
    submitRow.appendChild(submitBtn);
    form.appendChild(submitRow);

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const answers = {};
      for (const q of quiz.questions) {
        const field = form.elements[`q_${q.id}`];
        if (!field) continue;
        if (field instanceof RadioNodeList) {
          answers[q.id] = field.value || "";
        } else {
          answers[q.id] = field.value || "";
        }
      }
      submitBtn.disabled = true;
      submitBtn.textContent = "Scoring...";
      await this.submitQuiz(quiz.quiz_id, answers);
    });

    this.stageEl.innerHTML = "";
    this.stageEl.appendChild(form);
  }

  async submitQuiz(quizId, answers) {
    try {
      const res = await this.apiFetch("/api/quiz/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ quiz_id: quizId, answers }),
      });
      const attempt = await res.json();
      if (!res.ok) throw new Error(attempt.detail || "Failed to grade quiz.");
      this.renderResults(attempt);
      await this.refresh();
      if (this.onQuizCompleted) this.onQuizCompleted();
    } catch (err) {
      this.showToast(err.message, true);
    }
  }

  renderResults(attempt) {
    this.stageEl.innerHTML = "";

    const banner = document.createElement("div");
    banner.className = "quiz-result-banner";
    banner.innerHTML = `
      <div>
        <div style="font-size:12px; color:var(--cyan); text-transform:uppercase;">Quiz Complete</div>
        <h2 style="margin:2px 0 0;">${escapeHtml(attempt.cluster_label)}</h2>
      </div>
      <div style="text-align:right;">
        <div style="font-size:24px; font-weight:700; font-family:var(--font-mono);">
          ${attempt.score} / ${attempt.total} (${attempt.percentage}%)
        </div>
        <button class="chip-btn" type="button" id="retakeQuizBtn">New Quiz on Cluster</button>
      </div>
    `;
    this.stageEl.appendChild(banner);
    banner.querySelector("#retakeQuizBtn").addEventListener("click", () => {
      this.startQuiz(attempt.cluster_id);
    });

    (attempt.results || []).forEach((item, idx) => {
      const row = document.createElement("div");
      row.className = `quiz-result-item ${item.is_correct ? "correct" : "incorrect"}`;
      row.innerHTML = `
        <div style="display:flex; justify-content:space-between; gap:10px; margin-bottom:6px;">
          <strong>${idx + 1}. ${escapeHtml(item.question)}</strong>
          <span class="mono-badge">${item.is_correct ? "Correct" : "Incorrect"}</span>
        </div>
        <div style="font-size:13px; margin-bottom:4px;">
          Your answer: <code>${escapeHtml(item.user_answer || "(blank)")}</code> ·
          Correct answer: <code>${escapeHtml(item.correct_answer)}</code>
        </div>
        ${
          item.explanation
            ? `<div class="muted" style="font-size:12.5px; margin-bottom:6px;">${escapeHtml(item.explanation)}</div>`
            : ""
        }
        ${
          item.source_chunk_id
            ? `<button class="chip-btn" type="button" data-source="${escapeHtml(item.source_chunk_id)}">Inspect Source Passage</button>`
            : ""
        }
      `;
      const btn = row.querySelector("[data-source]");
      if (btn && this.onInspectChunk) {
        btn.addEventListener("click", () => this.onInspectChunk(btn.dataset.source));
      }
      this.stageEl.appendChild(row);
    });
  }
}
