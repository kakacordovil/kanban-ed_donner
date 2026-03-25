"use client";

import { useState, useRef, useEffect } from "react";
import { Droppable } from "@hello-pangea/dnd";
import { Column, Card } from "@/app/types/kanban";
import KanbanCard from "./KanbanCard";
import AddCardForm from "./AddCardForm";

interface Props {
  column: Column;
  onRename: (columnId: string, title: string) => void;
  onAddCard: (columnId: string, title: string, details: string) => void;
  onDeleteCard: (columnId: string, cardId: string) => void;
  onUpdateCard: (columnId: string, card: Card) => void;
}

export default function KanbanColumn({
  column,
  onRename,
  onAddCard,
  onDeleteCard,
  onUpdateCard,
}: Props) {
  const [editing, setEditing] = useState(false);
  const [titleValue, setTitleValue] = useState(column.title);
  const [addingCard, setAddingCard] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (editing) inputRef.current?.select();
  }, [editing]);

  const commitRename = () => {
    const trimmed = titleValue.trim();
    if (trimmed && trimmed !== column.title) {
      onRename(column.id, trimmed);
    } else {
      setTitleValue(column.title);
    }
    setEditing(false);
  };

  return (
    <div className="flex flex-col w-72 shrink-0">
      <div className="flex items-center justify-between mb-3 px-1">
        {editing ? (
          <input
            ref={inputRef}
            value={titleValue}
            onChange={(e) => setTitleValue(e.target.value)}
            onBlur={commitRename}
            onKeyDown={(e) => {
              if (e.key === "Enter") commitRename();
              if (e.key === "Escape") {
                setTitleValue(column.title);
                setEditing(false);
              }
            }}
            className="flex-1 text-sm font-bold text-[#032147] bg-white border border-[#209dd7] rounded-md px-2 py-1 focus:outline-none focus:ring-2 focus:ring-[#209dd7]/40"
          />
        ) : (
          <button
            onClick={() => setEditing(true)}
            className="flex-1 text-left text-sm font-bold text-[#032147] hover:text-[#209dd7] transition-colors truncate"
            title="Click to rename"
          >
            {column.title}
          </button>
        )}
        <span className="ml-2 min-w-[1.5rem] text-center text-xs font-semibold text-white bg-[#209dd7] rounded-full px-1.5 py-0.5">
          {column.cards.length}
        </span>
      </div>

      <Droppable droppableId={column.id}>
        {(provided, snapshot) => (
          <div
            ref={provided.innerRef}
            {...provided.droppableProps}
            className={`
              flex-1 flex flex-col gap-2 min-h-[6rem] rounded-xl p-2 transition-colors
              ${snapshot.isDraggingOver ? "bg-[#209dd7]/10 ring-2 ring-[#209dd7]/30" : "bg-gray-100/60"}
            `}
          >
            {column.cards.map((card, index) => (
              <KanbanCard
                key={card.id}
                card={card}
                index={index}
                columnId={column.id}
                onDelete={onDeleteCard}
                onUpdate={onUpdateCard}
              />
            ))}
            {provided.placeholder}

            {addingCard ? (
              <AddCardForm
                onAdd={(title, details) => {
                  onAddCard(column.id, title, details);
                  setAddingCard(false);
                }}
                onCancel={() => setAddingCard(false)}
              />
            ) : (
              <button
                onClick={() => setAddingCard(true)}
                className="mt-1 w-full py-2 text-xs font-medium text-[#888888] hover:text-[#209dd7] hover:bg-white/80 rounded-lg border border-dashed border-gray-300 hover:border-[#209dd7] transition-all"
              >
                + Add card
              </button>
            )}
          </div>
        )}
      </Droppable>
    </div>
  );
}
