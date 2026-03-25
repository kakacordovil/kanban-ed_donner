"use client";

import { DragDropContext, DropResult } from "@hello-pangea/dnd";
import { useBoardReducer } from "@/app/hooks/useBoardReducer";
import KanbanColumn from "./KanbanColumn";

export default function KanbanBoard() {
  const [board, dispatch] = useBoardReducer();

  const handleDragEnd = (result: DropResult) => {
    const { source, destination } = result;
    if (!destination) return;
    if (
      source.droppableId === destination.droppableId &&
      source.index === destination.index
    )
      return;

    dispatch({
      type: "MOVE_CARD",
      sourceColumnId: source.droppableId,
      destinationColumnId: destination.droppableId,
      sourceIndex: source.index,
      destinationIndex: destination.index,
    });
  };

  return (
    <DragDropContext onDragEnd={handleDragEnd}>
      <div className="flex gap-5 overflow-x-auto pb-6 px-6">
        {board.map((column) => (
          <KanbanColumn
            key={column.id}
            column={column}
            onRename={(columnId, title) =>
              dispatch({ type: "RENAME_COLUMN", columnId, title })
            }
            onAddCard={(columnId, title, details) =>
              dispatch({ type: "ADD_CARD", columnId, title, details })
            }
            onDeleteCard={(columnId, cardId) =>
              dispatch({ type: "DELETE_CARD", columnId, cardId })
            }
            onUpdateCard={(columnId, card) =>
              dispatch({ type: "UPDATE_CARD", columnId, card })
            }
          />
        ))}
      </div>
    </DragDropContext>
  );
}
