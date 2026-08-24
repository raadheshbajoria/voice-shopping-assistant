import React, { useState } from 'react';
import { Send } from 'lucide-react';

interface CommandInputProps {
  onSubmit: (command: string) => void;
  placeholder?: string;
  disabled?: boolean;
}

export const CommandInput: React.FC<CommandInputProps> = ({ 
  onSubmit, 
  placeholder = 'Type a command... (e.g., "Add milk")',
  disabled = false
}) => {
  const [value, setValue] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (value.trim()) {
      onSubmit(value.trim());
      setValue('');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-row w-full shadow-sm rounded-lg border border-gray-300 dark:border-gray-700 overflow-hidden">
      <input
        type="text"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder={placeholder}
        disabled={disabled}
        className="flex-1 px-4 py-3 outline-none bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 disabled:opacity-50"
      />
      <button
        type="submit"
        disabled={disabled || !value.trim()}
        className="bg-blue-500 hover:bg-blue-600 disabled:bg-blue-300 text-white px-4 flex items-center justify-center transition-colors"
        aria-label="Send command"
      >
        <Send size={20} />
      </button>
    </form>
  );
};
