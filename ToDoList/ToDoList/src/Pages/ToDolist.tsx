
import { AnimatePresence } from "framer-motion";
import TodoItem from "./ToDoItem";
import type { Todo } from "./../hooks/useTodos";
import { ListChecks } from "lucide-react";

interface TodoListProps {
  todos: Todo[];
  loading: boolean;
  error: string | null;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onEdit: (id: string, text: string) => void;
}

const TodoList = ({ todos, loading, error, onToggle, onDelete, onEdit }: TodoListProps) => {
  // Loading state
  if (loading) {
    return <p className="text-center py-10">Loading tasks...</p>;
  }

  // Empty state
  if (todos.length === 0 && error) {
    return <p role="alert" className="py-10 text-center text-destructive">{error}</p>;
  }

  if (todos.length === 0) {
    return (
     <div className="flex flex-col items-center justify-center py-16 px-4 text-center">
  <div className="flex h-20 w-20 items-center justify-center rounded-3xl bg-red-50 border border-red-100 mb-5">
    <ListChecks className="h-10 w-10 text-red-800" />
  </div>

  <h3 className="text-xl font-bold text-foreground mb-2">
    You're all caught up!
  </h3>

  <p className="text-sm text-muted-foreground max-w-sm leading-relaxed">
    No tasks on your list right now. Add a new task and take the first step
    towards getting things done.
  </p>
</div>
    );
  }

  // Display tasks
  return (
    <div className="flex flex-col gap-2">
      {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
      <AnimatePresence mode="popLayout">
        {todos.map((todo) => (
          <TodoItem
            key={todo.id}
            todo={todo}
            onToggle={onToggle}
            onDelete={onDelete}
            onEdit={onEdit}
          />
        ))}
      </AnimatePresence>
    </div>
  );
};

export default TodoList;
