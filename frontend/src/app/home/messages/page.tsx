'use client'
import React, { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { useAuth } from '../../../hooks/useAuth';
import { Conversation, Message } from '../../../types/message';
import { messageService } from '../../../services/messageService';
import useSocket from '@/hooks/use-socket';
import { useSocketContext } from '@/contexts/SocketContext';

export default function MessagesPage() {
  const router = useRouter();
  const { user } = useAuth();
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [selectedConversation, setSelectedConversation] = useState<Conversation | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [newMessage, setNewMessage] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const { socket } = useSocketContext()

  useEffect(() => {
    if (!user) {
      router.push('/login');
      return;
    }

    const fetchConversations = async () => {
      try {
        setLoading(true);
        const data = await messageService.getConversations();
        setConversations(data);
        setError(null);
      } catch (err) {
        setError('Failed to load conversations');
      } finally {
        setLoading(false);
      }
    };

    fetchConversations();
  }, [user, router]);

  useEffect(() => {
    if (selectedConversation) {
      const fetchMessages = async () => {
        try {
          const data = await messageService.getMessages(selectedConversation.id);
          setMessages(data);
        } catch (err) {
          setError('Failed to load messages');
        }
      };

      fetchMessages();
    }
  }, [selectedConversation, user]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  useEffect(() => {
    socket?.on("message", ({ message }) => {
      if (selectedConversation?.id !== message?.conversationId) return;
      const is = messages.map((a) => a.conversationId).includes(message.conversationId)
      if (is) return
      setMessages(prev => [
        ...prev,
        message
      ]);
    })

    return () => {

    }
  }, [socket, user?.id])

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedConversation.id || !newMessage.trim()) return;
    setError(null);
    try {
      setMessages(prev => [
        ...prev,
        {
          sender_id: user.id,
          content: "Sending",
          created_at: new Date().toISOString(),
          id: "random-id",
          agent_id: undefined,
          property: null,
          read: false,
        } as Message
      ]);
      const a = getOtherParticipant(selectedConversation)
      const message = await messageService.sendMessage({
        sender_id: user.id,
        recipient_id: a.id,
        content: newMessage.trim(),
      });
      const oldState = messages.filter(d => d.id == "random-id")
      setMessages(prev => [...oldState, message])
      setMessages([...messages, message]);
      setNewMessage('');
    } catch (err) {
      setError('Failed to send message');
    }
  };

  const getOtherParticipant = (conversation: any) => {
    return ([conversation.agent, conversation.user].filter((a) => a.id !== user.id))[0]

  };

  if (!user) return null;

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Messages</h1>
          <p className="mt-2 text-gray-600">
            Communicate with hosts and guests
          </p>
        </div>

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-md mb-6">
            {error}
          </div>
        )}

        <div className="bg-white shadow rounded-lg overflow-hidden">
          <div className="flex h-[600px]">
            {/* Conversations List */}
            <div className="flex-[2] border-r border-gray-200 overflow-y-auto">
              {loading ? (
                <div className="flex justify-center items-center h-full">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600"></div>
                </div>
              ) : conversations.length === 0 ? (
                <div className="text-center py-12">
                  <p className="text-gray-500">No conversations yet</p>
                </div>
              ) : (
                <div className="divide-y divide-gray-200">
                  {conversations.map(conversation => {
                    const otherParticipant = getOtherParticipant(conversation);

                    return (
                      <button
                        key={conversation.id}
                        onClick={() => setSelectedConversation(conversation)}
                        className={`w-full p-4 hover:bg-gray-50 focus:outline-none ${selectedConversation?.id === conversation.id
                          ? 'bg-gray-50'
                          : ''
                          }`}
                      >
                        <div className="flex items-center space-x-3">
                          <div className="relative border h-12 w-12 rounded-full overflow-hidden flex-shrink-0">
                            {
                              otherParticipant?.avatar ?
                                <Image
                                  src={otherParticipant?.avatar || '/placeholder-avatar.jpg'}
                                  alt={otherParticipant?.full_name || ''}
                                  fill
                                  className="object-cover"
                                /> :
                                <div className="w-full t h-full flex items-center justify-center text-white bg-gray-900">
                                  <p className="text-lg">
                                    {otherParticipant.full_name.substring(0, 1)}
                                  </p>
                                </div>
                            }
                          </div>
                          <div className="flex-1 mn-w-0">
                            <div className="flex items-center justify-between">
                              <p className="text-sm font-medium text-gray-900 truncate">
                                {otherParticipant?.full_name}
                              </p>
                              {conversation.count > 0 && (
                                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-indigo-100 text-indigo-800">
                                  {conversation.count}
                                </span>
                              )}
                            </div>
                            <p className="text-xs text-left text-gray-500 truncate">
                              {conversation.messages?.[0]?.content ||
                                ''}
                            </p>
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Messages */}
            <div className="flex-[4] h-full  flex flex-col">
              {selectedConversation ? (
                <>
                  <div className="p-4 border-b border-gray-200">
                    <div className="flex items-center space-x-3">
                      <div className="relative h-10 w-10 rounded-full overflow-hidden">
                        {
                          getOtherParticipant(selectedConversation)?.avatar ?
                            <Image
                              src={getOtherParticipant(selectedConversation)?.avatar || '/placeholder-avatar.jpg'}
                              alt={getOtherParticipant(selectedConversation)?.full_name || ''}
                              fill
                              className="object-cover"
                            /> :
                            <div className="w-full t h-full flex items-center justify-center text-white bg-gray-900">
                              <p className="text-lg">
                                {getOtherParticipant(selectedConversation)?.full_name.substring(0, 1)}
                              </p>
                            </div>
                        }
                      </div>
                      <div>
                        <h3 className="text-sm font-medium text-gray-900">
                          {getOtherParticipant(selectedConversation)?.full_name}
                        </h3>
                      </div>
                    </div>
                  </div>

                  <div className="h-full overflow-y-auto p-4 space-y-4">
                    {messages.map(message => (
                      <div
                        key={message.id}
                        className={`flex  w-full ${message.sender_id === user.id && 'justify-end'}`}
                      >
                        <div
                          className={`max-w-xs px-4 py-2 rounded-lg ${message.sender_id === user.id
                            ? 'bg-indigo-600 text-white'
                            : 'bg-gray-100 text-gray-900'
                            }`}
                        >
                          <p className="text-sm">{message.content}</p>
                          <p
                            className={`text-xs mt-1 ${message.sender_id === user.id
                              ? 'text-indigo-200'
                              : 'text-gray-500'
                              }`}
                          >
                            {new Date(message.created_at).toLocaleTimeString()}
                          </p>
                        </div>
                      </div>
                    ))}
                    <div ref={messagesEndRef} />
                  </div>

                  <form
                    onSubmit={handleSendMessage}
                    className="p-4 border-t border-gray-200"
                  >
                    <div className="flex space-x-4">
                      <input
                        type="text"
                        value={newMessage}
                        onChange={e => setNewMessage(e.target.value)}
                        placeholder="Type a message..."
                        className="flex-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                      />
                      <button
                        disabled={!newMessage.trim()}
                        className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50"
                      >
                        Send
                      </button>
                    </div>
                  </form>
                </>
              ) : (
                <div className="flex-1 flex items-center justify-center">
                  <p className="text-gray-500">
                    Select a conversation to start messaging
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
} 