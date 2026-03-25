import { describe, it, expect } from "vitest";
import { boardReducer } from "@/app/hooks/useBoardReducer";
import { BoardState } from "@/app/types/kanban";

const baseState: BoardState = [
  {
    id: "col-1",
    title: "Backlog",
    cards: [
      { id: "card-1", title: "First card", details: "Some details" },
      { id: "card-2", title: "Second card", details: "" },
    ],
  },
  {
    id: "col-2",
    title: "To Do",
    cards: [],
  },
];

describe("boardReducer - RENAME_COLUMN", () => {
  it("renames the correct column", () => {
    const next = boardReducer(baseState, {
      type: "RENAME_COLUMN",
      columnId: "col-1",
      title: "Ideas",
    });
    expect(next[0].title).toBe("Ideas");
    expect(next[1].title).toBe("To Do");
  });

  it("does not change other columns when renaming one", () => {
    const next = boardReducer(baseState, {
      type: "RENAME_COLUMN",
      columnId: "col-2",
      title: "Sprint 1",
    });
    expect(next[0].title).toBe("Backlog");
    expect(next[1].title).toBe("Sprint 1");
  });
});

describe("boardReducer - ADD_CARD", () => {
  it("adds a card to the specified column", () => {
    const next = boardReducer(baseState, {
      type: "ADD_CARD",
      columnId: "col-2",
      title: "New task",
      details: "Do something important",
    });
    expect(next[1].cards).toHaveLength(1);
    expect(next[1].cards[0].title).toBe("New task");
    expect(next[1].cards[0].details).toBe("Do something important");
  });

  it("appends the card at the end of existing cards", () => {
    const next = boardReducer(baseState, {
      type: "ADD_CARD",
      columnId: "col-1",
      title: "Third card",
      details: "",
    });
    expect(next[0].cards).toHaveLength(3);
    expect(next[0].cards[2].title).toBe("Third card");
  });

  it("assigns a unique id to the new card", () => {
    const next = boardReducer(baseState, {
      type: "ADD_CARD",
      columnId: "col-1",
      title: "Another card",
      details: "",
    });
    const ids = next[0].cards.map((c) => c.id);
    const unique = new Set(ids);
    expect(unique.size).toBe(ids.length);
  });

  it("does not affect other columns", () => {
    const next = boardReducer(baseState, {
      type: "ADD_CARD",
      columnId: "col-2",
      title: "New task",
      details: "",
    });
    expect(next[0].cards).toHaveLength(2);
  });
});

describe("boardReducer - DELETE_CARD", () => {
  it("removes the card from the column", () => {
    const next = boardReducer(baseState, {
      type: "DELETE_CARD",
      columnId: "col-1",
      cardId: "card-1",
    });
    expect(next[0].cards).toHaveLength(1);
    expect(next[0].cards[0].id).toBe("card-2");
  });

  it("does not affect other columns when deleting", () => {
    const next = boardReducer(baseState, {
      type: "DELETE_CARD",
      columnId: "col-1",
      cardId: "card-1",
    });
    expect(next[1].cards).toHaveLength(0);
  });

  it("handles deleting a non-existent card gracefully", () => {
    const next = boardReducer(baseState, {
      type: "DELETE_CARD",
      columnId: "col-1",
      cardId: "card-999",
    });
    expect(next[0].cards).toHaveLength(2);
  });
});

describe("boardReducer - MOVE_CARD", () => {
  it("moves a card to another column", () => {
    const next = boardReducer(baseState, {
      type: "MOVE_CARD",
      sourceColumnId: "col-1",
      destinationColumnId: "col-2",
      sourceIndex: 0,
      destinationIndex: 0,
    });
    expect(next[0].cards).toHaveLength(1);
    expect(next[1].cards).toHaveLength(1);
    expect(next[1].cards[0].id).toBe("card-1");
  });

  it("reorders cards within the same column", () => {
    const next = boardReducer(baseState, {
      type: "MOVE_CARD",
      sourceColumnId: "col-1",
      destinationColumnId: "col-1",
      sourceIndex: 0,
      destinationIndex: 1,
    });
    expect(next[0].cards[0].id).toBe("card-2");
    expect(next[0].cards[1].id).toBe("card-1");
  });
});
