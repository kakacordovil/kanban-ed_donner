"use client";

import { useState } from "react";
import { Draggable } from "@hello-pangea/dnd";
import { Card } from "@/app/types/kanban";
import CardModal from "./CardModal";

interface Props {
  card: Card;
  index: number;
  columnId: string;
  onDelete: (columnId: string, cardId: string) => void;
  onUpdate: (columnId: string, card: Card) => void;
}

export default function KanbanCard({
  card,
  index,
  columnId,
  onDelete,
  onUpdate,
}: Props) {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <>
      <Draggable draggableId={card.id} index={index}>
        {(provided, snapshot) => (
          <div
            ref={provided.innerRef}
            {...provided.draggableProps}
            {...provided.dragHandleProps}
            onClick={() => setModalOpen(true)}
            className={`
              group relative bg-white rounded-lg border border-gray-100 px-4 py-3 cursor-pointer
              shadow-sm hover:shadow-md transition-all duration-150 select-none
              ${snapshot.isDragging ? "shadow-lg rotate-1 border-[#209dd7] ring-2 ring-[#209dd7]/20" : ""}
            `}
          >
            <div
              className="absolute left-0 top-0 bottom-0 w-1 rounded-l-lg bg-[#ecad0a] opacity-0 group-hover:opacity-100 transition-opacity"
              aria-hidden
            />
            <h3 className="text-sm font-semibold text-gray-800 leading-snug pr-6">
              {card.title}
            </h3>
            {card.details && (
              <p className="mt-1 text-xs text-[#888888] line-clamp-2 leading-relaxed">
                {card.details}
              </p>
            )}
            <button
              onClick={(e) => {
                e.stopPropagation();
                onDelete(columnId, card.id);
              }}
              aria-label="Delete card"
              className="
                absolute top-2 right-2 w-5 h-5 flex items-center justify-center
                text-gray-300 hover:text-red-400 hover:bg-red-50 rounded
                opacity-0 group-hover:opacity-100 transition-all text-xs leading-none
              "
            >
              &times;
            </button>
          </div>
        )}
      </Draggable>

      {modalOpen && (
        <CardModal
          card={card}
          onClose={() => setModalOpen(false)}
          onSave={(updated) => {
            onUpdate(columnId, updated);
            setModalOpen(false);
          }}
          onDelete={() => {
            onDelete(columnId, card.id);
            setModalOpen(false);
          }}
        />
      )}
    </>
  );
}
