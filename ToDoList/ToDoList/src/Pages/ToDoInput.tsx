import { useState } from "react";
import { Plus } from "lucide-react";
import { motion } from "framer-motion";

interface TodoInputProps {
  onAdd: (text: string) => Promise<boolean>;
}

const TodoInput = ({ onAdd }: TodoInputProps) => {
  const [value, setValue] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!value.trim()) {
      alert("Please enter a task before adding.");
      return;
    }

    if (await onAdd(value.trim())) {
      setValue("");
    }
  };


  return (
    <form onSubmit={handleSubmit} className="relative">
      <input
        type="text"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder="Add a new task..."
        className="w-full rounded-xl border border-border bg-card px-5 py-4 pr-14 text-foreground placeholder:text-muted-foreground shadow-sm outline-none transition-shadow focus:ring-2 focus:ring-primary/30 focus:border-primary font-sans text-base"
      />
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        type="submit"
        className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg bg-primary p-2 text-primary-foreground shadow-md transition-colors hover:opacity-90"
      >
        <Plus className="h-5 w-5" />
      </motion.button>
    </form>
  );
};

export default TodoInput;
