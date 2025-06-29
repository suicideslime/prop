import { useEffect, useState, useRef } from "react";
import { Conversation, getMessages, Message, markMessagesAsRead, getParticipantProfile } from "@/utils/messageUtils";
import MessagesList from "./MessagesList";
import MessageInput from "./MessageInput";
import { Button } from "@/components/ui/button";
import { ArrowLeft, MoreVertical, PhoneCall, Archive } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { useAuth } from "@/contexts/AuthContext";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useToast } from "@/hooks/use-toast";

interface ConversationViewProps {
  conversation: Conversation;
  onBack?: () => void;
  isMobileView?: boolean;
  onArchive?: (conversationId: string) => void;
}

const ConversationView = ({ 
  conversation, 
  onBack,
  isMobileView = false,
  onArchive
}: ConversationViewProps) => {
  const { user } = useAuth();
  const [loading, setLoading] = useState(true);
  const [propertyDetails, setPropertyDetails] = useState<any>(null);
  const [recipientId, setRecipientId] = useState<string>("");
  const [recipientProfile, setRecipientProfile] = useState<any>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const { toast } = useToast();
  const [isTyping, setIsTyping] = useState(false);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    const fetchDetails = async () => {
      try {
        setLoading(true);
        
        // Find the other participant (not the current user)
        if (conversation.participants && user) {
          const otherParticipant = conversation.participants.find(id => id !== user.id);
          if (otherParticipant) {
            setRecipientId(otherParticipant);
            
            // Fetch recipient profile details
            const profile = await getParticipantProfile(otherParticipant);
            if (profile) {
              setRecipientProfile(profile);
            }
          }
        }
        
        // Fetch property details if this conversation is about a property
        if (conversation.property_id) {
          // TODO: Implement property details fetching logic
        }
      } catch (error) {
        console.error("Error fetching details:", error);
      } finally {
        setLoading(false);
      }
    };
    
    fetchDetails();
    
    // Set up realtime subscription for typing indicator (simplified)
    // TODO: Add real-time typing indicator integration with backend (e.g., WebSocket)
    // Supabase real-time code removed
    // ...
    // return () => { /* cleanup */ };
  }, [conversation, user]);
  
  const handleArchive = async () => {
    if (!onArchive) return;
    
    try {
      await onArchive(conversation.id);
      toast({
        title: "Conversation archived",
        description: "This conversation has been moved to archives.",
      });
    } catch (error: any) {
      toast({
        title: "Error archiving conversation",
        description: error.message,
        variant: "destructive",
      });
    }
  };
  
  const handleMessageSent = () => {
    setTimeout(scrollToBottom, 100);
  };

  useEffect(() => {
    scrollToBottom();
  }, []);
  
  return (
    <div className="flex flex-col h-full">
      <div className="border-b p-3 flex items-center">
        {isMobileView && onBack && (
          <Button 
            variant="ghost" 
            size="icon" 
            onClick={onBack}
            className="mr-2"
          >
            <ArrowLeft className="h-5 w-5" />
          </Button>
        )}
        
        <div className="flex-1">
          {loading ? (
            <Skeleton className="h-6 w-24" />
          ) : (
            <div className="flex items-center">
              <div>
                <h3 className="font-medium">
                  {recipientProfile?.full_name || "Conversation"}
                </h3>
                {propertyDetails && (
                  <p className="text-xs text-gray-500">
                    {propertyDetails.title} | {propertyDetails.location}
                  </p>
                )}
              </div>
              
              {isTyping && (
                <div className="text-xs text-gray-500 ml-2 bg-gray-100 px-2 py-1 rounded-full animate-pulse">
                  typing...
                </div>
              )}
            </div>
          )}
        </div>
        
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon">
              <MoreVertical className="h-5 w-5" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuLabel>Conversation Options</DropdownMenuLabel>
            <DropdownMenuSeparator />
            {recipientProfile?.phone_number && (
              <DropdownMenuItem className="flex items-center cursor-pointer">
                <PhoneCall className="h-4 w-4 mr-2" />
                <span>Call {recipientProfile.full_name}</span>
              </DropdownMenuItem>
            )}
            <DropdownMenuItem className="flex items-center cursor-pointer" onClick={handleArchive}>
              <Archive className="h-4 w-4 mr-2" />
              <span>Archive Conversation</span>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
      
      <div className="flex-1 overflow-y-auto">
        <MessagesList conversationId={conversation.id} />
        <div ref={messagesEndRef} />
      </div>
      
      {recipientId && (
        <MessageInput 
          conversationId={conversation.id} 
          recipientId={recipientId}
          propertyId={conversation.property_id}
          onSend={handleMessageSent}
        />
      )}
    </div>
  );
};

export default ConversationView;
