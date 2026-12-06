import React, { useRef, useState } from "react";
import { UploadCloud } from "lucide-react";

const STAGES = ["uploading", "chunking", "embedding", "clustering"];

export function UploadDropzone({ onFilesSelected, activeUpload }) {
  const inputRef = useRef(null);
  const [dragOver, setDragOver] = useState(false);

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
      inputRef.current?.click();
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
        dragOver
          ? "border-[#c4552b] bg-[#f6e3d9]/55"
          : "border-[#e4ddcf] bg-[#efeae0]/45 hover:border-[#c4552b] hover:bg-[#f6e3d9]/30"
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
          <div className="text-[13.5px] font-semibold text-[#201d18] truncate">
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
                        ? "bg-[#c4552b] text-[#fffdf8]"
                        : isDone
                          ? "bg-[#e4efe8] text-[#4f7a62]"
                          : "bg-[#efeae0] text-[#8d8577]"
                    }`}
                  >
                    {stage}
                  </span>
                  {i < STAGES.length - 1 && (
                    <span className="text-[#8d8577]" aria-hidden="true">
                      →
                    </span>
                  )}
                </React.Fragment>
              );
            })}
          </div>

          <div className="h-1.5 w-full rounded-full bg-[#efeae0] overflow-hidden">
            <div
              className="h-full rounded-full bg-[#c4552b] transition-all duration-300"
              style={{ width: `${activeUpload.progress || 15}%` }}
            />
          </div>
        </div>
      ) : (
        <div className="flex flex-col items-center gap-1.5">
          <div className="w-10 h-10 rounded-full bg-[#fffdf8] border border-[#e4ddcf] flex items-center justify-center text-[#c4552b]">
            <UploadCloud className="w-5 h-5" />
          </div>
          <p className="text-[13.5px] font-medium text-[#201d18]">
            Drop PDF, .md, or .txt files here
          </p>
          <p className="text-[12px] text-[#8d8577]">
            or click to browse · auto-chunked &amp; mapped
          </p>
        </div>
      )}
    </div>
  );
}
