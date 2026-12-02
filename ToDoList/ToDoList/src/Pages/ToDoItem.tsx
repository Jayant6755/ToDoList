import { useState } from "react";
import { motion } from "framer-motion";
import { Check, Trash2, Pencil, X, Save } from "lucide-react";
import type { Todo } from "./../hooks/useTodos";

interface TodoItemProps {
  todo: Todo;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onEdit: (id: string, text: string) => void;
}

const TodoItem = ({ todo, onToggle, onDelete, onEdit }: TodoItemProps) => {
  const [editing, setEditing] = useState(false);
  const [editText, setEditText] = useState(todo.text);

  const handleSave = () => {
    if (editText.trim()) {
      onEdit(todo.id, editText);
      setEditing(false);
    }
  };
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, x: 80, transition: { duration: 0.2 } }}
      className="group flex items-center gap-3 rounded-xl border border-border bg-card px-4 py-3 shadow-sm transition-shadow hover:shadow-md"
    >
      {/* Checkbox */}
      <button
        onClick={() => onToggle(todo.id)}
        className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 transition-colors ${
          todo.completed
            ? "border-todo-complete bg-todo-complete bg-green-300"
            : "border-muted-foreground/40 hover:border-primary"
        }`}
      >
        {todo.completed && <Check className="h-3.5 w-3.5 text-todo-complete-foreground" />}
      </button>

      {/* Text / Edit */}
      {editing ? (
        <input
          autoFocus
          value={editText}
          onChange={(e) => setEditText(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSave()}
          className="flex-1 bg-transparent outline-none border-b border-primary/40 pb-0.5 text-foreground"
        />
      ) : (
        <span
          className={`flex-1 text-sm transition-colors ${
            todo.completed ? "line-through text-muted-foreground" : "text-foreground"
          }`}
        >
          {todo.text}
        </span>
      )}

      {/* Actions */}
      <div className="flex items-center gap-1 lg:md:opacity-0 lg:md:group-hover:opacity-100 transition-opacity">
        {editing ? (
          <>
            <button onClick={handleSave} className="rounded-md p-1.5 text-todo-complete hover:bg-secondary">
              <Save className="h-4 w-4" />
            </button>
            <button onClick={() => setEditing(false)} className="rounded-md p-1.5 text-muted-foreground hover:bg-secondary">
              <X className="h-4 w-4" />
            </button>
          </>
        ) : (
          <>
            <button onClick={() => { setEditing(true); setEditText(todo.text); }} className="rounded-md p-1.5 text-muted-foreground hover:bg-secondary hover:text-foreground">
              <Pencil className="h-4 w-4" />
            </button>
            <button onClick={() => onDelete(todo.id)} className="rounded-md p-1.5 text-muted-foreground hover:bg-destructive/10 hover:text-destructive">
              <Trash2 className="h-4 w-4" />
            </button>
          </>
        )}
      </div>
    </motion.div>
  );
};

export default TodoItem;
