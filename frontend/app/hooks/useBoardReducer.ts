import { useReducer } from "react";
import { BoardState, Card, Column } from "@/app/types/kanban";
import { initialBoard } from "@/app/data/initialData";

type Action =
  | { type: "RENAME_COLUMN"; columnId: string; title: string }
  | { type: "ADD_CARD"; columnId: string; title: string; details: string }
  | { type: "DELETE_CARD"; columnId: string; cardId: string }
  | { type: "UPDATE_CARD"; columnId: string; card: Card }
  | {
      type: "MOVE_CARD";
      sourceColumnId: string;
      destinationColumnId: string;
      sourceIndex: number;
      destinationIndex: number;
    };

function boardReducer(state: BoardState, action: Action): BoardState {
  switch (action.type) {
    case "RENAME_COLUMN":
      return state.map((col) =>
        col.id === action.columnId ? { ...col, title: action.title } : col
      );

    case "ADD_CARD": {
      const newCard: Card = {
        id: `card-${Date.now()}`,
        title: action.title,
        details: action.details,
      };
      return state.map((col) =>
        col.id === action.columnId
          ? { ...col, cards: [...col.cards, newCard] }
          : col
      );
    }

    case "DELETE_CARD":
      return state.map((col) =>
        col.id === action.columnId
          ? { ...col, cards: col.cards.filter((c) => c.id !== action.cardId) }
          : col
      );

    case "UPDATE_CARD":
      return state.map((col) =>
        col.id === action.columnId
          ? {
              ...col,
              cards: col.cards.map((c) =>
                c.id === action.card.id ? action.card : c
              ),
            }
          : col
      );

    case "MOVE_CARD": {
      const { sourceColumnId, destinationColumnId, sourceIndex, destinationIndex } =
        action;
      const sourceCol = state.find((c) => c.id === sourceColumnId)!;
      const card = sourceCol.cards[sourceIndex];

      if (sourceColumnId === destinationColumnId) {
        const newCards = [...sourceCol.cards];
        newCards.splice(sourceIndex, 1);
        newCards.splice(destinationIndex, 0, card);
        return state.map((col) =>
          col.id === sourceColumnId ? { ...col, cards: newCards } : col
        );
      }

      const destCol = state.find((c) => c.id === destinationColumnId)!;
      const sourceCards = sourceCol.cards.filter((_, i) => i !== sourceIndex);
      const destCards = [...destCol.cards];
      destCards.splice(destinationIndex, 0, card);

      return state.map((col) => {
        if (col.id === sourceColumnId) return { ...col, cards: sourceCards };
        if (col.id === destinationColumnId) return { ...col, cards: destCards };
        return col;
      });
    }

    default:
      return state;
  }
}

export function useBoardReducer() {
  return useReducer(boardReducer, initialBoard);
}

export { boardReducer };
export type { Action };
