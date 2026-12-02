
import { AnimatePresence } from "framer-motion";
import TodoItem from "./ToDoItem";
import type { Todo } from "./../hooks/useTodos";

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
      <div className="flex flex-col items-center justify-center py-16 text-muted-foreground">
        <div className="text-5xl mb-4">✨</div>
        <p className="text-lg font-medium">All clear!</p>
        <p className="text-sm">Add a task to get started</p>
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
