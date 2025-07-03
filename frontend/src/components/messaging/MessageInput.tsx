
import { useState } from "react";
import { SendHorizontal, Paperclip, Smile } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { sendMessage } from "@/utils/messageUtils";
import { useToast } from "@/hooks/use-toast";
import { 
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

interface MessageInputProps {
  conversationId: string;
  recipientId: string;
  propertyId?: string;
  onSend?: () => void;
}

// Quick replies for business messaging
const QUICK_REPLIES = [
  "Thank you for your interest. When would you like to schedule a viewing?",
  "Thank you for your message. I'll check and get back to you shortly.",
  "Yes, that property is still available.",
  "Could you please provide more details?",
  "I'm available to answer any questions you might have."
];

const MessageInput = ({ 
  conversationId, 
  recipientId, 
  propertyId,
  onSend 
}: MessageInputProps) => {
  const [message, setMessage] = useState("");
  const [sending, setSending] = useState(false);
  const [showQuickReplies, setShowQuickReplies] = useState(false);
  const { toast } = useToast();

  const handleSendMessage = async () => {
    if (!message.trim()) return;
    
    try {
      setSending(true);
      await sendMessage(conversationId, message, recipientId, propertyId);
      setMessage("");
      if (onSend) onSend();
      
      // Show user feedback
      toast({
        title: "Message sent",
        description: "Your message has been sent successfully.",
      });
    } catch (error: any) {
      console.error("Error sending message:", error);
      toast({
        title: "Error sending message",
        description: error.message,
        variant: "destructive",
      });
    } finally {
      setSending(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const selectQuickReply = (reply: string) => {
    setMessage(reply);
    setShowQuickReplies(false);
  };
  
  return (
    <div className="flex flex-col gap-2 p-2 border-t">
      {/* Quick reply buttons */}
      <div className="flex flex-wrap gap-1">
        <Button 
          variant="outline" 
          size="sm" 
          className="text-xs"
          onClick={() => setMessage("Thank you for your interest!")}
        >
          Thanks
        </Button>
        <Button 
          variant="outline" 
          size="sm" 
          className="text-xs"
          onClick={() => setMessage("Yes, it's available.")}
        >
          Available
        </Button>
        <Popover open={showQuickReplies} onOpenChange={setShowQuickReplies}>
          <PopoverTrigger asChild>
            <Button 
              variant="outline" 
              size="sm" 
              className="text-xs"
            >
              More replies...
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-80 p-0">
            <div className="p-1">
              {QUICK_REPLIES.map((reply, index) => (
                <div 
                  key={index}
                  className="px-3 py-2 text-sm hover:bg-gray-100 cursor-pointer rounded-sm"
                  onClick={() => selectQuickReply(reply)}
                >
                  {reply}
                </div>
              ))}
            </div>
          </PopoverContent>
        </Popover>
      </div>

      {/* Message input area */}
      <div className="flex items-end gap-2">
        <Textarea 
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Type a message..."
          className="flex-1 min-h-[80px] resize-none"
          disabled={sending}
        />
        <div className="flex flex-col gap-2">
          <Button 
            variant="outline"
            size="icon"
            className="rounded-full"
            type="button"
            title="Add attachment"
            disabled={sending}
          >
            <Paperclip className="h-4 w-4" />
          </Button>
          <Button 
            onClick={handleSendMessage}
            disabled={!message.trim() || sending}
            size="icon"
            className="rounded-full bg-propitious-primary hover:bg-propitious-primary/90"
          >
            <SendHorizontal className="h-5 w-5" />
          </Button>
        </div>
      </div>
    </div>
  );
};

export default MessageInput;
