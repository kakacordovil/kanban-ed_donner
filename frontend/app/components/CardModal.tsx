"use client";

import { useState, useEffect, useRef } from "react";
import { Card } from "@/app/types/kanban";

interface Props {
  card: Card;
  onClose: () => void;
  onSave: (card: Card) => void;
  onDelete: () => void;
}

export default function CardModal({ card, onClose, onSave, onDelete }: Props) {
  const [title, setTitle] = useState(card.title);
  const [details, setDetails] = useState(card.details);
  const titleRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    titleRef.current?.focus();
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [onClose]);

  const handleSave = () => {
    if (!title.trim()) return;
    onSave({ ...card, title: title.trim(), details: details.trim() });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-xl shadow-2xl w-full max-w-md mx-4 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="h-1 bg-gradient-to-r from-[#209dd7] via-[#753991] to-[#ecad0a]" />
        <div className="px-6 py-5">
          <label className="block text-xs font-semibold text-[#888888] uppercase tracking-wider mb-1">
            Title
          </label>
          <input
            ref={titleRef}
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSave()}
            className="w-full text-base font-semibold text-gray-800 border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#209dd7]/40 focus:border-[#209dd7] transition"
            placeholder="Card title"
          />

          <label className="block text-xs font-semibold text-[#888888] uppercase tracking-wider mt-4 mb-1">
            Details
          </label>
          <textarea
            value={details}
            onChange={(e) => setDetails(e.target.value)}
            rows={4}
            className="w-full text-sm text-gray-700 border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#209dd7]/40 focus:border-[#209dd7] transition resize-none leading-relaxed"
            placeholder="Add details..."
          />
        </div>

        <div className="px-6 pb-5 flex items-center justify-between gap-3">
          <button
            onClick={onDelete}
            className="text-sm text-red-400 hover:text-red-600 font-medium transition-colors"
          >
            Delete card
          </button>
          <div className="flex gap-2">
            <button
              onClick={onClose}
              className="px-4 py-2 text-sm text-[#888888] hover:text-gray-700 font-medium transition-colors rounded-lg hover:bg-gray-100"
            >
              Cancel
            </button>
            <button
              onClick={handleSave}
              disabled={!title.trim()}
              className="px-4 py-2 text-sm font-semibold text-white bg-[#753991] hover:bg-[#6a3382] disabled:opacity-40 disabled:cursor-not-allowed rounded-lg transition-colors"
            >
              Save
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
