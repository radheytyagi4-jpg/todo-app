import { useState, useEffect, useRef } from "react";

const STORAGE_KEY = "todos";

export default function App() {
  const [todos, setTodos] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    } catch {
      return [];
    }
  });
  const [input, setInput] = useState("");
  const [filter, setFilter] = useState("all"); // all | active | done
  const inputRef = useRef(null);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
  }, [todos]);

  const addTodo = (e) => {
    e.preventDefault();
    const text = input.trim();
    if (!text) return;
    setTodos((t) => [
      { id: Date.now().toString(36) + Math.random().toString(36).slice(2), text, done: false },
      ...t,
    ]);
    setInput("");
    inputRef.current?.focus();
  };

  const toggle = (id) =>
    setTodos((t) => t.map((td) => (td.id === id ? { ...td, done: !td.done } : td)));

  const remove = (id) => setTodos((t) => t.filter((td) => td.id !== id));

  const clearDone = () => setTodos((t) => t.filter((td) => !td.done));

  const visible = todos.filter((t) =>
    filter === "all" ? true : filter === "active" ? !t.done : t.done
  );

  const activeCount = todos.filter((t) => !t.done).length;
  const doneCount = todos.length - activeCount;

  return (
    <div className="min-h-screen flex justify-center px-5 py-10 font-mono">
      <div className="w-full max-w-md">
        {/* Header */}
        <div className="mb-7">
          <div className="flex items-baseline gap-2.5 mb-1">
            <h1 className="text-2xl font-bold text-[#F2EFE9] tracking-tight">To-do</h1>
            <span className="text-muted text-sm">{activeCount} left</span>
          </div>
          <div className="h-px bg-gradient-to-r from-accent to-transparent" />
        </div>

        {/* Input */}
        <form onSubmit={addTodo} className="flex gap-2 mb-5">
          <input
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Add a task..."
            className="flex-1 bg-panel border border-border rounded-lg px-3.5 py-3 text-sm text-[#F2EFE9] outline-none focus:border-accent transition-colors"
          />
          <button
            type="submit"
            aria-label="Add task"
            className="w-11 bg-accent hover:bg-[#f0af4c] rounded-lg text-ink text-xl font-bold transition-colors"
          >
            +
          </button>
        </form>

        {/* Filters */}
        <div className="flex items-center gap-1.5 mb-4">
          {["all", "active", "done"].map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`text-xs uppercase tracking-wide px-3 py-1.5 rounded-md border transition-colors ${
                filter === f
                  ? "bg-[#2E3A4A] border-[#3E4C5E] text-[#F2EFE9]"
                  : "bg-transparent border-transparent text-muted hover:text-[#F2EFE9]"
              }`}
            >
              {f}
            </button>
          ))}
          {doneCount > 0 && (
            <button
              onClick={clearDone}
              className="ml-auto text-xs text-muted underline hover:text-[#F2EFE9] transition-colors"
            >
              clear done
            </button>
          )}
        </div>

        {/* List */}
        <div className="flex flex-col gap-1.5">
          {visible.length === 0 && (
            <div className="text-muted text-sm py-8 text-center">
              {todos.length === 0
                ? "Nothing here yet. Add your first task above."
                : "No tasks in this view."}
            </div>
          )}
          {visible.map((t) => (
            <div
              key={t.id}
              className="flex items-center gap-2.5 bg-panel border border-border rounded-lg px-3 py-2.5"
            >
              <button
                onClick={() => toggle(t.id)}
                aria-label={t.done ? "Mark as not done" : "Mark as done"}
                className={`w-5 h-5 shrink-0 rounded flex items-center justify-center border-[1.5px] transition-colors ${
                  t.done ? "bg-accent border-accent" : "bg-transparent border-[#4A5768]"
                }`}
              >
                {t.done && (
                  <span className="text-ink text-xs font-black leading-none">✓</span>
                )}
              </button>
              <span
                className={`flex-1 text-sm break-words ${
                  t.done ? "text-[#6E7B8A] line-through" : "text-[#E5E1D8]"
                }`}
              >
                {t.text}
              </span>
              <button
                onClick={() => remove(t.id)}
                aria-label="Delete task"
                className="text-[#6E7B8A] hover:text-[#E5E1D8] transition-colors px-1"
              >
                ✕
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
