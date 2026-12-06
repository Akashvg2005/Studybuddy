import React, { useEffect, useRef } from "react";
import { AssistantMessage } from "./AssistantMessage";
import { Composer } from "./Composer";
import { EmptyState } from "./EmptyState";
import { MessageBubble } from "./MessageBubble";
import { Skeleton, SmoothLoader } from "./Skeleton";
import { SourceDepthToggle } from "./SourceDepthToggle";
import { SuggestionCards } from "./SuggestionCards";
import { MessageCircle } from "lucide-react";

export function ChatThread({
  messages = [],
  loading,
  error,
  onRetry,
  hasDocuments,
  inputValue,
  onInputChange,
  topK,
  onTopKChange,
  isSending,
  isStreaming,
  onSend,
  onStopStreaming,
  onOpenUpload,
  onOpenSource,
  onShowOnMap,
  onQuizCluster,
  onCopySuccess,
}) {
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages, isSending, isStreaming]);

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

  return (
    <div className="h-full flex flex-col max-w-[800px] mx-auto px-4 pt-4 pb-3">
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

      {/* Floating Composer & Source depth */}
      <div className="shrink-0 pt-2">
        <Composer
          value={inputValue}
          onChange={onInputChange}
          onSend={() => onSend(inputValue)}
          onStop={onStopStreaming}
          onAttach={onOpenUpload}
          isStreaming={isStreaming}
          disabled={isSending}
        />
        <SourceDepthToggle value={topK} onChange={onTopKChange} />
      </div>
    </div>
  );
}
