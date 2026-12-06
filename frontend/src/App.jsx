import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { BookOpen, CheckSquare } from "lucide-react";
import { AppShell } from "./components/AppShell";
import { AuthModal } from "./components/AuthModal";
import { ChatThread } from "./components/ChatThread";
import { ClusterMasteryList } from "./components/ClusterMasteryList";
import { DocumentStudio } from "./components/DocumentStudio";
import { EmptyState } from "./components/EmptyState";
import { FileRow } from "./components/FileRow";
import { FlashcardsView } from "./components/FlashcardsView";
import { QuizCard } from "./components/QuizCard";
import { ScoreChart } from "./components/ScoreChart";
import { Skeleton } from "./components/Skeleton";
import { StatCard } from "./components/StatCard";
import { Toast } from "./components/Toast";
import { UploadDropzone } from "./components/UploadDropzone";
import { ViewTransition } from "./components/ViewTransition";
import { UPLOAD_LIMITS } from "./theme";
import { authFetch, uploadWithStages } from "./lib/api";
import {
  ensureFirebaseAuth,
  logoutUser,
  mapAuthError,
  registerEmail,
  signInEmail,
  signInGoogle,
  subscribeAuth,
} from "./lib/firebase";

function computeStudyStreak(dashboard, notes) {
  const dates = new Set();
  for (const d of dashboard?.documents || []) {
    if (d.last_studied_at) dates.add(d.last_studied_at.slice(0, 10));
    if (d.uploaded_at) dates.add(d.uploaded_at.slice(0, 10));
  }
  for (const q of dashboard?.quiz_history || []) {
    if (q.created_at) dates.add(q.created_at.slice(0, 10));
  }
  for (const r of dashboard?.flashcard_reviews || []) {
    if (r.created_at) dates.add(r.created_at.slice(0, 10));
  }
  for (const n of notes || []) {
    if (n.created_at) dates.add(n.created_at.slice(0, 10));
  }
  if (dates.size === 0) return 0;

  let streak = 0;
  const cursor = new Date();
  for (let i = 0; i < 60; i++) {
    const key = cursor.toISOString().slice(0, 10);
    if (dates.has(key)) {
      streak += 1;
      cursor.setUTCDate(cursor.getUTCDate() - 1);
    } else if (i === 0) {
      // Allow streak counting from yesterday if nothing studied yet today
      cursor.setUTCDate(cursor.getUTCDate() - 1);
    } else {
      break;
    }
  }
  return streak;
}

export default function App() {
  const [activeTab, setActiveTab] = useState("guide");
  const [searchQuery, setSearchQuery] = useState("");
  const [toast, setToast] = useState(null);

  // Auth state
  const [authEnabled, setAuthEnabled] = useState(false);
  const [authReady, setAuthReady] = useState(false);
  const [fbAuth, setFbAuth] = useState(null);
  const [user, setUser] = useState(null);
  const [authModalOpen, setAuthModalOpen] = useState(false);

  // Study Guide (Document Illustrations) state
  const [mapData, setMapData] = useState({ nodes: [], clusters: [], edges: [] });
  const [selectedGuideDocId, setSelectedGuideDocId] = useState("");
  const [illustrationsByDoc, setIllustrationsByDoc] = useState({});
  const [guideLoading, setGuideLoading] = useState(false);
  const [guideError, setGuideError] = useState("");

  // Flashcards state
  const [flashcardsData, setFlashcardsData] = useState({
    cards: [],
    topics: [],
    total_due: 0,
    total_new: 0,
    total_cards: 0,
  });
  const [cardsLoading, setCardsLoading] = useState(false);
  const [sessionData, setSessionData] = useState(null);
  const [sessionLoading, setSessionLoading] = useState(false);
  const [draftsState, setDraftsState] = useState({ drafts: [], docName: "" });
  const [draftLoading, setDraftLoading] = useState(false);
  const [savingDrafts, setSavingDrafts] = useState(false);

  // Ask / Chat state
  const [messages, setMessages] = useState([]);
  const [chatLoading, setChatLoading] = useState(false);
  const [chatError, setChatError] = useState("");
  const [chatInput, setChatInput] = useState("");
  const [topK, setTopK] = useState(5);
  const [isSending, setIsSending] = useState(false);
  const [isStreaming, setIsStreaming] = useState(false);
  const streamTimerRef = useRef(null);

  // Quiz state
  const [quizClustersRaw, setQuizClustersRaw] = useState([]);
  const [selectedClusterId, setSelectedClusterId] = useState(null);
  const [activeQuiz, setActiveQuiz] = useState(null);
  const [quizLoading, setQuizLoading] = useState(false);
  const [quizError, setQuizError] = useState("");
  const [quizIdx, setQuizIdx] = useState(0);
  const [quizAnswers, setQuizAnswers] = useState({});
  const [quizFeedback, setQuizFeedback] = useState({});
  const [checkingAnswer, setCheckingAnswer] = useState(false);
  const [submittingQuiz, setSubmittingQuiz] = useState(false);
  const [completedAttempt, setCompletedAttempt] = useState(null);

  // Library state
  const [dashboard, setDashboard] = useState({
    summary: {},
    documents: [],
    quiz_history: [],
    clusters: [],
  });
  const [libLoading, setLibLoading] = useState(false);
  const [libError, setLibError] = useState("");
  const [activeUpload, setActiveUpload] = useState(null);
  const [uploadLimits, setUploadLimits] = useState(UPLOAD_LIMITS);
  const [highlightedDocId, setHighlightedDocId] = useState(null);
  const globalUploadInputRef = useRef(null);

  const showToast = useCallback((message, tone = "dark") => {
    setToast({ message, tone, id: Date.now() });
  }, []);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 2200);
    return () => clearTimeout(t);
  }, [toast]);

  const getToken = useCallback(async () => {
    if (!authEnabled) return null;
    if (!fbAuth?.currentUser) return null;
    return fbAuth.currentUser.getIdToken();
  }, [authEnabled, fbAuth]);

  const clearWorkspaceData = useCallback(() => {
    setMapData({ nodes: [], clusters: [], edges: [] });
    setSelectedGuideDocId("");
    setIllustrationsByDoc({});
    setFlashcardsData({ cards: [], topics: [], total_due: 0, total_new: 0, total_cards: 0 });
    setSessionData(null);
    setDraftsState({ drafts: [], docName: "" });
    setMessages([]);
    setQuizClustersRaw([]);
    setSelectedClusterId(null);
    setActiveQuiz(null);
    setCompletedAttempt(null);
    setDashboard({ summary: {}, documents: [], quiz_history: [], flashcard_reviews: [], clusters: [] });
  }, []);

  // Sync backend upload limits & initialize Firebase Auth config
  useEffect(() => {
    fetch("/api/health")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data?.limits) {
          setUploadLimits((prev) => ({
            ...prev,
            maxFileSizeMB: data.limits.max_upload_mb ?? prev.maxFileSizeMB,
            maxFilesPerUser: data.limits.max_documents ?? prev.maxFilesPerUser,
            maxBatchFiles: data.limits.max_batch_files ?? prev.maxBatchFiles,
          }));
        }
      })
      .catch(() => {});

    let unsub = () => {};
    (async () => {
      try {
        const res = await fetch("/api/auth/config");
        const cfg = res.ok ? await res.json() : { enabled: false };
        const enabled = Boolean(cfg.enabled && cfg.firebase);
        setAuthEnabled(enabled);

        if (!enabled) {
          setAuthReady(true);
          return;
        }
        const authInst = ensureFirebaseAuth(cfg.firebase);
        setFbAuth(authInst);
        unsub = subscribeAuth(authInst, (u) => {
          setUser(u);
          setAuthReady(true);
          if (u) {
            setAuthModalOpen(false);
          } else {
            clearWorkspaceData();
            setAuthModalOpen(true);
          }
        });
      } catch {
        setAuthReady(true);
      }
    })();
    return () => unsub();
  }, [clearWorkspaceData]);

  const loadFlashcardsAndSession = useCallback(
    async (clusterId = null) => {
      if (!authReady) return;
      if (authEnabled && !user) return;
      setCardsLoading(true);
      setSessionLoading(true);
      const q = clusterId !== null ? `?cluster_id=${encodeURIComponent(clusterId)}` : "";
      const [fcRes, sessRes] = await Promise.allSettled([
        authFetch("/api/flashcards", {}, getToken),
        authFetch(`/api/flashcards/session${q}`, {}, getToken),
      ]);
      if (fcRes.status === "fulfilled") {
        setFlashcardsData(fcRes.value);
      }
      if (sessRes.status === "fulfilled") {
        setSessionData(sessRes.value);
      }
      setCardsLoading(false);
      setSessionLoading(false);
    },
    [authReady, authEnabled, user, getToken]
  );

  const loadAllData = useCallback(async () => {
    if (!authReady) return;
    if (authEnabled && !user) return;

    setChatLoading(true);
    setLibLoading(true);
    setChatError("");
    setLibError("");

    const [mapRes, notesRes, dashRes, clustersRes] = await Promise.allSettled([
      authFetch("/api/map", {}, getToken),
      authFetch("/api/notes", {}, getToken),
      authFetch("/api/dashboard", {}, getToken),
      authFetch("/api/quiz/clusters", {}, getToken),
    ]);

    if (mapRes.status === "fulfilled") {
      setMapData(mapRes.value);
    }

    if (notesRes.status === "fulfilled") {
      const list = [...(notesRes.value.notes || [])].reverse();
      setMessages(list);
    } else {
      setChatError(notesRes.reason?.message || "Failed to load chat notes.");
    }
    setChatLoading(false);

    if (dashRes.status === "fulfilled") {
      setDashboard(dashRes.value);
      const docs = dashRes.value.documents || [];
      if (docs.length > 0 && (!selectedGuideDocId || !docs.some((d) => d.id === selectedGuideDocId))) {
        setSelectedGuideDocId(docs[0].id);
      } else if (docs.length === 0) {
        setSelectedGuideDocId("");
      }
    } else {
      setLibError(dashRes.reason?.message || "Failed to load library.");
    }
    setLibLoading(false);

    if (clustersRes.status === "fulfilled") {
      setQuizClustersRaw(clustersRes.value.clusters || []);
    }

    loadFlashcardsAndSession();
  }, [authReady, authEnabled, user, getToken, selectedGuideDocId, loadFlashcardsAndSession]);

  const loadGuideIllustrations = useCallback(
    async (docId, refresh = false) => {
      if (!docId || !authReady) return;
      if (authEnabled && !user) return;
      if (!refresh && illustrationsByDoc[docId]) return;

      setGuideLoading(true);
      setGuideError("");
      try {
        const suffix = refresh ? "?refresh=true" : "";
        const data = await authFetch(
          `/api/documents/${encodeURIComponent(docId)}/illustrations${suffix}`,
          {},
          getToken
        );
        setIllustrationsByDoc((prev) => ({ ...prev, [docId]: data }));
      } catch (err) {
        setGuideError(err.message || "Failed to load document guide.");
      } finally {
        setGuideLoading(false);
      }
    },
    [authReady, authEnabled, user, illustrationsByDoc, getToken]
  );

  useEffect(() => {
    if (selectedGuideDocId) {
      loadGuideIllustrations(selectedGuideDocId, false);
    }
  }, [selectedGuideDocId, loadGuideIllustrations]);

  useEffect(() => {
    loadAllData();
  }, [loadAllData]);

  // Enrich clusters with mastery % sorted weakest first (blends Quiz + Flashcard ratings)
  const rankedClusters = useMemo(() => {
    const scoresByCluster = new Map();
    for (const attempt of dashboard.quiz_history || []) {
      const cid = Number(attempt.cluster_id);
      const arr = scoresByCluster.get(cid) || [];
      arr.push(Number(attempt.percentage) || 0);
      scoresByCluster.set(cid, arr);
    }
    for (const rev of dashboard.flashcard_reviews || []) {
      const cid = Number(rev.cluster_id);
      const arr = scoresByCluster.get(cid) || [];
      arr.push(Number(rev.percentage) || 0);
      scoresByCluster.set(cid, arr);
    }

    return [...quizClustersRaw]
      .map((c) => {
        const scores = scoresByCluster.get(Number(c.id)) || [];
        const masteryPct =
          scores.length > 0
            ? scores.reduce((a, b) => a + b, 0) / scores.length
            : 0;
        return { ...c, masteryPct };
      })
      .sort((a, b) => {
        if (a.masteryPct !== b.masteryPct) return a.masteryPct - b.masteryPct;
        return (a.review_count || 0) - (b.review_count || 0);
      });
  }, [quizClustersRaw, dashboard.quiz_history]);

  // Select weakest cluster automatically when entering Quiz with no active selection
  const startClusterQuiz = useCallback(
    async (clusterId) => {
      if (authEnabled && !user) {
        setAuthModalOpen(true);
        return;
      }
      setSelectedClusterId(clusterId);
      setQuizLoading(true);
      setQuizError("");
      setActiveQuiz(null);
      setQuizIdx(0);
      setQuizAnswers({});
      setQuizFeedback({});
      setCompletedAttempt(null);

      try {
        const payload = await authFetch(
          "/api/quiz/generate",
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ cluster_id: clusterId, num_questions: 5 }),
          },
          getToken
        );
        setActiveQuiz(payload);
      } catch (err) {
        setQuizError(err.message || "Failed to generate quiz.");
      } finally {
        setQuizLoading(false);
      }
    },
    [authEnabled, user, getToken]
  );

  useEffect(() => {
    if (
      activeTab === "quiz" &&
      rankedClusters.length > 0 &&
      selectedClusterId === null &&
      !quizLoading
    ) {
      startClusterQuiz(rankedClusters[0].id);
    }
  }, [activeTab, rankedClusters, selectedClusterId, quizLoading, startClusterQuiz]);

  // Generate AI Q&A flashcard drafts from a document for review & editing before saving
  const handleGenerateFlashcardDrafts = useCallback(
    async (docId, switchToCardsTab = false) => {
      if (!docId) return;
      if (authEnabled && !user) {
        setAuthModalOpen(true);
        return;
      }
      setDraftLoading(true);
      if (switchToCardsTab) setActiveTab("cards");
      try {
        const res = await authFetch(
          "/api/flashcards/draft",
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ doc_id: docId, max_cards: 8 }),
          },
          getToken
        );
        setDraftsState({
          drafts: res.drafts || [],
          docName: res.document?.filename || "your notes",
        });
        if (res.drafts?.length) {
          showToast(`Drafted ${res.drafts.length} flashcards to review`);
        }
      } catch (err) {
        showToast(err.message || "Failed to draft flashcards", "error");
      } finally {
        setDraftLoading(false);
      }
    },
    [authEnabled, user, getToken, showToast]
  );

  const handleSaveFlashcardDrafts = async (editedDrafts) => {
    const valid = (editedDrafts || []).filter(
      (c) => c.question?.trim() && c.answer?.trim()
    );
    if (valid.length === 0) {
      showToast("Add at least one card with question and answer", "error");
      return;
    }
    setSavingDrafts(true);
    try {
      const res = await authFetch(
        "/api/flashcards/batch",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ cards: valid }),
        },
        getToken
      );
      setDraftsState({ drafts: [], docName: "" });
      showToast(`Saved ${res.saved} flashcards to your deck`);
      await loadFlashcardsAndSession();
    } catch (err) {
      showToast(err.message || "Failed to save flashcards", "error");
    } finally {
      setSavingDrafts(false);
    }
  };

  const handleReviewFlashcard = async (cardId, rating) => {
    try {
      const res = await authFetch(
        `/api/flashcards/${encodeURIComponent(cardId)}/review`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ rating }),
        },
        getToken
      );
      await loadAllData();
      return res;
    } catch (err) {
      showToast(err.message || "Failed to save card rating", "error");
      return null;
    }
  };

  const handleUpdateFlashcard = async (cardId, question, answer) => {
    try {
      await authFetch(
        `/api/flashcards/${encodeURIComponent(cardId)}`,
        {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ question, answer }),
        },
        getToken
      );
      showToast("Flashcard updated");
      await loadFlashcardsAndSession();
    } catch (err) {
      showToast(err.message || "Failed to update flashcard", "error");
    }
  };

  const handleDeleteFlashcard = async (cardId) => {
    try {
      await authFetch(
        `/api/flashcards/${encodeURIComponent(cardId)}`,
        { method: "DELETE" },
        getToken
      );
      showToast("Flashcard deleted");
      await loadFlashcardsAndSession();
    } catch (err) {
      showToast(err.message || "Failed to delete flashcard", "error");
    }
  };

  // Stop active word-by-word streaming
  const stopStreaming = useCallback(() => {
    if (streamTimerRef.current) {
      clearInterval(streamTimerRef.current);
      streamTimerRef.current = null;
    }
    setIsStreaming(false);
    setMessages((prev) =>
      prev.map((m) => (m.isStreaming ? { ...m, isStreaming: false } : m))
    );
  }, []);

  // Send question to /api/ask and stream words at ~36ms per word
  const handleSendQuestion = useCallback(
    async (rawQuestion) => {
      const question = (rawQuestion || "").trim();
      if (!question || isSending) return;
      if (authEnabled && !user) {
        setAuthModalOpen(true);
        showToast("Sign in to ask StudyBuddy", "error");
        return;
      }

      stopStreaming();
      setChatInput("");
      setIsSending(true);

      const tempId = `pending-${Date.now()}`;
      setMessages((prev) => [
        ...prev,
        {
          id: tempId,
          question,
          answer: "",
          displayedAnswer: "",
          citations: [],
          isPending: true,
          isStreaming: false,
        },
      ]);

      try {
        const data = await authFetch(
          "/api/ask",
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ question, top_k: topK }),
          },
          getToken
        );

        const fullAnswer = data.answer || "";
        const words = fullAnswer.split(/(\s+)/);
        const msgId = data.note_id || tempId;

        setIsSending(false);
        setIsStreaming(true);

        let wordIndex = 0;
        setMessages((prev) =>
          prev.map((m) =>
            m.id === tempId
              ? {
                  id: msgId,
                  question: data.question,
                  answer: fullAnswer,
                  displayedAnswer: "",
                  citations: data.citations || [],
                  isPending: false,
                  isStreaming: true,
                }
              : m
          )
        );

        streamTimerRef.current = setInterval(() => {
          wordIndex += 2; // word + trailing whitespace token
          if (wordIndex >= words.length) {
            clearInterval(streamTimerRef.current);
            streamTimerRef.current = null;
            setIsStreaming(false);
            setMessages((prev) =>
              prev.map((m) =>
                m.id === msgId
                  ? { ...m, displayedAnswer: fullAnswer, isStreaming: false }
                  : m
              )
            );
            loadAllData();
          } else {
            const partial = words.slice(0, wordIndex).join("");
            setMessages((prev) =>
              prev.map((m) =>
                m.id === msgId ? { ...m, displayedAnswer: partial } : m
              )
            );
          }
        }, 38);
      } catch (err) {
        setIsSending(false);
        setMessages((prev) => prev.filter((m) => m.id !== tempId));
        setChatInput(question);
        showToast(err.message || "Failed to send message", "error");
      }
    },
    [isSending, authEnabled, user, stopStreaming, topK, getToken, showToast, loadAllData]
  );

  // Quiz answer check & submission
  const handleSelectQuizAnswer = async (questionId, answer) => {
    if (!activeQuiz || checkingAnswer) return;
    setQuizAnswers((prev) => ({ ...prev, [questionId]: answer }));
    setCheckingAnswer(true);
    try {
      const result = await authFetch(
        "/api/quiz/check",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            quiz_id: activeQuiz.quiz_id,
            question_id: questionId,
            answer,
          }),
        },
        getToken
      );
      setQuizFeedback((prev) => ({ ...prev, [questionId]: result }));
    } catch (err) {
      showToast(err.message || "Failed to check answer", "error");
    } finally {
      setCheckingAnswer(false);
    }
  };

  const handleFinishQuiz = async () => {
    if (!activeQuiz || submittingQuiz) return;
    setSubmittingQuiz(true);
    try {
      const attempt = await authFetch(
        "/api/quiz/submit",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            quiz_id: activeQuiz.quiz_id,
            answers: quizAnswers,
          }),
        },
        getToken
      );
      setCompletedAttempt(attempt);
      showToast(`Saved quiz score: ${attempt.score}/${attempt.total}`);
      await loadAllData();
    } catch (err) {
      showToast(err.message || "Failed to save score", "error");
    } finally {
      setSubmittingQuiz(false);
    }
  };

  // File upload handler (used by TopBar button, Chat Composer/Drop, and Library Dropzone)
  const handleUploadFiles = useCallback(
    async (files, { stayInCurrentTab = false } = {}) => {
      if (!files || files.length === 0) return;
      if (authEnabled && !user) {
        setAuthModalOpen(true);
        showToast("Sign in to upload study notes", "error");
        return;
      }

      const maxFiles = uploadLimits?.maxFilesPerUser ?? 15;
      const maxBatch = uploadLimits?.maxBatchFiles ?? 3;
      const maxBytes = (uploadLimits?.maxFileSizeMB ?? 10) * 1024 * 1024;
      const acceptedExts = uploadLimits?.acceptedExtensions ?? [".pdf", ".md", ".txt"];

      const currentCount = (dashboard.documents || []).length;
      const remainingSlots = Math.max(0, maxFiles - currentCount);
      if (remainingSlots <= 0) {
        showToast(
          `Upload limit reached (${currentCount}/${maxFiles} files). Delete a file in Library first.`,
          "error"
        );
        return;
      }

      const rawList = Array.from(files);
      if (rawList.length > maxBatch) {
        showToast(`Up to ${maxBatch} files can be uploaded at once.`, "error");
      }
      const batch = rawList.slice(0, Math.min(maxBatch, remainingSlots));
      if (rawList.length > remainingSlots && rawList.length <= maxBatch) {
        showToast(
          `Only ${remainingSlots} file slot${remainingSlots === 1 ? "" : "s"} left (max ${maxFiles}).`,
          "error"
        );
      }

      const validFiles = [];
      for (const file of batch) {
        const lower = (file.name || "").toLowerCase();
        const hasValidExt = acceptedExts.some((ext) => lower.endsWith(ext));
        if (!hasValidExt) {
          showToast(`Unsupported file "${file.name}". Use PDF, .md, or .txt.`, "error");
          continue;
        }
        if (file.size === 0) {
          showToast(`"${file.name}" is empty.`, "error");
          continue;
        }
        if (file.size > maxBytes) {
          showToast(
            `"${file.name}" exceeds the ${uploadLimits?.maxFileSizeMB ?? 10} MB upload limit.`,
            "error"
          );
          continue;
        }
        validFiles.push(file);
      }

      if (validFiles.length === 0) return;

      if (!stayInCurrentTab && activeTab !== "ask") {
        setActiveTab("library");
      }

      let lastUploadedDocId = null;
      for (const file of validFiles) {
        try {
          const uploaded = await uploadWithStages(file, getToken, (stage, progress) => {
            setActiveUpload({ filename: file.name, stage, progress });
          });
          if (uploaded?.document?.id) {
            lastUploadedDocId = uploaded.document.id;
          }
          showToast(`Indexed ${file.name}`);
        } catch (err) {
          showToast(err.message || `Failed to upload ${file.name}`, "error");
        }
      }
      setActiveUpload(null);
      await loadAllData();
      if (lastUploadedDocId) {
        setSelectedGuideDocId(lastUploadedDocId);
        // Prepare AI flashcard drafts ready for review & edit before saving
        handleGenerateFlashcardDrafts(lastUploadedDocId, false);
      }
    },
    [
      authEnabled,
      user,
      uploadLimits,
      dashboard.documents,
      activeTab,
      getToken,
      showToast,
      loadAllData,
      handleGenerateFlashcardDrafts,
    ]
  );

  const handleDeleteDocument = async (docId) => {
    try {
      await authFetch(`/api/documents/${encodeURIComponent(docId)}`, { method: "DELETE" }, getToken);
      showToast("Document removed");
      await loadAllData();
    } catch (err) {
      showToast(err.message || "Failed to remove document", "error");
    }
  };

  // Document score mapping for FileRow badges
  const docScoresMap = useMemo(() => {
    const docClusters = new Map();
    for (const node of mapData.nodes || []) {
      const set = docClusters.get(node.doc_id) || new Set();
      set.add(Number(node.cluster_id));
      docClusters.set(node.doc_id, set);
    }
    const clusterScores = new Map();
    for (const c of rankedClusters) {
      if (c.review_count > 0) clusterScores.set(Number(c.id), c.masteryPct);
    }
    const out = new Map();
    for (const [docId, cids] of docClusters.entries()) {
      const vals = [...cids]
        .map((cid) => clusterScores.get(cid))
        .filter((v) => typeof v === "number");
      if (vals.length > 0) {
        out.set(docId, vals.reduce((a, b) => a + b, 0) / vals.length);
      }
    }
    return out;
  }, [mapData.nodes, rankedClusters]);

  const studyStreak = useMemo(
    () => computeStudyStreak(dashboard, messages),
    [dashboard, messages]
  );

  // Cross-tab actions
  const handleAskPrompt = (promptText) => {
    setActiveTab("ask");
    handleSendQuestion(promptText);
  };

  const handleQuizFromMapOrChat = (clusterId) => {
    setActiveTab("quiz");
    if (clusterId !== undefined && clusterId !== null) {
      startClusterQuiz(Number(clusterId));
    }
  };

  const handleOpenSourceInLibrary = (citation) => {
    if (!citation) return;
    setHighlightedDocId(citation.doc_id || null);
    setActiveTab("library");
  };

  const handleOpenSourceInGuide = (citation) => {
    if (!citation) return;
    if (citation.doc_id) {
      setSelectedGuideDocId(citation.doc_id);
    }
    setActiveTab("guide");
  };

  const combinedScoreHistory = useMemo(() => {
    const items = [
      ...(dashboard.quiz_history || []),
      ...(dashboard.flashcard_reviews || []),
    ];
    return items.sort((a, b) => (a.created_at || "").localeCompare(b.created_at || ""));
  }, [dashboard.quiz_history, dashboard.flashcard_reviews]);

  const views = {
    guide: (
      <DocumentStudio
        documents={dashboard.documents || []}
        selectedDocId={selectedGuideDocId}
        onSelectDoc={setSelectedGuideDocId}
        illustrations={illustrationsByDoc[selectedGuideDocId] || null}
        loading={guideLoading}
        error={guideError}
        searchQuery={searchQuery}
        onRetry={() => loadGuideIllustrations(selectedGuideDocId, true)}
        onRefreshIllustrations={(docId) => loadGuideIllustrations(docId, true)}
        onOpenUpload={() => globalUploadInputRef.current?.click()}
        onAskAbout={handleAskPrompt}
        onDraftCardsFromDoc={(docId) => handleGenerateFlashcardDrafts(docId, true)}
      />
    ),
    cards: (
      <FlashcardsView
        documents={dashboard.documents || []}
        cards={flashcardsData.cards || []}
        topics={flashcardsData.topics || []}
        totalDue={flashcardsData.total_due || 0}
        totalNew={flashcardsData.total_new || 0}
        sessionData={sessionData}
        loading={cardsLoading}
        sessionLoading={sessionLoading}
        drafts={draftsState.drafts}
        draftsDocName={draftsState.docName}
        draftLoading={draftLoading}
        savingDrafts={savingDrafts}
        onGenerateDrafts={(docId) => handleGenerateFlashcardDrafts(docId, false)}
        onClearDrafts={() => setDraftsState({ drafts: [], docName: "" })}
        onSaveDrafts={handleSaveFlashcardDrafts}
        onStartSession={(clusterId) => loadFlashcardsAndSession(clusterId)}
        onReviewCard={handleReviewFlashcard}
        onUpdateCard={handleUpdateFlashcard}
        onDeleteCard={handleDeleteFlashcard}
        onExplainMissed={handleAskPrompt}
        onOpenUpload={() => globalUploadInputRef.current?.click()}
      />
    ),
    ask: (
      <ChatThread
        messages={messages}
        loading={chatLoading}
        error={chatError}
        onRetry={loadAllData}
        hasDocuments={(dashboard.documents || []).length > 0}
        documents={dashboard.documents || []}
        activeUpload={activeUpload}
        uploadLimits={uploadLimits}
        inputValue={chatInput}
        onInputChange={setChatInput}
        topK={topK}
        onTopKChange={setTopK}
        isSending={isSending}
        isStreaming={isStreaming}
        onSend={handleSendQuestion}
        onStopStreaming={stopStreaming}
        onOpenUpload={() => globalUploadInputRef.current?.click()}
        onUploadFiles={(files) => handleUploadFiles(files, { stayInCurrentTab: true })}
        onOpenSource={handleOpenSourceInLibrary}
        onShowOnMap={handleOpenSourceInGuide}
        onQuizCluster={handleQuizFromMapOrChat}
        onCopySuccess={(msg) => showToast(msg)}
      />
    ),
    quiz: (
      <div className="min-h-full p-5 min-[820px]:p-7 max-w-[1040px] mx-auto">
        {quizClustersRaw.length === 0 && !libLoading ? (
          <div className="h-[65vh] flex items-center justify-center">
            <EmptyState
              icon={<CheckSquare className="w-5 h-5" />}
              title="No topic clusters to quiz yet"
              description="Upload your notes first so StudyBuddy can group topics and generate 5-question practice checks."
              ctaLabel="Upload notes"
              onCta={() => globalUploadInputRef.current?.click()}
            />
          </div>
        ) : (
          <div className="grid grid-cols-1 min-[820px]:grid-cols-[320px_1fr] gap-5 items-start">
            <ClusterMasteryList
              clusters={rankedClusters}
              selectedClusterId={selectedClusterId}
              onSelectCluster={(c) => startClusterQuiz(c.id)}
            />
            <QuizCard
              quiz={activeQuiz}
              loading={quizLoading}
              error={quizError}
              onRetry={() => selectedClusterId !== null && startClusterQuiz(selectedClusterId)}
              currentIndex={quizIdx}
              answersMap={quizAnswers}
              feedbackMap={quizFeedback}
              checking={checkingAnswer}
              submitting={submittingQuiz}
              completedAttempt={completedAttempt}
              onSelectAnswer={handleSelectQuizAnswer}
              onNextQuestion={() => setQuizIdx((i) => i + 1)}
              onFinishQuiz={handleFinishQuiz}
              onStartNewQuiz={() =>
                selectedClusterId !== null && startClusterQuiz(selectedClusterId)
              }
            />
          </div>
        )}
      </div>
    ),
    library: (
      <div className="min-h-full p-5 min-[820px]:p-7 max-w-[1040px] mx-auto space-y-5">
        {libError ? (
          <div className="h-[60vh] flex items-center justify-center">
            <EmptyState
              icon={<BookOpen className="w-5 h-5" />}
              title="Could not load library"
              description={libError}
              ctaLabel="Retry"
              onCta={loadAllData}
            />
          </div>
        ) : libLoading ? (
          <div className="space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <Skeleton className="h-28" />
              <Skeleton className="h-28" />
              <Skeleton className="h-28" />
            </div>
            <div className="grid grid-cols-1 min-[820px]:grid-cols-2 gap-5">
              <Skeleton className="h-72" />
              <Skeleton className="h-72" />
            </div>
          </div>
        ) : (
          <>
            {/* Three stat cards in Fraunces numerals */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <StatCard
                label="Files"
                value={dashboard.documents?.length ?? 0}
                hint={`${dashboard.summary?.total_chunks ?? 0} indexed chunks`}
                staggerMs={60}
              />
              <StatCard
                label="Average recall score"
                value={
                  dashboard.summary?.average_quiz_score != null
                    ? `${dashboard.summary.average_quiz_score}%`
                    : "—"
                }
                hint={`${dashboard.summary?.total_quizzes ?? 0} quizzes · ${dashboard.summary?.flashcard_reviews ?? 0} card reviews`}
                staggerMs={120}
              />
              <StatCard
                label="Study streak"
                value={`${studyStreak} ${studyStreak === 1 ? "day" : "days"}`}
                hint="Active notes & quiz days"
                staggerMs={180}
              />
            </div>

            {/* Two-column grid */}
            <div className="grid grid-cols-1 min-[820px]:grid-cols-[1.15fr_1fr] gap-5 items-start">
              <div
                style={{ "--stagger": "120ms" }}
                className="anim-rise bg-[#1f2024] border border-[#2f3137] rounded-[22px] p-5 shadow-warm space-y-4"
              >
                <div className="flex items-center justify-between">
                  <h2 className="font-heading text-[18px] font-semibold text-[#f2ece1]">
                    Your notes
                  </h2>
                  <span className="text-[12px] text-[#878073]">
                    {(dashboard.documents || []).length} files
                  </span>
                </div>

                <UploadDropzone
                  onFilesSelected={handleUploadFiles}
                  activeUpload={activeUpload}
                  documentCount={(dashboard.documents || []).length}
                  uploadLimits={uploadLimits}
                />

                {(dashboard.documents || []).length === 0 ? (
                  <p className="text-[13px] text-[#878073] text-center py-3">
                    Upload your first PDF, Markdown, or text file above to get started.
                  </p>
                ) : (
                  <div className="space-y-2.5">
                    {(dashboard.documents || []).map((doc) => (
                      <FileRow
                        key={doc.id}
                        doc={doc}
                        scorePct={docScoresMap.get(doc.id)}
                        isHighlighted={highlightedDocId === doc.id}
                        onDelete={handleDeleteDocument}
                      />
                    ))}
                  </div>
                )}
              </div>

              <ScoreChart history={combinedScoreHistory} />
            </div>
          </>
        )}
      </div>
    ),
  };

  return (
    <>
      {/* Shared hidden file picker for TopBar "Upload notes" and Composer "+" */}
      <input
        ref={globalUploadInputRef}
        type="file"
        accept=".pdf,.md,.txt"
        multiple
        className="hidden"
        onChange={(e) => {
          if (e.target.files?.length) {
            handleUploadFiles(Array.from(e.target.files), {
              stayInCurrentTab: activeTab === "ask",
            });
            e.target.value = "";
          }
        }}
      />

      <AppShell
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        searchQuery={searchQuery}
        onSearchChange={(q) => {
          setSearchQuery(q);
          if (q.trim() && activeTab !== "guide") {
            setActiveTab("guide");
          }
        }}
        onOpenUpload={() => globalUploadInputRef.current?.click()}
        user={user}
        onOpenAuth={() => setAuthModalOpen(true)}
      >
        <ViewTransition activeTab={activeTab} views={views} />
      </AppShell>

      <AuthModal
        isOpen={authModalOpen}
        user={user}
        authEnabled={authEnabled}
        onClose={() => setAuthModalOpen(false)}
        onGoogleSignIn={async () => {
          try {
            await signInGoogle(fbAuth);
          } catch (err) {
            throw new Error(mapAuthError(err));
          }
        }}
        onEmailAuth={async ({ mode, name, email, password }) => {
          try {
            if (mode === "register") {
              await registerEmail(fbAuth, name, email, password);
            } else {
              await signInEmail(fbAuth, email, password);
            }
          } catch (err) {
            throw new Error(mapAuthError(err));
          }
        }}
        onSignOut={async () => {
          await logoutUser(fbAuth);
          showToast("Signed out");
        }}
      />

      <Toast message={toast?.message} tone={toast?.tone} />
    </>
  );
}
