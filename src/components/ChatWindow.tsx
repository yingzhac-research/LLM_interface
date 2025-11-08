'use client';

import MessageList from './MessageList';
import MessageInput from './MessageInput';

export default function ChatWindow() {
  return (
    <div className="flex-1 flex flex-col overflow-hidden">
      {/* Messages */}
      <MessageList />

      {/* Input */}
      <MessageInput />
    </div>
  );
}
