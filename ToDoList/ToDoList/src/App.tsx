import { useState } from "react";
import { motion } from "framer-motion";

import TodoInput from "./Pages/ToDoInput";
import TodoList from "./Pages/ToDolist";
import { useTodos } from "./hooks/useTodos";
import { useLocation } from "react-router-dom";
import { useParams } from "react-router-dom";
import {useNavigate} from "react-router-dom";

type Filter = "all" | "active" | "completed";

const filters: { key: Filter; label: string }[] = [
  { key: "all", label: "All" },
  { key: "active", label: "Active" },
  { key: "completed", label: "Done" },
];



const Index = () => {
  // React Router hooks
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const location = useLocation();

  // Get username from navigation state
  const username = location.state?.username || "";

  // State
  const [filter, setFilter] = useState<Filter>("all");

  // Todo functionality
  const {
    todos,
    addTodo,
    toggleTodo,
    deleteTodo,
    editTodo,
    clearCompleted,
    remaining,
    completedCount,
    loading,
    error,
  } = useTodos();

  // Check user ID
  if (!id || id === "undefined") {
    return (
      <div className="flex items-center justify-center min-h-screen bg-orange-100 text-foreground">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4">Oops!</h1>
          <p className="text-lg mb-6">
            We couldn't find your user ID.
          </p>

          <button
            onClick={() => navigate("/", { replace: true })}
            className="px-6 py-3 rounded-xl bg-red-800 text-white font-semibold hover:bg-red-900 transition-colors"
          >
            Back to Login
          </button>
        </div>
      </div>
    );
  }

  const filtered = todos.filter((t) => {
    if (filter === "active") return !t.completed;
    if (filter === "completed") return t.completed;
    return true;
  });

  // Keep your existing return JSX below...

 

  return (
    <div className="min-h-screen bg-orange-100 text-foreground">
      <div className="mx-auto max-w-lg px-4 py-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8 text-center"
        >
          <div className="mb-8">
  <div className="inline-flex items-center gap-3 mb-3">
   

    <h1 className="font-display text-4xl font-bold text-foreground tracking-tight">
      Welcome, <span className="text-red-800">{username?.trim().split(/\s+/)[0]}</span>
    </h1>
  </div>

  <p className="text-lg font-medium text-foreground/80 mt-1">
    Got something to do? Let's turn your plans into progress.
  </p>


</div>
          <p className="text-muted-foreground text-sm">
            {remaining} task{remaining !== 1 ? "s" : ""} remaining
          </p>
        </motion.div>

        {/* Input */}
        <div className="mb-6">
          <TodoInput onAdd={addTodo} />
        </div>

        {/* Filters */}
        <div className="mb-5 flex items-center justify-between">
          <div className="flex gap-1 rounded-lg bg-secondary p-1">
            {filters.map((f) => (
              <button
                key={f.key}
                onClick={() => setFilter(f.key)}
                className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                  filter === f.key
                    ? "bg-green-500 text-foreground shadow-sm"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
          {completedCount > 0 && (
            <button
              onClick={clearCompleted}
              className="text-xs font-medium text-muted-foreground hover:text-destructive transition-colors"
            >
              Clear done ({completedCount})
            </button>
          )}
        </div>

        {/* List */}
        <TodoList
          todos={filtered}
          loading={loading}
          error={error}
          onToggle={toggleTodo}
          onDelete={deleteTodo}
          onEdit={editTodo}
        />
      </div>
    </div>
  );
};

export default Index;
