import { useState, useEffect } from "react";
import { getConversations, Conversation, archiveConversation, searchConversations, getMessageStatistics } from "@/utils/messageUtils";
import { format } from "date-fns";
import { useAuth } from "@/contexts/AuthContext";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { MessageSquare, Search, Bell, Filter, X } from "lucide-react";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import {
  Tabs, 
  TabsContent, 
  TabsList, 
  TabsTrigger
} from "@/components/ui/tabs";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface ConversationListProps {
  onSelectConversation: (conversation: Conversation) => void;
  selectedConversationId?: string;
}

const ConversationList = ({ 
  onSelectConversation,
  selectedConversationId
}: ConversationListProps) => {
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [archivedConversations, setArchivedConversations] = useState<Conversation[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [activeTab, setActiveTab] = useState("active");
  const [sortOrder, setSortOrder] = useState<string>("recent");
  const [stats, setStats] = useState({
    totalMessages: 0,
    responseTime: 0,
    unreadMessages: 0
  });
  const { user } = useAuth();
  const { toast } = useToast();

  useEffect(() => {
    const fetchConversations = async () => {
      try {
        setLoading(true);
        const data = await getConversations();
        // In a real implementation, we would fetch archived conversations separately
        setConversations(data);
        
        // Fetch message statistics
        const messageStats = await getMessageStatistics();
        setStats(messageStats);
      } catch (error) {
        console.error("Error fetching conversations:", error);
      } finally {
        setLoading(false);
      }
    };

    if (user) {
      fetchConversations();
    }

    // Set up real-time subscription for conversations updates
    // TODO: Implement real-time subscription

    return () => {
      // TODO: Remove real-time subscription
    };
  }, [user]);

  const handleSearch = async () => {
    if (!searchTerm.trim()) {
      // Reset to full conversation list
      const data = await getConversations();
      setConversations(data);
      return;
    }
    
    try {
      const results = await searchConversations(searchTerm);
      setConversations(results);
    } catch (error) {
      console.error("Error searching conversations:", error);
    }
  };

  const handleArchiveConversation = async (conversationId: string) => {
    try {
      await archiveConversation(conversationId);
      
      // In a real app, you'd move the conversation to archived list
      // This is a simplified version
      setConversations(prev => prev.filter(c => c.id !== conversationId));
      
      toast({
        title: "Conversation archived",
        description: "The conversation has been archived.",
      });
    } catch (error) {
      console.error("Error archiving conversation:", error);
      toast({
        title: "Error",
        description: "Failed to archive conversation.",
        variant: "destructive",
      });
    }
  };

  const handleClearSearch = async () => {
    setSearchTerm("");
    const data = await getConversations();
    setConversations(data);
  };

  const sortConversations = (convs: Conversation[]) => {
    return [...convs].sort((a, b) => {
      switch (sortOrder) {
        case "recent":
          return new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime();
        case "oldest":
          return new Date(a.updated_at).getTime() - new Date(b.updated_at).getTime();
        case "unread":
          return (b.unreadCount || 0) - (a.unreadCount || 0);
        default:
          return 0;
      }
    });
  };

  const renderConversationList = () => {
    if (loading) {
      return (
        <div className="space-y-2 p-4">
          {[1, 2, 3].map((i) => (
            <div key={i} className="flex items-center gap-3 p-2">
              <Skeleton className="h-10 w-10 rounded-full" />
              <div className="space-y-1">
                <Skeleton className="h-4 w-40" />
                <Skeleton className="h-3 w-24" />
              </div>
            </div>
          ))}
        </div>
      );
    }

    const sortedConversations = sortConversations(conversations);

    if (sortedConversations.length === 0) {
      return (
        <div className="flex flex-col items-center justify-center h-64 p-4 text-gray-500">
          <MessageSquare className="h-12 w-12 mb-2" />
          <p className="text-center">No conversations found</p>
          {searchTerm && (
            <Button variant="outline" size="sm" className="mt-2" onClick={handleClearSearch}>
              Clear search
            </Button>
          )}
        </div>
      );
    }

    return (
      <div className="space-y-1">
        {sortedConversations.map((conversation) => {
          // Find the other participant's profile
          const otherParticipantProfile = conversation.participantProfiles?.find(
            profile => profile.id !== user?.id
          );
          
          return (
            <Button
              key={conversation.id}
              variant="ghost"
              className={`w-full justify-start px-2 py-3 h-auto ${
                selectedConversationId === conversation.id ? "bg-gray-100" : ""
              } relative`}
              onClick={() => onSelectConversation(conversation)}
            >
              <div className="flex items-start gap-3 w-full">
                <Avatar className="h-10 w-10">
                  {otherParticipantProfile?.avatar_url && (
                    <AvatarImage src={otherParticipantProfile.avatar_url} />
                  )}
                  <AvatarFallback>
                    {otherParticipantProfile?.full_name?.[0] || 'U'}
                  </AvatarFallback>
                </Avatar>
                <div className="flex flex-col items-start text-left overflow-hidden">
                  <div className="flex justify-between w-full">
                    <span className="font-medium truncate">
                      {otherParticipantProfile?.full_name || 'User'}
                    </span>
                    <span className="text-xs text-gray-500">
                      {format(new Date(conversation.updated_at), 'MMM d')}
                    </span>
                  </div>
                  {conversation.lastMessage && (
                    <p className="text-sm text-gray-500 truncate w-full">
                      {conversation.lastMessage}
                    </p>
                  )}
                  {conversation.property_id && (
                    <span className="text-xs bg-blue-100 text-blue-700 px-1 rounded mt-1">
                      Property
                    </span>
                  )}
                </div>
                
                {/* Unread indicator */}
                {(conversation.unreadCount || 0) > 0 && (
                  <div className="absolute right-2 top-2 bg-red-500 text-white w-5 h-5 rounded-full flex items-center justify-center text-xs">
                    {conversation.unreadCount}
                  </div>
                )}
              </div>
            </Button>
          );
        })}
      </div>
    );
  };

  return (
    <div className="flex flex-col h-full">
      {/* Stats section */}
      <div className="p-3 border-b">
        <div className="grid grid-cols-3 gap-2 mb-2">
          <div className="bg-gray-50 p-2 rounded text-center">
            <p className="text-sm text-gray-500">Messages</p>
            <p className="font-semibold">{stats.totalMessages}</p>
          </div>
          <div className="bg-gray-50 p-2 rounded text-center">
            <p className="text-sm text-gray-500">Response</p>
            <p className="font-semibold">{stats.responseTime}s</p>
          </div>
          <div className="bg-gray-50 p-2 rounded text-center">
            <p className="text-sm text-gray-500">Unread</p>
            <p className="font-semibold">{stats.unreadMessages}</p>
          </div>
        </div>
        
        {/* Search bar */}
        <div className="relative mt-2">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
          <Input 
            placeholder="Search messages..." 
            className="pl-9 pr-8"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
          />
          {searchTerm && (
            <button 
              className="absolute right-3 top-1/2 transform -translate-y-1/2"
              onClick={handleClearSearch}
            >
              <X className="h-4 w-4 text-gray-400" />
            </button>
          )}
        </div>
        
        {/* Filtering options */}
        <div className="flex justify-between items-center mt-3">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-auto">
            <TabsList className="grid w-[180px] grid-cols-2">
              <TabsTrigger value="active">Active</TabsTrigger>
              <TabsTrigger value="archived">Archived</TabsTrigger>
            </TabsList>
          </Tabs>
          
          <Select value={sortOrder} onValueChange={setSortOrder}>
            <SelectTrigger className="w-[140px]">
              <div className="flex items-center">
                <Filter className="h-3.5 w-3.5 mr-2" />
                <span>Sort</span>
              </div>
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="recent">Most Recent</SelectItem>
              <SelectItem value="oldest">Oldest First</SelectItem>
              <SelectItem value="unread">Unread First</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>
      
      {/* Conversation tabs */}
      <div className="flex-1 overflow-y-auto">
        <TabsContent value="active" className="m-0">
          {renderConversationList()}
        </TabsContent>
        <TabsContent value="archived" className="m-0">
          <div className="flex flex-col items-center justify-center h-64 p-4 text-gray-500">
            <MessageSquare className="h-12 w-12 mb-2" />
            <p className="text-center">No archived conversations</p>
          </div>
        </TabsContent>
      </div>
    </div>
  );
};

export default ConversationList;
