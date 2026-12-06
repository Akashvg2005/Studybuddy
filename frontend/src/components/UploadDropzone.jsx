import React, { useRef, useState } from "react";
import { UploadCloud } from "lucide-react";

const STAGES = ["uploading", "chunking", "embedding", "clustering"];

export function UploadDropzone({
  onFilesSelected,
  activeUpload,
  documentCount = 0,
  uploadLimits = { maxFileSizeMB: 10, maxFilesPerUser: 15, maxBatchFiles: 3 },
}) {
  const inputRef = useRef(null);
  const [dragOver, setDragOver] = useState(false);
  const maxFiles = uploadLimits?.maxFilesPerUser ?? 15;
  const maxMB = uploadLimits?.maxFileSizeMB ?? 10;
  const maxBatch = uploadLimits?.maxBatchFiles ?? 3;
  const atLimit = documentCount >= maxFiles;

  const handleDrop = (e) => {
    e.preventDefault();
    setDragOver(false);
    if (e.dataTransfer?.files?.length) {
      onFilesSelected(Array.from(e.dataTransfer.files));
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      if (!activeUpload) inputRef.current?.click();
    }
  };

  return (
    <div
      role="button"
      tabIndex={0}
      aria-label="Upload PDF, Markdown, or text notes"
      onClick={() => !activeUpload && inputRef.current?.click()}
      onKeyDown={handleKeyDown}
      onDragOver={(e) => {
        e.preventDefault();
        setDragOver(true);
      }}
      onDragLeave={() => setDragOver(false)}
      onDrop={handleDrop}
      style={{ transitionTimingFunction: "cubic-bezier(.2,.7,.2,1)" }}
      className={`rounded-[16px] border-2 border-dashed p-5 text-center transition-all duration-250 ${
        activeUpload ? "cursor-default" : "cursor-pointer"
      } ${
        atLimit
          ? "border-[#d47459]/50 bg-[#301f1b]/45"
          : dragOver
            ? "border-[#d6b88d] bg-[#2e2820]"
            : "border-[#2f3137] bg-[#161719]/60 hover:border-[#d6b88d] hover:bg-[#2e2820]/60"
      }`}
    >
      <input
        ref={inputRef}
        type="file"
        accept=".pdf,.md,.txt"
        multiple
        className="hidden"
        onChange={(e) => {
          if (e.target.files?.length) {
            onFilesSelected(Array.from(e.target.files));
            e.target.value = "";
          }
        }}
      />

      {activeUpload ? (
        <div className="space-y-3 py-1">
          <div className="text-[13.5px] font-semibold text-[#f2ece1] truncate">
            {activeUpload.filename}
          </div>

          <div className="flex items-center justify-center gap-1.5 flex-wrap text-[11.5px]">
            {STAGES.map((stage, i) => {
              const currentIdx = STAGES.indexOf(activeUpload.stage);
              const isDone =
                activeUpload.stage === "done" || (currentIdx >= 0 && i < currentIdx);
              const isCurr = activeUpload.stage === stage;
              return (
                <React.Fragment key={stage}>
                  <span
                    className={`px-2.5 py-0.5 rounded-full font-medium capitalize transition-colors ${
                      isCurr
                        ? "bg-[#d6b88d] text-[#161719] font-semibold"
                        : isDone
                          ? "bg-[#1c2a23] text-[#6fa388]"
                          : "bg-[#111214] text-[#878073]"
                    }`}
                  >
                    {stage}
                  </span>
                  {i < STAGES.length - 1 && (
                    <span className="text-[#878073]" aria-hidden="true">
                      →
                    </span>
                  )}
                </React.Fragment>
              );
            })}
          </div>

          <div className="h-1.5 w-full rounded-full bg-[#111214] overflow-hidden">
            <div
              className="h-full rounded-full bg-[#d6b88d] transition-all duration-300"
              style={{ width: `${activeUpload.progress || 15}%` }}
            />
          </div>
        </div>
      ) : (
        <div className="flex flex-col items-center gap-1.5">
          <div className="w-10 h-10 rounded-full bg-[#1f2024] border border-[#2f3137] flex items-center justify-center text-[#d6b88d]">
            <UploadCloud className="w-5 h-5" />
          </div>
          <p className="text-[13.5px] font-medium text-[#f2ece1]">
            {atLimit
              ? `File limit reached (${documentCount}/${maxFiles})`
              : "Drop PDF, .md, or .txt files here"}
          </p>
          <p className="text-[12px] text-[#878073]">
            {atLimit
              ? "Delete a document below to upload a new file"
              : `${documentCount}/${maxFiles} files · max ${maxMB} MB each · up to ${maxBatch} at once`}
          </p>
        </div>
      )}
    </div>
  );
}
