function escapeHtml(text) {
  const div = document.createElement("div");
  div.textContent = text ?? "";
  return div.innerHTML;
}

function formatDate(iso) {
  if (!iso) return "";
  const d = new Date(iso);
  return Number.isNaN(d.getTime())
    ? ""
    : d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

function renderInlineMarkdown(escapedLine, citationCount) {
  let out = escapedLine;
  // Inline code
  out = out.replace(/`([^`]+)`/g, '<code class="inline-code">$1</code>');
  // Bold
  out = out.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
  // Italic
  out = out.replace(/(^|[^*])\*([^*]+)\*(?!\*)/g, "$1<em>$2</em>");
  // Clickable inline citations [1], [2]...
  if (citationCount > 0) {
    out = out.replace(/\[(\d+)\]/g, (match, numStr) => {
      const idx = Number(numStr);
      if (idx >= 1 && idx <= citationCount) {
        return `<button class="inline-cit-pill" type="button" data-cit-jump="${idx - 1}" title="Jump to source [${idx}]">[${idx}]</button>`;
      }
      return match;
    });
  }
  return out;
}

function renderMarkdown(rawText, citationCount = 0) {
  const text = (rawText || "").replace(/\r\n/g, "\n");
  const segments = [];
  const fenceRe = /```([a-zA-Z0-9_-]*)\n([\s\S]*?)```/g;
  let lastIndex = 0;
  let match;

  while ((match = fenceRe.exec(text)) !== null) {
    if (match.index > lastIndex) {
      segments.push({ type: "text", content: text.slice(lastIndex, match.index) });
    }
    segments.push({
      type: "code",
      lang: match[1] || "code",
      content: match[2].replace(/\n$/, ""),
    });
    lastIndex = fenceRe.lastIndex;
  }
  if (lastIndex < text.length) {
    segments.push({ type: "text", content: text.slice(lastIndex) });
  }

  return segments
    .map((seg) => {
      if (seg.type === "code") {
        const escapedCode = escapeHtml(seg.content);
        const escapedLang = escapeHtml(seg.lang);
        return `
          <div class="md-code-block">
            <div class="md-code-header">
              <span>${escapedLang}</span>
              <button class="chip-btn md-copy-code" type="button">Copy</button>
            </div>
            <pre><code>${escapedCode}</code></pre>
          </div>
        `;
      }

      const lines = escapeHtml(seg.content).split("\n");
      const htmlParts = [];
      let listMode = null;

      const closeList = () => {
        if (listMode) {
          htmlParts.push(listMode === "ul" ? "</ul>" : "</ol>");
          listMode = null;
        }
      };

      for (const rawLine of lines) {
        const line = rawLine.trimEnd();
        const headingMatch = line.match(/^(#{1,3})\s+(.+)$/);
        const ulMatch = line.match(/^\s*[-*]\s+(.+)$/);
        const olMatch = line.match(/^\s*\d+\.\s+(.+)$/);

        if (headingMatch) {
          closeList();
          const level = Math.min(3, headingMatch[1].length) + 1;
          htmlParts.push(
            `<h${level} class="md-heading">${renderInlineMarkdown(headingMatch[2], citationCount)}</h${level}>`
          );
        } else if (ulMatch) {
          if (listMode !== "ul") {
            closeList();
            listMode = "ul";
            htmlParts.push('<ul class="md-list">');
          }
          htmlParts.push(`<li>${renderInlineMarkdown(ulMatch[1], citationCount)}</li>`);
        } else if (olMatch) {
          if (listMode !== "ol") {
            closeList();
            listMode = "ol";
            htmlParts.push('<ol class="md-list">');
          }
          htmlParts.push(`<li>${renderInlineMarkdown(olMatch[1], citationCount)}</li>`);
        } else if (!line.trim()) {
          closeList();
        } else {
          closeList();
          htmlParts.push(`<p>${renderInlineMarkdown(line, citationCount)}</p>`);
        }
      }
      closeList();
      return htmlParts.join("");
    })
    .join("");
}

export class ChatView {
  constructor({
    feedEl,
    emptyStateEl,
    formEl,
    inputEl,
    topKSelectEl,
    submitBtn,
    modeBadgeEl,
    onInspectChunk,
    onLocateOnMap,
    onNotesUpdated,
    showToast,
    apiFetch,
  }) {
    this.feedEl = feedEl;
    this.emptyStateEl = emptyStateEl;
    this.formEl = formEl;
    this.inputEl = inputEl;
    this.topKSelectEl = topKSelectEl;
    this.submitBtn = submitBtn;
    this.modeBadgeEl = modeBadgeEl;
    this.onInspectChunk = onInspectChunk;
    this.onLocateOnMap = onLocateOnMap;
    this.onNotesUpdated = onNotesUpdated;
    this.showToast = showToast;
    this.apiFetch = apiFetch || ((u, o) => fetch(u, o));
    this.hasDocuments = false;
    this.isSending = false;

    this._bindComposerEvents();
  }

  _bindComposerEvents() {
    this.formEl.addEventListener("submit", (e) => {
      e.preventDefault();
      this.submitQuestion();
    });

    this.inputEl.addEventListener("input", () => this._autoResize());

    this.inputEl.addEventListener("keydown", (e) => {
      if (e.key === "Enter" && !e.shiftKey) {
        e.preventDefault();
        this.submitQuestion();
      }
    });
  }

  _autoResize() {
    this.inputEl.style.height = "auto";
    this.inputEl.style.height = `${Math.min(144, this.inputEl.scrollHeight)}px`;
  }

  setMode(hasKey, provider) {
    this.modeBadgeEl.textContent = hasKey
      ? `Mode: ${provider} (RAG + AI Tutor)`
      : "Mode: passage retrieval (no API key)";
  }

  setHasDocuments(hasDocs) {
    this.hasDocuments = hasDocs;
    this.inputEl.disabled = false;
    this.submitBtn.disabled = false;
    if (this.emptyStateEl) {
      this.emptyStateEl.classList.add("hidden");
    }
  }

  async refresh() {
    const [docsRes, notesRes] = await Promise.all([
      this.apiFetch("/api/documents"),
      this.apiFetch("/api/notes"),
    ]);
    if (docsRes.ok) {
      const { documents = [] } = await docsRes.json();
      this.setHasDocuments(documents.length > 0);
    }
    if (notesRes.ok) {
      const { notes = [] } = await notesRes.json();
      this.renderNotes([...notes].reverse());
    }
  }

  clear() {
    this.setHasDocuments(false);
    this.feedEl.innerHTML = "";
  }

  renderNotes(notes) {
    this.feedEl.innerHTML = "";
    if (notes.length === 0) {
      this.feedEl.appendChild(this._createWelcomeHero());
      return;
    }
    notes.forEach((note, idx) => {
      const turn = this._createChatTurn(note);
      turn.style.setProperty("--stagger", `${Math.min(idx, 8) * 45}ms`);
      this.feedEl.appendChild(turn);
    });
    this.feedEl.scrollTop = this.feedEl.scrollHeight;
  }

  _createWelcomeHero() {
    const hero = document.createElement("div");
    hero.className = "chat-welcome";

    const prompts = this.hasDocuments
      ? [
          "Summarize the key concepts from my uploaded notes",
          "Explain the hardest topic step-by-step",
          "Give me 3 practice questions from my notes",
          "Create a quick revision cheat sheet",
        ]
      : [
          "Explain gradient descent with an intuitive analogy",
          "Compare mitosis vs meiosis in a clear table",
          "How do transformers use self-attention?",
          "Build me a 5-day active recall study plan",
        ];

    const subtitle = this.hasDocuments
      ? "Your notes are indexed. Ask anything below for cited answers grounded in your documents."
      : "Ask any study question right away—or upload PDFs, Markdown, or text files anytime for cited answers from your own notes.";

    hero.innerHTML = `
      <div class="chat-welcome-badge">✦ StudyBuddy AI</div>
      <h2>What are we studying today?</h2>
      <p class="muted">${subtitle}</p>
      <div class="prompt-chips">
        ${prompts
          .map(
            (p) =>
              `<button class="prompt-chip" type="button" data-prompt="${escapeHtml(p)}">${escapeHtml(p)}</button>`
          )
          .join("")}
      </div>
    `;

    hero.querySelectorAll("[data-prompt]").forEach((btn) => {
      btn.addEventListener("click", () => {
        this.inputEl.value = btn.dataset.prompt || "";
        this._autoResize();
        this.submitQuestion();
      });
    });

    return hero;
  }

  _createChatTurn(note) {
    const turn = document.createElement("div");
    turn.className = "chat-turn";

    const citations = note.citations || [];
    const hasCitations = citations.length > 0;

    const citationsHtml = citations
      .map((cit, idx) => {
        const scorePct =
          typeof cit.score === "number" ? `${Math.round(cit.score * 100)}% match` : "";
        return `
          <details class="citation-item" data-cit-idx="${idx}">
            <summary>
              <span class="citation-meta">
                <span>[${idx + 1}]</span>
                <strong>${escapeHtml(cit.source_file)}</strong>
                <span>p.${cit.page ?? 1} · chunk #${cit.chunk_index ?? 0}</span>
                ${cit.cluster_label ? `<span>· ${escapeHtml(cit.cluster_label)}</span>` : ""}
              </span>
              <span class="muted">${scorePct}</span>
            </summary>
            <div class="citation-body">${escapeHtml(cit.text)}
              <div class="citation-actions">
                <button class="chip-btn" type="button" data-inspect="${escapeHtml(cit.chunk_id)}">Inspect Source</button>
                <button class="chip-btn" type="button" data-locate="${escapeHtml(cit.chunk_id)}">Locate on 3D Map</button>
              </div>
            </div>
          </details>
        `;
      })
      .join("");

    const modeTag = hasCitations
      ? `<span class="msg-source-tag cited">${citations.length} ${citations.length === 1 ? "source" : "sources"}</span>`
      : `<span class="msg-source-tag general">General AI</span>`;

    turn.innerHTML = `
      <div class="msg-row msg-row-user">
        <div class="msg-bubble msg-bubble-user">${escapeHtml(note.question)}</div>
        <div class="msg-avatar msg-avatar-user" aria-hidden="true">You</div>
      </div>

      <div class="msg-row msg-row-assistant">
        <div class="msg-avatar msg-avatar-ai" aria-hidden="true">✦</div>
        <div class="msg-bubble msg-bubble-assistant glass-panel">
          <div class="msg-header">
            <div class="msg-header-left">
              <strong>StudyBuddy</strong>
              ${modeTag}
            </div>
            <div class="msg-header-actions">
              <span class="qa-time">${formatDate(note.created_at)}</span>
              <button class="chip-btn copy-answer-btn" type="button" title="Copy answer">Copy</button>
            </div>
          </div>
          <div class="msg-markdown">${renderMarkdown(note.answer, citations.length)}</div>
          ${
            hasCitations
              ? `<div class="citations-section">
                   <div class="citations-label">Retrieved Passages</div>
                   <div class="citations-list">${citationsHtml}</div>
                 </div>`
              : ""
          }
        </div>
      </div>
    `;

    // Wire Copy answer
    const copyAnswerBtn = turn.querySelector(".copy-answer-btn");
    if (copyAnswerBtn) {
      copyAnswerBtn.addEventListener("click", async () => {
        try {
          await navigator.clipboard.writeText(note.answer || "");
          copyAnswerBtn.textContent = "Copied!";
          setTimeout(() => {
            copyAnswerBtn.textContent = "Copy";
          }, 1400);
        } catch {
          this.showToast("Could not copy answer.", true);
        }
      });
    }

    // Wire code-block copy buttons
    turn.querySelectorAll(".md-copy-code").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const code = btn.closest(".md-code-block")?.querySelector("code")?.textContent || "";
        try {
          await navigator.clipboard.writeText(code);
          btn.textContent = "Copied!";
          setTimeout(() => {
            btn.textContent = "Copy";
          }, 1400);
        } catch {
          this.showToast("Could not copy code.", true);
        }
      });
    });

    // Wire inline [1], [2] citation pills to open and scroll to the citation card
    turn.querySelectorAll("[data-cit-jump]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = btn.dataset.citJump;
        const target = turn.querySelector(`details.citation-item[data-cit-idx="${idx}"]`);
        if (target) {
          target.open = true;
          target.scrollIntoView({ behavior: "smooth", block: "nearest" });
        }
      });
    });

    turn.querySelectorAll("[data-inspect]").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (this.onInspectChunk) this.onInspectChunk(btn.dataset.inspect);
      });
    });

    turn.querySelectorAll("[data-locate]").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (this.onLocateOnMap) this.onLocateOnMap(btn.dataset.locate);
      });
    });

    return turn;
  }

  async submitQuestion() {
    const question = this.inputEl.value.trim();
    if (!question || this.isSending) return;

    this.isSending = true;
    this.submitBtn.disabled = true;

    const welcome = this.feedEl.querySelector(".chat-welcome");
    if (welcome) welcome.remove();

    this.inputEl.value = "";
    this._autoResize();

    const typingTurn = document.createElement("div");
    typingTurn.className = "chat-turn";
    typingTurn.innerHTML = `
      <div class="msg-row msg-row-user">
        <div class="msg-bubble msg-bubble-user">${escapeHtml(question)}</div>
        <div class="msg-avatar msg-avatar-user" aria-hidden="true">You</div>
      </div>
      <div class="msg-row msg-row-assistant">
        <div class="msg-avatar msg-avatar-ai" aria-hidden="true">✦</div>
        <div class="msg-bubble msg-bubble-assistant glass-panel typing-card">
          <div class="typing-indicator" aria-label="Generating answer">
            <span class="typing-dot"></span>
            <span class="typing-dot"></span>
            <span class="typing-dot"></span>
            <span class="muted" style="margin-left:6px; font-size:12.5px;">Searching notes &amp; thinking...</span>
          </div>
        </div>
      </div>
    `;
    this.feedEl.appendChild(typingTurn);
    this.feedEl.scrollTop = this.feedEl.scrollHeight;

    try {
      const res = await this.apiFetch("/api/ask", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          question,
          top_k: Number(this.topKSelectEl.value) || 5,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.detail || "Failed to ask question.");
      }

      typingTurn.remove();
      this.feedEl.appendChild(this._createChatTurn(data));
      this.feedEl.scrollTop = this.feedEl.scrollHeight;
      if (this.onNotesUpdated) this.onNotesUpdated();
    } catch (err) {
      typingTurn.remove();
      this.inputEl.value = question;
      this._autoResize();
      if (this.feedEl.children.length === 0) {
        this.feedEl.appendChild(this._createWelcomeHero());
      }
      this.showToast(err.message, true);
    } finally {
      this.isSending = false;
      this.submitBtn.disabled = false;
    }
  }
}
