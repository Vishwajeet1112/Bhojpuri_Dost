
import React, { useState } from 'react';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  userName: string;
  setUserName: (name: string) => void;
}

const SettingsModal = ({ isOpen, onClose, userName, setUserName }: SettingsModalProps): React.ReactNode => {
  const [tempName, setTempName] = useState(userName);

  if (!isOpen) return null;

  const handleSave = () => {
    setUserName(tempName);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white dark:bg-slate-800 rounded-3xl w-full max-w-sm p-6 shadow-2xl scale-in-center transition-transform border border-rose-100 dark:border-slate-700">
        <h2 className="text-2xl font-bold text-rose-600 dark:text-rose-400 mb-4 flex items-center gap-2">
          अपन परिचय दीं
        </h2>
        
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-500 dark:text-gray-400 mb-1 ml-1">
              रउआ नाम का बा? (आपका नाम क्या है?)
            </label>
            <input
              type="text"
              value={tempName}
              onChange={(e) => setTempName(e.target.value)}
              placeholder="अपन नाम लिखीं..."
              className="w-full bg-rose-50 dark:bg-slate-700 border border-rose-200 dark:border-slate-600 rounded-2xl p-4 text-gray-800 dark:text-white focus:ring-2 focus:ring-rose-500 outline-none transition"
              autoFocus
            />
          </div>
          
          <div className="flex gap-3 pt-2">
            <button
              onClick={onClose}
              className="flex-1 px-4 py-3 rounded-2xl text-gray-500 hover:bg-gray-100 dark:hover:bg-slate-700 transition font-medium"
            >
              छोड़ीं
            </button>
            <button
              onClick={handleSave}
              className="flex-1 px-4 py-3 bg-rose-500 hover:bg-rose-600 text-white rounded-2xl shadow-lg shadow-rose-500/20 transition font-bold"
            >
              बचाईं (Save)
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SettingsModal;
