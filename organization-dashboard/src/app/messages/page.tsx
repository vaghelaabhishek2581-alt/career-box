/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import React, { useState } from "react";
import {
  ChatBubbleLeftIcon,
  PaperAirplaneIcon,
  MagnifyingGlassIcon,
  EllipsisVerticalIcon,
  PaperClipIcon,
  FaceSmileIcon,
  PhotoIcon,
  DocumentIcon,
  XMarkIcon,
} from "@heroicons/react/24/outline";

// Define types for our data structures
type Message = {
  id: number;
  sender: "user" | "other";
  content: string;
  timestamp: string;
  attachments: any[];
};

type Conversation = {
  id: number;
  name: string;
  role: string;
  avatar: string;
  lastMessage: string;
  timestamp: string;
  unread: boolean;
  online: boolean;
  messages: Message[];
};

// Sample messages data - In real app, this would come from an API
const messagesData: {
  conversations: Conversation[];
  currentConversation: Conversation;
} = {
  conversations: [
    {
      id: 1,
      name: "Sarah Johnson",
      role: "Instructor",
      avatar: "/images/avatar1.jpg",
      lastMessage: "Great work on the last assignment!",
      timestamp: "2024-03-15T10:30:00",
      unread: true,
      online: true,
      messages: [
        {
          id: 1,
          sender: "user",
          content: "Hi Sarah, I have a question about the assignment.",
          timestamp: "2024-03-15T10:00:00",
          attachments: [],
        },
        {
          id: 2,
          sender: "other",
          content: "Sure, what would you like to know?",
          timestamp: "2024-03-15T10:05:00",
          attachments: [],
        },
        {
          id: 3,
          sender: "user",
          content: "I need help with the React components.",
          timestamp: "2024-03-15T10:10:00",
          attachments: [],
        },
        {
          id: 4,
          sender: "other",
          content: "Great work on the last assignment!",
          timestamp: "2024-03-15T10:30:00",
          attachments: [],
        },
      ],
    },
    {
      id: 2,
      name: "Support Team",
      role: "System",
      avatar: "/images/avatar2.jpg",
      lastMessage: "Your ticket has been resolved.",
      timestamp: "2024-03-14T15:45:00",
      unread: false,
      online: false,
      messages: [],
    },
    {
      id: 3,
      name: "Mike Wilson",
      role: "Student",
      avatar: "/images/avatar3.jpg",
      lastMessage: "Can you help me with the project?",
      timestamp: "2024-03-14T09:15:00",
      unread: true,
      online: true,
      messages: [],
    },
  ],
  currentConversation: {
    id: 1,
    name: "Sarah Johnson",
    role: "Instructor",
    avatar: "/images/avatar1.jpg",
    lastMessage: "Great work on the last assignment!",
    timestamp: "2024-03-15T10:30:00",
    unread: true,
    online: true,
    messages: [
      {
        id: 1,
        sender: "user",
        content: "Hi Sarah, I have a question about the assignment.",
        timestamp: "2024-03-15T10:00:00",
        attachments: [],
      },
      {
        id: 2,
        sender: "other",
        content: "Sure, what would you like to know?",
        timestamp: "2024-03-15T10:05:00",
        attachments: [],
      },
      {
        id: 3,
        sender: "user",
        content: "I need help with the React components.",
        timestamp: "2024-03-15T10:10:00",
        attachments: [],
      },
      {
        id: 4,
        sender: "other",
        content: "Great work on the last assignment!",
        timestamp: "2024-03-15T10:30:00",
        attachments: [],
      },
    ],
  },
};

export default function MessagesPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedConversation, setSelectedConversation] =
    useState<Conversation>(messagesData.currentConversation);
  const [newMessage, setNewMessage] = useState("");
  const [showAttachments, setShowAttachments] = useState(false);

  const filteredConversations = messagesData.conversations.filter(
    (conv) =>
      conv.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      conv.lastMessage.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleSendMessage = () => {
    if (!newMessage.trim()) return;

    // In a real app, this would send the message to the server
    console.log("Sending message:", newMessage);
    setNewMessage("");
  };

  return (
    <div className="page-container pt-16">
      <div className="flex h-[calc(100vh-4rem)]">
        {/* Conversations List */}
        <div className="w-80 bg-white border-r border-gray-200 flex flex-col">
          {/* Search */}
          <div className="p-4 border-b border-gray-200">
            <div className="relative">
              <input
                type="text"
                placeholder="Search conversations..."
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              <MagnifyingGlassIcon className="w-5 h-5 text-gray-400 absolute left-3 top-2.5" />
            </div>
          </div>

          {/* Conversations */}
          <div className="flex-1 overflow-y-auto">
            {filteredConversations.map((conversation) => (
              <button
                key={conversation.id}
                className={`w-full p-4 flex items-center space-x-3 hover:bg-gray-50 ${
                  selectedConversation.id === conversation.id
                    ? "bg-blue-50"
                    : ""
                }`}
                onClick={() => setSelectedConversation(conversation)}
              >
                <div className="relative">
                  <div className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center">
                    <ChatBubbleLeftIcon className="w-6 h-6 text-gray-400" />
                  </div>
                  {conversation.online && (
                    <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-white" />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-baseline">
                    <p className="text-sm font-medium text-gray-900 truncate">
                      {conversation.name}
                    </p>
                    <p className="text-xs text-gray-500">
                      {new Date(conversation.timestamp).toLocaleTimeString([], {
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </p>
                  </div>
                  <p className="text-sm text-gray-500 truncate">
                    {conversation.lastMessage}
                  </p>
                  {conversation.unread && (
                    <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                      New
                    </span>
                  )}
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Chat Area */}
        <div className="flex-1 flex flex-col">
          {/* Chat Header */}
          <div className="bg-white border-b border-gray-200 p-4 flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center">
                <ChatBubbleLeftIcon className="w-6 h-6 text-gray-400" />
              </div>
              <div>
                <h2 className="text-lg font-medium text-gray-900">
                  {selectedConversation.name}
                </h2>
                <p className="text-sm text-gray-500">
                  {selectedConversation.role}
                </p>
              </div>
            </div>
            <button className="p-2 hover:bg-gray-100 rounded-full">
              <EllipsisVerticalIcon className="w-5 h-5 text-gray-500" />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {selectedConversation.messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${
                  message.sender === "user" ? "justify-end" : "justify-start"
                }`}
              >
                <div
                  className={`max-w-[70%] rounded-lg p-3 ${
                    message.sender === "user"
                      ? "bg-blue-600 text-white"
                      : "bg-white text-gray-900 border border-gray-200"
                  }`}
                >
                  <p className="text-sm">{message.content}</p>
                  <p className="text-xs mt-1 opacity-70">
                    {new Date(message.timestamp).toLocaleTimeString([], {
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Message Input */}
          <div className="bg-white border-t border-gray-200 p-4">
            {showAttachments && (
              <div className="mb-4 flex items-center space-x-2">
                <button className="p-2 hover:bg-gray-100 rounded-full">
                  <PhotoIcon className="w-5 h-5 text-gray-500" />
                </button>
                <button className="p-2 hover:bg-gray-100 rounded-full">
                  <DocumentIcon className="w-5 h-5 text-gray-500" />
                </button>
                <button
                  className="p-2 hover:bg-gray-100 rounded-full"
                  onClick={() => setShowAttachments(false)}
                >
                  <XMarkIcon className="w-5 h-5 text-gray-500" />
                </button>
              </div>
            )}
            <div className="flex items-center space-x-2">
              <button
                className="p-2 hover:bg-gray-100 rounded-full"
                onClick={() => setShowAttachments(!showAttachments)}
              >
                <PaperClipIcon className="w-5 h-5 text-gray-500" />
              </button>
              <input
                type="text"
                placeholder="Type a message..."
                className="flex-1 border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
                onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
              />
              <button className="p-2 hover:bg-gray-100 rounded-full">
                <FaceSmileIcon className="w-5 h-5 text-gray-500" />
              </button>
              <button
                className="p-2 bg-blue-600 text-white rounded-full hover:bg-blue-700"
                onClick={handleSendMessage}
              >
                <PaperAirplaneIcon className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
