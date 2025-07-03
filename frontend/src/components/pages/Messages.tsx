'use client'
import { useState, useEffect } from "react";
import { Conversation, archiveConversation } from "@/utils/messageUtils";
import ConversationList from "@/components/messaging/ConversationList";
import ConversationView from "@/components/messaging/ConversationView";
import { useIsMobile } from "@/hooks/use-mobile";
import AuthGuard from "@/components/auth/AuthGuard";
import { Button } from "@/components/ui/button";
import { MessageSquare, Settings, Bell } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const Messages = () => {
  const [selectedConversation, setSelectedConversation] = useState<Conversation | null>(null);
  const isMobile = useIsMobile();
  const { toast } = useToast();
  
  const handleSelectConversation = (conversation: Conversation) => {
    setSelectedConversation(conversation);
  };
  
  const handleBackToList = () => {
    setSelectedConversation(null);
  };
  
  const handleArchiveConversation = async (conversationId: string) => {
    try {
      await archiveConversation(conversationId);
      toast({
        title: "Conversation archived",
        description: "The conversation has been moved to archives."
      });
      
      if (selectedConversation?.id === conversationId) {
        setSelectedConversation(null);
      }
    } catch (error) {
      console.error("Error archiving conversation:", error);
      toast({
        title: "Error",
        description: "Failed to archive conversation.",
        variant: "destructive"
      });
    }
  };
  
  return (
    <AuthGuard>
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold mb-1">Messages</h1>
            <p className="text-gray-600">Communicate with property owners and tenants</p>
          </div>
          
          <div className="flex gap-2 mt-4 md:mt-0">
            <Button variant="outline" className="flex items-center gap-1">
              <Bell className="h-4 w-4" />
              <span>Notifications</span>
            </Button>
            <Button variant="outline" className="flex items-center gap-1">
              <Settings className="h-4 w-4" />
              <span>Settings</span>
            </Button>
          </div>
        </div>
        
        <div className="bg-white shadow rounded-lg overflow-hidden">
          <div className="flex h-[700px]">
            {/* Mobile view - show either list or conversation */}
            {isMobile && (
              <>
                {!selectedConversation ? (
                  <div className="w-full">
                    <ConversationList 
                      onSelectConversation={handleSelectConversation}
                      selectedConversationId={selectedConversation?.id}
                    />
                  </div>
                ) : (
                  <div className="w-full">
                    <ConversationView 
                      conversation={selectedConversation}
                      onBack={handleBackToList}
                      isMobileView={true}
                      onArchive={handleArchiveConversation}
                    />
                  </div>
                )}
              </>
            )}
            
            {/* Desktop view - show both list and conversation */}
            {!isMobile && (
              <>
                <div className="w-1/3 border-r">
                  <ConversationList 
                    onSelectConversation={handleSelectConversation}
                    selectedConversationId={selectedConversation?.id}
                  />
                </div>
                <div className="w-2/3">
                  {selectedConversation ? (
                    <ConversationView 
                      conversation={selectedConversation}
                      onArchive={handleArchiveConversation}
                    />
                  ) : (
                    <div className="flex flex-col items-center justify-center h-full text-gray-500 p-6">
                      <MessageSquare className="h-16 w-16 mb-4 text-gray-300" />
                      <p className="text-lg font-medium mb-2">Select a conversation to view messages</p>
                      <p className="text-sm text-center text-gray-400 max-w-md">
                        Select a conversation from the list to view and respond to messages. 
                        All your communications with property owners and tenants will appear here.
                      </p>
                    </div>
                  )}
                </div>
              </>
            )}
          </div>
        </div>
        
        {/* Business messaging tips */}
        <div className="mt-6 bg-blue-50 p-4 rounded-lg text-sm">
          <h3 className="font-medium text-blue-700 mb-2">Pro Messaging Tips</h3>
          <ul className="list-disc pl-5 space-y-1 text-blue-800">
            <li>Respond quickly to increase engagement and satisfaction</li>
            <li>Use the quick reply templates to save time</li>
            <li>Archive old conversations to keep your inbox organized</li>
            <li>Monitor your response times in the statistics panel</li>
          </ul>
        </div>
      </div>
    </AuthGuard>
  );
};

export default Messages;
