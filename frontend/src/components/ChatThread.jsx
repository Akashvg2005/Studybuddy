import React, { useEffect, useRef, useState } from "react";
import { FileText, MessageCircle, UploadCloud } from "lucide-react";
import { AssistantMessage } from "./AssistantMessage";
import { Composer } from "./Composer";
import { EmptyState } from "./EmptyState";
import { MessageBubble } from "./MessageBubble";
import { Skeleton, SmoothLoader } from "./Skeleton";
import { SourceDepthToggle } from "./SourceDepthToggle";
import { SuggestionCards } from "./SuggestionCards";

const UPLOAD_STAGES = ["uploading", "chunking", "embedding", "clustering"];

export function ChatThread({
  messages = [],
  loading,
  error,
  onRetry,
  hasDocuments,
  documents = [],
  activeUpload = null,
  uploadLimits = { maxFileSizeMB: 10, maxFilesPerUser: 15, maxBatchFiles: 3 },
  inputValue,
  onInputChange,
  topK,
  onTopKChange,
  isSending,
  isStreaming,
  onSend,
  onStopStreaming,
  onOpenUpload,
  onUploadFiles,
  onOpenSource,
  onShowOnMap,
  onQuizCluster,
  onCopySuccess,
}) {
  const bottomRef = useRef(null);
  const [dragOver, setDragOver] = useState(false);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages, isSending, isStreaming, activeUpload]);

  const handleDragOver = (e) => {
    if (e.dataTransfer?.types?.includes("Files")) {
      e.preventDefault();
      setDragOver(true);
    }
  };

  const handleDragLeave = (e) => {
    if (!e.currentTarget.contains(e.relatedTarget)) {
      setDragOver(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragOver(false);
    if (e.dataTransfer?.files?.length) {
      const files = Array.from(e.dataTransfer.files);
      if (onUploadFiles) onUploadFiles(files);
      else onOpenUpload?.();
    }
  };

  if (loading) {
    return (
      <div className="h-full max-w-[780px] mx-auto px-4 py-8 flex flex-col gap-5">
        <div className="flex justify-center pt-4">
          <SmoothLoader size="md" label="Loading tutor session..." />
        </div>
        <Skeleton count={3} className="h-24" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="h-full flex items-center justify-center p-6">
        <EmptyState
          icon={<MessageCircle className="w-5 h-5" />}
          title="Could not load chat history"
          description={error}
          ctaLabel="Retry"
          onCta={onRetry}
        />
      </div>
    );
  }

  const maxFiles = uploadLimits?.maxFilesPerUser ?? 15;
  const maxMB = uploadLimits?.maxFileSizeMB ?? 10;

  return (
    <div
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      className="relative h-full flex flex-col max-w-[800px] mx-auto px-4 pt-4 pb-3"
    >
      {/* Drag-and-drop overlay inside Chat */}
      {dragOver && (
        <div className="anim-backdrop absolute inset-3 z-20 rounded-[24px] border-2 border-dashed border-[#d6b88d] bg-[#161719]/90 backdrop-blur-md flex flex-col items-center justify-center gap-2 p-6 text-center pointer-events-none">
          <div className="w-12 h-12 rounded-full bg-[#2e2820] border border-[#d6b88d]/40 flex items-center justify-center text-[#d6b88d]">
            <UploadCloud className="w-6 h-6" />
          </div>
          <p className="font-heading text-[20px] font-semibold text-[#f2ece1]">
            Drop notes to add to chat
          </p>
          <p className="text-[12.5px] text-[#bdb4a4]">
            PDF, .md, or .txt · up to {maxMB} MB each · {documents.length}/{maxFiles} files used
          </p>
        </div>
      )}

      {/* Scrollable thread */}
      <div className="flex-1 min-h-0 overflow-y-auto space-y-6 pr-1 pb-4">
        {messages.length === 0 ? (
          <SuggestionCards
            hasDocuments={hasDocuments}
            onSelectPrompt={(q) => onSend(q)}
          />
        ) : (
          messages.map((msg) => (
            <div key={msg.id} className="space-y-4">
              <MessageBubble text={msg.question} />
              <AssistantMessage
                answer={msg.displayedAnswer ?? msg.answer}
                citations={msg.citations}
                isPending={msg.isPending}
                isStreaming={msg.isStreaming}
                onOpenSource={onOpenSource}
                onShowOnMap={onShowOnMap}
                onQuizCluster={onQuizCluster}
                onCopySuccess={onCopySuccess}
              />
            </div>
          ))
        )}
        <div ref={bottomRef} />
      </div>

      {/* Inline upload progress or active notes chips inside Chat */}
      {activeUpload ? (
        <div className="anim-rise mb-2 rounded-[18px] bg-[#1f2024] border border-[#d6b88d]/40 px-4 py-3 shadow-warm space-y-2">
          <div className="flex items-center justify-between gap-3">
            <SmoothLoader size="sm" label={`Indexing ${activeUpload.filename}`} />
            <div className="hidden sm:flex items-center gap-1 text-[11px]">
              {UPLOAD_STAGES.map((stage) => {
                const currentIdx = UPLOAD_STAGES.indexOf(activeUpload.stage);
                const idx = UPLOAD_STAGES.indexOf(stage);
                const isDone = activeUpload.stage === "done" || (currentIdx >= 0 && idx < currentIdx);
                const isCurr = activeUpload.stage === stage;
                return (
                  <span
                    key={stage}
                    className={`px-2 py-0.5 rounded-full capitalize font-medium ${
                      isCurr
                        ? "bg-[#d6b88d] text-[#161719] font-semibold"
                        : isDone
                          ? "bg-[#1c2a23] text-[#6fa388]"
                          : "bg-[#111214] text-[#878073]"
                    }`}
                  >
                    {stage}
                  </span>
                );
              })}
            </div>
          </div>
          <div className="h-1.5 w-full rounded-full bg-[#111214] overflow-hidden">
            <div
              className="h-full rounded-full bg-[#d6b88d] transition-all duration-300"
              style={{ width: `${activeUpload.progress || 15}%` }}
            />
          </div>
        </div>
      ) : documents.length > 0 ? (
        <div className="mb-2 flex items-center gap-1.5 overflow-x-auto pb-0.5">
          {documents.slice(0, 4).map((doc) => (
            <button
              key={doc.id}
              type="button"
              onClick={() => onOpenSource?.({ doc_id: doc.id, source_file: doc.filename })}
              title={`Open ${doc.filename} in Library`}
              className="shrink-0 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#1f2024] border border-[#2f3137] hover:border-[#d6b88d] text-[11.5px] text-[#bdb4a4] hover:text-[#f2ece1] transition-colors cursor-pointer"
            >
              <FileText className="w-3 h-3 text-[#d6b88d]" />
              <span className="max-w-[140px] truncate">{doc.filename}</span>
            </button>
          ))}
          {documents.length > 4 && (
            <span className="shrink-0 text-[11.5px] text-[#878073] px-1.5">
              +{documents.length - 4} more
            </span>
          )}
        </div>
      ) : null}

      {/* Floating Composer & Source depth */}
      <div className="shrink-0 pt-1">
        <Composer
          value={inputValue}
          onChange={onInputChange}
          onSend={() => onSend(inputValue)}
          onStop={onStopStreaming}
          onAttach={onOpenUpload}
          onUploadFiles={onUploadFiles}
          isStreaming={isStreaming}
          disabled={isSending}
          isUploading={Boolean(activeUpload)}
          documentCount={documents.length}
          uploadLimits={uploadLimits}
        />
        <SourceDepthToggle
          value={topK}
          onChange={onTopKChange}
          documentCount={documents.length}
          uploadLimits={uploadLimits}
        />
      </div>
    </div>
  );
}
