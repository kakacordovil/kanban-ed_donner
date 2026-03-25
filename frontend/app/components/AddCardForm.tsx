"use client";

import { useState, useRef, useEffect } from "react";

interface Props {
  onAdd: (title: string, details: string) => void;
  onCancel: () => void;
}

export default function AddCardForm({ onAdd, onCancel }: Props) {
  const [title, setTitle] = useState("");
  const [details, setDetails] = useState("");
  const titleRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    titleRef.current?.focus();
  }, []);

  const handleSubmit = () => {
    if (!title.trim()) return;
    onAdd(title.trim(), details.trim());
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
    if (e.key === "Escape") {
      onCancel();
    }
  };

  return (
    <div className="bg-white rounded-lg border border-[#209dd7]/40 shadow-md p-3 mt-2">
      <input
        ref={titleRef}
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="Card title"
        className="w-full text-sm font-medium text-gray-800 border border-gray-200 rounded-md px-2.5 py-2 focus:outline-none focus:ring-2 focus:ring-[#209dd7]/40 focus:border-[#209dd7] transition placeholder:text-gray-400"
      />
      <textarea
        value={details}
        onChange={(e) => setDetails(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="Details (optional)"
        rows={2}
        className="w-full text-xs text-gray-600 border border-gray-200 rounded-md px-2.5 py-2 mt-2 focus:outline-none focus:ring-2 focus:ring-[#209dd7]/40 focus:border-[#209dd7] transition resize-none placeholder:text-gray-400 leading-relaxed"
      />
      <div className="flex gap-2 mt-2">
        <button
          onClick={handleSubmit}
          disabled={!title.trim()}
          className="flex-1 py-1.5 text-xs font-semibold text-white bg-[#753991] hover:bg-[#6a3382] disabled:opacity-40 disabled:cursor-not-allowed rounded-md transition-colors"
        >
          Add card
        </button>
        <button
          onClick={onCancel}
          className="px-3 py-1.5 text-xs font-medium text-[#888888] hover:text-gray-700 hover:bg-gray-100 rounded-md transition-colors"
        >
          Cancel
        </button>
      </div>
    </div>
  );
}
