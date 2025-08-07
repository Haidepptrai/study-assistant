import { useState } from "react";
import { motion } from "framer-motion";
import { Send } from "lucide-react";

interface UserPromptInputProps {
  onSubmit: (input: string) => void;
  disabled: boolean;
}

const UserPromptInput = ({ onSubmit, disabled }: UserPromptInputProps) => {
  const [input, setInput] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    onSubmit(input.trim());
  };

  return (
    <motion.form
      onSubmit={handleSubmit}
      className="relative w-full max-w-2xl mx-auto mt-12 px-4"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
    >
      <div className="relative flex items-center">
        <input
          type="text"
          className="w-full py-4 px-5 pr-12 rounded-2xl border border-white/20 bg-white/5 backdrop-blur-md text-white placeholder-white/50 shadow-[0_0_40px_0_rgba(99,102,241,0.35)] focus:shadow-[0_0_60px_0_rgba(99,102,241,0.5)] focus:outline-none transition-all duration-300"
          placeholder="Ask me anything..."
          value={input}
          disabled={disabled}
          onChange={(e) => setInput(e.target.value)}
        />
        <button
          type="submit"
          disabled={disabled}
          className="absolute right-3 top-1/2 -translate-y-1/2 p-2 text-indigo-300 hover:text-indigo-500 transition-colors"
        >
          <Send size={20} className="cursor-pointer" />
        </button>
      </div>
    </motion.form>
  );
};

export default UserPromptInput;
