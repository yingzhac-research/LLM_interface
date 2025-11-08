'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Conversation, Message } from '@/types/chat';
import { storage } from '@/lib/storage';

interface ChatContextType {
  conversations: Conversation[];
  currentConversation: Conversation | null;
  isLoading: boolean;
  error: string | null;
  createNewConversation: () => void;
  switchConversation: (conversationId: string) => void;
  deleteConversation: (conversationId: string) => void;
  addMessage: (message: Message) => void;
  updateLastMessage: (content: string) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
}

const ChatContext = createContext<ChatContextType | undefined>(undefined);

export const useChatContext = () => {
  const context = useContext(ChatContext);
  if (!context) {
    throw new Error('useChatContext must be used within ChatProvider');
  }
  return context;
};

export const ChatProvider = ({ children }: { children: ReactNode }) => {
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [currentConversationId, setCurrentConversationId] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Load conversations from localStorage on mount
  useEffect(() => {
    const savedConversations = storage.getConversations();
    if (savedConversations.length > 0) {
      setConversations(savedConversations);
      setCurrentConversationId(savedConversations[0].id);
    } else {
      // Create initial conversation
      const initialConversation = createConversation();
      setConversations([initialConversation]);
      setCurrentConversationId(initialConversation.id);
    }
  }, []);

  // Save conversations to localStorage whenever they change
  useEffect(() => {
    if (conversations.length > 0) {
      storage.saveConversations(conversations);
    }
  }, [conversations]);

  const createConversation = (): Conversation => {
    const now = Date.now();
    return {
      id: `conv-${now}`,
      title: 'New Chat',
      messages: [],
      createdAt: now,
      updatedAt: now,
    };
  };

  const createNewConversation = () => {
    const newConversation = createConversation();
    setConversations((prev) => [newConversation, ...prev]);
    setCurrentConversationId(newConversation.id);
  };

  const switchConversation = (conversationId: string) => {
    setCurrentConversationId(conversationId);
    setError(null);
  };

  const deleteConversation = (conversationId: string) => {
    setConversations((prev) => {
      const filtered = prev.filter((c) => c.id !== conversationId);

      // If deleting current conversation, switch to another one
      if (conversationId === currentConversationId) {
        if (filtered.length > 0) {
          setCurrentConversationId(filtered[0].id);
        } else {
          // Create a new conversation if none left
          const newConversation = createConversation();
          setCurrentConversationId(newConversation.id);
          return [newConversation];
        }
      }

      return filtered;
    });
  };

  const addMessage = (message: Message) => {
    setConversations((prev) =>
      prev.map((conv) => {
        if (conv.id === currentConversationId) {
          const updatedMessages = [...conv.messages, message];

          // Update title based on first user message
          let title = conv.title;
          if (title === 'New Chat' && message.role === 'user') {
            title = message.content.slice(0, 30) + (message.content.length > 30 ? '...' : '');
          }

          return {
            ...conv,
            messages: updatedMessages,
            title,
            updatedAt: Date.now(),
          };
        }
        return conv;
      })
    );
  };

  const updateLastMessage = (content: string) => {
    setConversations((prev) =>
      prev.map((conv) => {
        if (conv.id === currentConversationId) {
          const messages = [...conv.messages];
          if (messages.length > 0) {
            messages[messages.length - 1] = {
              ...messages[messages.length - 1],
              content,
            };
          }
          return {
            ...conv,
            messages,
            updatedAt: Date.now(),
          };
        }
        return conv;
      })
    );
  };

  const setLoading = (loading: boolean) => {
    setIsLoading(loading);
  };

  const currentConversation = conversations.find((c) => c.id === currentConversationId) || null;

  const value: ChatContextType = {
    conversations,
    currentConversation,
    isLoading,
    error,
    createNewConversation,
    switchConversation,
    deleteConversation,
    addMessage,
    updateLastMessage,
    setLoading,
    setError,
  };

  return <ChatContext.Provider value={value}>{children}</ChatContext.Provider>;
};
