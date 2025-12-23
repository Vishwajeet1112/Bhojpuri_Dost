
import React, { useState } from 'react';

interface TextInputProps {
  onSendMessage: (text: string) => void;
  onPreviewSpeak: (text: string) => void;
  disabled: boolean;
}

const SendIcon = (): React.ReactNode => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="currentColor" viewBox="0 0 16 16">
        <path d="M15.854.146a.5.5 0 0 1 .11.54l-5.819 14.547a.75.75 0 0 1-1.329.124l-3.178-4.995L.643 7.184a.75.75 0 0 1 .124-1.33L15.314.037a.5.5 0 0 1 .54.11ZM6.636 10.07l2.761 4.338L14.13 2.576 6.636 10.07Z"/>
    </svg>
);

const SpeakPreviewIcon = (): React.ReactNode => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M19.114 5.636a9 9 0 0 1 0 12.728M16.463 8.288a5.25 5.25 0 0 1 0 7.424M6.75 8.25l4.72-4.72a.75.75 0 0 1 1.28.53v15.88a.75.75 0 0 1-1.28.53l-4.72-4.72H4.51c-.88 0-1.704-.507-1.938-1.354A9.01 9.01 0 0 1 2.25 12c0-.83.112-1.633.322-2.396C2.806 8.756 3.63 8.25 4.51 8.25H6.75Z" />
  </svg>
);


const TextInput = ({ onSendMessage, onPreviewSpeak, disabled }: TextInputProps): React.ReactNode => {
  const [text, setText] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (text.trim()) {
      onSendMessage(text.trim());
      setText('');
    }
  };

  const handlePreview = (e: React.MouseEvent) => {
    e.preventDefault();
    if (text.trim()) {
      onPreviewSpeak(text.trim());
    }
  };

  return (
    <form onSubmit={handleSubmit} className="w-full flex items-center gap-2">
      <div className="relative flex-grow">
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="अपना संदेश लिखें..."
          disabled={disabled}
          className="w-full bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 text-gray-800 dark:text-gray-100 placeholder:text-gray-400 dark:placeholder:text-gray-500 rounded-full p-3 px-5 pr-12 focus:ring-2 focus:ring-rose-500 dark:focus:ring-rose-400 focus:outline-none transition duration-200 disabled:opacity-50"
          aria-label="आपका संदेश"
        />
        {text.trim() && (
          <button
            type="button"
            onClick={handlePreview}
            disabled={disabled}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-rose-400 hover:text-rose-600 transition p-1"
            title="बोल के सुनिए"
          >
            <SpeakPreviewIcon />
          </button>
        )}
      </div>
      <button
        type="submit"
        disabled={disabled || !text.trim()}
        className="bg-rose-500 dark:bg-rose-600 text-white rounded-full w-12 h-12 flex-shrink-0 flex items-center justify-center hover:bg-rose-600 dark:hover:bg-rose-500 transition duration-200 disabled:bg-rose-300 dark:disabled:bg-rose-800 dark:disabled:opacity-70 disabled:cursor-not-allowed shadow-md"
        aria-label="संदेश भेजें"
      >
        <SendIcon />
      </button>
    </form>
  );
};

export default TextInput;
