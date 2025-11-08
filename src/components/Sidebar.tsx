'use client';

import { useChatContext } from '@/contexts/ChatContext';
import ChatHistory from './ChatHistory';

export default function Sidebar() {
  const { createNewConversation } = useChatContext();

  return (
    <div className="w-64 bg-gray-50 dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 flex flex-col">
      {/* Header with New Chat button */}
      <div className="p-4 border-b border-gray-200 dark:border-gray-700">
        <button
          onClick={createNewConversation}
          className="w-full py-2 px-4 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors duration-200 font-medium text-sm flex items-center justify-center gap-2"
        >
          <svg
            className="w-4 h-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 4v16m8-8H4"
            />
          </svg>
          New Chat
        </button>
      </div>

      {/* Chat History */}
      <ChatHistory />
    </div>
  );
}
