import { useState, useEffect, useRef } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { getMessages, markMessagesAsRead, Message } from "@/utils/messageUtils";
import { format } from "date-fns";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";

interface MessagesListProps {
  conversationId: string;
}

// Helper to parse URLs in messages
const formatMessageText = (text: string) => {
  // Simple URL detection
  const urlRegex = /(https?:\/\/[^\s]+)/g;
  return text.replace(urlRegex, url => `<a href="${url}" target="_blank" class="text-blue-500 underline">${url}</a>`);
};

const MessagesList = ({ conversationId }: MessagesListProps) => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const messagesPerPage = 20;
  const { user } = useAuth();
  const messagesContainerRef = useRef<HTMLDivElement>(null);
  
  const loadMessages = async (pageNum = 1, append = false) => {
    if (!conversationId) return;
    
    try {
      setLoading(true);
      const fetchedMessages = await getMessages(conversationId);
      
      // Simple pagination simulation - in real app, pass the page to the API
      const startIdx = Math.max(0, fetchedMessages.length - (pageNum * messagesPerPage));
      const endIdx = fetchedMessages.length;
      const pagedMessages = fetchedMessages.slice(
        Math.max(0, startIdx), 
        endIdx
      );
      
      setHasMore(startIdx > 0);
      
      if (append) {
        setMessages(prev => [...pagedMessages, ...prev]);
      } else {
        setMessages(pagedMessages);
      }
      
      // Mark messages as read
      await markMessagesAsRead(conversationId);
    } catch (error) {
      console.error("Error fetching messages:", error);
    } finally {
      setLoading(false);
    }
  };
  
  useEffect(() => {
    loadMessages();
    // TODO: Add real-time messaging integration with backend (e.g., WebSocket)
    // Supabase real-time code removed
    // ...
    // return () => { /* cleanup */ };
  }, [conversationId, user?.id]);
  
  const loadMoreMessages = () => {
    setPage(prev => prev + 1);
    loadMessages(page + 1, true);
  };
  
  const renderMessageContent = (message: Message) => {
    return (
      <div dangerouslySetInnerHTML={{ __html: formatMessageText(message.content) }} />
    );
  };
  
  if (loading && messages.length === 0) {
    return (
      <div className="flex flex-col space-y-2 p-4">
        <div className="h-12 bg-gray-200 animate-pulse rounded-md"></div>
        <div className="h-12 bg-gray-200 animate-pulse rounded-md"></div>
        <div className="h-12 bg-gray-200 animate-pulse rounded-md"></div>
      </div>
    );
  }
  
  if (messages.length === 0) {
    return (
      <div className="flex justify-center items-center h-64 text-gray-500">
        <p>No messages yet. Start the conversation!</p>
      </div>
    );
  }
  
  return (
    <div className="flex flex-col space-y-4 p-4" ref={messagesContainerRef}>
      {hasMore && (
        <div className="flex justify-center mb-2">
          <Button variant="outline" size="sm" onClick={loadMoreMessages} disabled={loading}>
            {loading ? "Loading..." : "Load previous messages"}
          </Button>
        </div>
      )}
      
      {messages.map((message) => (
        <div 
          key={message.id}
          className={`flex items-start gap-2 ${
            message.sender_id === user?.id ? 'flex-row-reverse' : ''
          }`}
        >
          <Avatar className="h-8 w-8">
            <AvatarFallback>
              {message.sender_id === user?.id ? 'Me' : 'U'}
            </AvatarFallback>
          </Avatar>
          
          <div className={`flex flex-col max-w-[80%] ${
            message.sender_id === user?.id 
              ? 'items-end' 
              : 'items-start'
          }`}>
            <div className={`rounded-lg py-2 px-3 ${
              message.sender_id === user?.id
                ? 'bg-propitious-primary text-white'
                : 'bg-gray-100'
            }`}>
              {renderMessageContent(message)}
            </div>
            <div className="flex items-center text-xs text-gray-500 mt-1">
              <span>
                {format(new Date(message.created_at), 'MMM d, h:mm a')}
              </span>
              
              {/* Read status indicator for sender's messages */}
              {message.sender_id === user?.id && (
                <span className="ml-1">
                  {message.read ? '• Read' : ''}
                </span>
              )}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default MessagesList;
