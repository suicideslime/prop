import { User } from "./user";
import { Property } from "./property";

export interface Message {
    conversationId: any;
    id: string;
    sender_id: String;
    agent_id: String;
    property: Property;
    content: string;
    read: boolean;
    created_at: string;
}

export interface Conversation {
    id: string;
    participants: User[];
    messages?: Message;
    count: number;
    updatedAt: string;
}
