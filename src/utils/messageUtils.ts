import { useAuth } from "@/contexts/AuthContext";

export interface Message {
  id: string;
  content: string;
  sender_id: string;
  recipient_id: string;
  property_id?: string | null;
  read: boolean;
  created_at: string;
}

export interface Conversation {
  id: string;
  property_id?: string | null;
  created_at: string;
  updated_at: string;
  participants: string[];
  lastMessage?: string;
  // Added to support business features
  unreadCount?: number;
  participantProfiles?: {
    id: string;
    full_name?: string;
    phone_number?: string;
    avatar_url?: string;
  }[];
}

export const createConversation = async (
  participantIds: string[],
  propertyId?: string
): Promise<string> => {
  try {
    // First create the conversation
    const { data: conversationData, error: conversationError } = await supabase
      .from('conversations')
      .insert({
        property_id: propertyId || null
      })
      .select()
      .single();

    if (conversationError) throw conversationError;

    // Then add participants
    const participantsToInsert = participantIds.map(userId => ({
      conversation_id: conversationData.id,
      user_id: userId
    }));

    const { error: participantsError } = await supabase
      .from('conversation_participants')
      .insert(participantsToInsert);

    if (participantsError) throw participantsError;

    return conversationData.id;
  } catch (error) {
    console.error('Error creating conversation:', error);
    throw error;
  }
};

export const sendMessage = async (
  conversationId: string,
  content: string,
  recipientId: string,
  propertyId?: string
): Promise<Message> => {
  const { user } = useAuth();
  
  if (!user) {
    throw new Error('User must be logged in to send messages');
  }

  try {
    const { data, error } = await supabase
      .from('chat_messages')
      .insert({
        conversation_id: conversationId,
        content,
        sender_id: user.id,
        recipient_id: recipientId,
        property_id: propertyId || null,
        read: false
      })
      .select()
      .single();

    if (error) throw error;
    return data as Message;
  } catch (error) {
    console.error('Error sending message:', error);
    throw error;
  }
};

export const getConversations = async (): Promise<Conversation[]> => {
  const { user } = useAuth();
  
  if (!user) {
    throw new Error('User must be logged in to get conversations');
  }

  try {
    // Get all conversations where the user is a participant
    const { data: participations, error: participationsError } = await supabase
      .from('conversation_participants')
      .select('conversation_id')
      .eq('user_id', user.id);

    if (participationsError) throw participationsError;

    if (!participations || participations.length === 0) {
      return [];
    }

    const conversationIds = participations.map(p => p.conversation_id);

    // Get the conversations
    const { data: conversations, error: conversationsError } = await supabase
      .from('conversations')
      .select(`
        *,
        conversation_participants!inner(user_id)
      `)
      .in('id', conversationIds)
      .order('updated_at', { ascending: false });

    if (conversationsError) throw conversationsError;

    // For each conversation, get the other participants
    const conversationsWithParticipants = await Promise.all(
      conversations.map(async (conversation) => {
        const { data: participants, error: participantsError } = await supabase
          .from('conversation_participants')
          .select('user_id')
          .eq('conversation_id', conversation.id);

        if (participantsError) throw participantsError;

        // Get the last message
        const { data: messages, error: messagesError } = await supabase
          .from('chat_messages')
          .select('content, created_at, read, sender_id, recipient_id')
          .eq('conversation_id', conversation.id)
          .order('created_at', { ascending: false })
          .limit(1);

        if (messagesError) throw messagesError;

        // Get unread count for this conversation
        const { count: unreadCount, error: unreadError } = await supabase
          .from('chat_messages')
          .select('id', { count: 'exact' })
          .eq('conversation_id', conversation.id)
          .eq('recipient_id', user.id)
          .eq('read', false);
        
        if (unreadError) console.error('Error getting unread count:', unreadError);

        // Get participant profiles
        const participantIds = participants.map(p => p.user_id);
        const { data: profiles, error: profilesError } = await supabase
          .from('profiles')
          .select('id, full_name, phone_number, avatar_url')
          .in('id', participantIds);

        if (profilesError) console.error('Error getting participant profiles:', profilesError);

        return {
          ...conversation,
          participants: participantIds,
          lastMessage: messages && messages.length > 0 ? messages[0].content : undefined,
          unreadCount: unreadCount || 0,
          participantProfiles: profiles || []
        };
      })
    );

    return conversationsWithParticipants as Conversation[];
  } catch (error) {
    console.error('Error getting conversations:', error);
    throw error;
  }
};

export const getMessages = async (conversationId: string): Promise<Message[]> => {
  try {
    const { data, error } = await supabase
      .from('chat_messages')
      .select()
      .eq('conversation_id', conversationId)
      .order('created_at', { ascending: true });

    if (error) throw error;
    return data as Message[];
  } catch (error) {
    console.error('Error getting messages:', error);
    throw error;
  }
};

export const markMessagesAsRead = async (conversationId: string): Promise<void> => {
  const { user } = useAuth();
  
  if (!user) {
    throw new Error('User must be logged in to mark messages as read');
  }

  try {
    const { error } = await supabase
      .from('chat_messages')
      .update({ read: true })
      .eq('conversation_id', conversationId)
      .eq('recipient_id', user.id)
      .eq('read', false);

    if (error) throw error;
  } catch (error) {
    console.error('Error marking messages as read:', error);
    throw error;
  }
};

export const getParticipantProfile = async (userId: string) => {
  try {
    const { data, error } = await supabase
      .from('profiles')
      .select('id, full_name, phone_number, avatar_url')
      .eq('id', userId)
      .single();

    if (error) throw error;
    return data;
  } catch (error) {
    console.error('Error getting participant profile:', error);
    return null;
  }
};

export const startConversationWithOwner = async (
  propertyOwnerId: string, 
  propertyId: string
): Promise<string> => {
  const { user } = useAuth();
  
  if (!user) {
    throw new Error('User must be logged in to start a conversation');
  }

  // Check if a conversation already exists
  const { data: existingConversations, error: fetchError } = await supabase
    .from('conversation_participants')
    .select(`
      conversation_id,
      conversations!inner(property_id)
    `)
    .eq('user_id', user.id);

  if (fetchError) throw fetchError;

  // Filter conversations with the property owner and about this property
  let foundConversationId: string | null = null;
  
  for (const participation of existingConversations || []) {
    if (participation.conversations?.property_id === propertyId) {
      // Check if the owner is a participant
      const { data: otherParticipants, error } = await supabase
        .from('conversation_participants')
        .select('user_id')
        .eq('conversation_id', participation.conversation_id)
        .neq('user_id', user.id);
      
      if (!error && otherParticipants.some(p => p.user_id === propertyOwnerId)) {
        foundConversationId = participation.conversation_id;
        break;
      }
    }
  }

  if (foundConversationId) {
    return foundConversationId;
  }

  // Create a new conversation
  return await createConversation([user.id, propertyOwnerId], propertyId);
};

// New business-focused features
export const archiveConversation = async (conversationId: string): Promise<void> => {
  const { user } = useAuth();
  
  if (!user) {
    throw new Error('User must be logged in to archive conversations');
  }

  try {
    // Instead of deleting, we could add an 'archived' field to the conversation_participants table
    // This is a simplified version that just removes the user from the conversation
    const { error } = await supabase
      .from('conversation_participants')
      .delete()
      .eq('conversation_id', conversationId)
      .eq('user_id', user.id);

    if (error) throw error;
  } catch (error) {
    console.error('Error archiving conversation:', error);
    throw error;
  }
};

export const searchConversations = async (searchTerm: string): Promise<Conversation[]> => {
  // Get all conversations first
  const conversations = await getConversations();
  
  // Filter by search term (search in last messages or participant names)
  return conversations.filter(conv => {
    // Search in last message
    if (conv.lastMessage?.toLowerCase().includes(searchTerm.toLowerCase())) {
      return true;
    }
    
    // Search in participant names
    if (conv.participantProfiles?.some(profile => 
      profile.full_name?.toLowerCase().includes(searchTerm.toLowerCase())
    )) {
      return true;
    }
    
    return false;
  });
};

export const getMessageStatistics = async (): Promise<{
  totalMessages: number;
  responseTime: number;
  unreadMessages: number;
}> => {
  const { user } = useAuth();
  
  if (!user) {
    throw new Error('User must be logged in to get message statistics');
  }

  try {
    // Get total messages count
    const { count: totalMessages, error: totalError } = await supabase
      .from('chat_messages')
      .select('id', { count: 'exact' })
      .or(`sender_id.eq.${user.id},recipient_id.eq.${user.id}`);
    
    // Get unread messages count
    const { count: unreadMessages, error: unreadError } = await supabase
      .from('chat_messages')
      .select('id', { count: 'exact' })
      .eq('recipient_id', user.id)
      .eq('read', false);
    
    if (totalError) throw totalError;
    if (unreadError) throw unreadError;

    // Calculate average response time (simplified)
    // This would ideally be done with a more sophisticated algorithm on the server
    const responseTime = 120; // placeholder - 2 minutes average response time
    
    return {
      totalMessages: totalMessages || 0,
      responseTime: responseTime,
      unreadMessages: unreadMessages || 0
    };
  } catch (error) {
    console.error('Error getting message statistics:', error);
    throw error;
  }
};
