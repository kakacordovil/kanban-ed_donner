import KanbanBoard from "@/app/components/KanbanBoard";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-[#f0f2f5]">
      <header className="bg-[#032147] shadow-lg shrink-0">
        <div className="max-w-screen-2xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-7 h-7 rounded-md bg-[#ecad0a] flex items-center justify-center">
              <div className="grid grid-cols-2 gap-0.5 p-1">
                <div className="w-1.5 h-1.5 bg-[#032147] rounded-sm" />
                <div className="w-1.5 h-1.5 bg-[#032147] rounded-sm" />
                <div className="w-1.5 h-1.5 bg-[#032147] rounded-sm" />
                <div className="w-1.5 h-1.5 bg-[#032147] rounded-sm" />
              </div>
            </div>
            <h1 className="text-lg font-bold text-white tracking-tight">
              Kanban Board
            </h1>
          </div>
          <p className="text-sm text-[#888888]">
            Drag cards between columns to update status
          </p>
        </div>
        <div className="h-0.5 bg-gradient-to-r from-[#209dd7] via-[#753991] to-[#ecad0a]" />
      </header>

      <main className="flex-1 py-6 overflow-hidden">
        <KanbanBoard />
      </main>
    </div>
  );
}
