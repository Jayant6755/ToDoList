import { useState, useCallback, useEffect } from "react";
import { useParams } from "react-router-dom";

export interface Todo {
  id: string;
  text: string;
  completed: boolean;
  createdAt: number;
}

interface ApiTodo {
  _id: string;
  title: string;
  completed: boolean;
}

function toTodo(task: ApiTodo): Todo {
  return {
    id: task._id,
    text: task.title,
    completed: task.completed,
    createdAt: Date.now(),
  };
}

const API_URL = "https://todolist-2-2akw.onrender.com/api/user";

export function useTodos() {
  const { id: userId } = useParams<{ id: string }>();
  const [todos, setTodos] = useState<Todo[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    const fetchTodos = async () => {
      if (!userId) {
        setError("Cannot load tasks: user ID is missing from the URL.");
        setLoading(false);
        return;
      }

      setLoading(true);
      setError(null);
  
      try {
        const response = await fetch(`${API_URL}/tasks/${userId}`, {
          signal: controller.signal,
        });
        if (!response.ok) {
          throw new Error(`Failed to fetch tasks (${response.status})`);
        }

        const data: ApiTodo[] = await response.json();
        console.log("Fetched tasks:", data);
        setTodos(data.map(toTodo));
      } catch (fetchError) {
        if (!controller.signal.aborted) {
          setError(fetchError instanceof Error ? fetchError.message : "Failed to fetch tasks.");
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    void fetchTodos();
    return () => controller.abort();
  }, [userId]);

  const addTodo = useCallback(async (text: string): Promise<boolean> => {
    if (!userId) {
      setError("Cannot add task: user ID is missing from the URL.");
      return false;
    }

    try {
      const response = await fetch(`${API_URL}/task`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: userId, title: text.trim(), completed: false }),
      });
      if (!response.ok) {
        throw new Error(`Failed to add task (${response.status})`);
      }

      const task: ApiTodo = await response.json();
      setTodos((current) => [toTodo(task), ...current]);
      setError(null);
      return true;
    } catch (addError) {
      setError(addError instanceof Error ? addError.message : "Failed to add task.");
      return false;
    }
  }, [userId]);

  const toggleTodo = useCallback(async (id: string) => {
    const todo = todos.find((item) => item.id === id);
    if (!todo) return;

    try {
      const response = await fetch(`${API_URL}/task/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ completed: !todo.completed }),
      });
      if (!response.ok) {
        throw new Error(`Failed to update task (${response.status})`);
      }

      setTodos((current) =>
        current.map((item) => item.id === id ? { ...item, completed: !todo.completed } : item)
      );
      setError(null);
    } catch (updateError) {
      setError(updateError instanceof Error ? updateError.message : "Failed to update task.");
    }
  }, [todos]);

  const deleteTodo = useCallback(async (id: string) => {
    try {
      const response = await fetch(`${API_URL}/task/${id}`, { method: "DELETE" });
      if (!response.ok) {
        throw new Error(`Failed to delete task (${response.status})`);
      }

      setTodos((current) => current.filter((todo) => todo.id !== id));
      setError(null);
    } catch (deleteError) {
      setError(deleteError instanceof Error ? deleteError.message : "Failed to delete task.");
    }
  }, []);

  const editTodo = useCallback(async (id: string, text: string) => {
    try {
      const response = await fetch(`${API_URL}/task/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title: text.trim() }),
      });
      if (!response.ok) {
        throw new Error(`Failed to update task (${response.status})`);
      }

      setTodos((current) =>
        current.map((todo) => todo.id === id ? { ...todo, text: text.trim() } : todo)
      );
      setError(null);
    } catch (updateError) {
      setError(updateError instanceof Error ? updateError.message : "Failed to update task.");
    }
  }, []);

  const clearCompleted = useCallback(async () => {
    const completedTodos = todos.filter((todo) => todo.completed);
    const results = await Promise.all(completedTodos.map(async (todo) => {
      try {
        const response = await fetch(`${API_URL}/task/${todo.id}`, { method: "DELETE" });
        if (!response.ok) {
          throw new Error(`Failed to delete task (${response.status})`);
        }
        return todo.id;
      } catch (deleteError) {
        setError(deleteError instanceof Error ? deleteError.message : "Failed to delete task.");
        return null;
      }
    }));

    const deletedIds = new Set(results.filter((id): id is string => id !== null));
    setTodos((current) => current.filter((todo) => !deletedIds.has(todo.id)));
    if (deletedIds.size === completedTodos.length) {
      setError(null);
    }
  }, [todos]);

  const remaining = todos.filter((t) => !t.completed).length;
  const completedCount = todos.filter((t) => t.completed).length;

  return {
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
  };
}
