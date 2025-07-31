import { prisma } from "../../config/prisma";

export default class MessageService {
    constructor() {}

    async sendMessage({
        sender_id,
        recipient_id,
        property_id,
        content,
        attachments = [],
    }: {
        sender_id: string;
        recipient_id: string;
        property_id: string;
        content: string;
        attachments?: string[];
    }) {
        const [user_id, agent_id] = [sender_id, recipient_id].sort();

        const conversation = await prisma.conversation.upsert({
            where: {
                user_id_property_id: {
                    user_id,
                    property_id,
                },
            },
            update: {
                last_message_at: new Date(),
            },
            create: {
                user_id,
                agent_id,
                property_id,
                last_message_at: new Date(),
            },
        });

        const message = await prisma.message.create({
            data: {
                sender_id,
                content,
                attachments,
                status: "sent",
                conversation_id: conversation.id,
            },
        });

        return message;
    }

    /**
     * Get all messages for a conversation
     */
    async getMessages(conversationId: string) {
        return await prisma.message.findMany({
            where: { conversation_id: conversationId },
            orderBy: { created_at: "asc" },
        });
    }

    /**
     * Edit a message by ID
     */
    async editMessage(messageId: string, newContent: string) {
        return await prisma.message.update({
            where: { id: messageId },
            data: {
                content: newContent,
                updated_at: new Date(),
            },
        });
    }
    async deleteMessage(messageId: string) {
        return await prisma.message.delete({
            where: { id: messageId },
        });
    }

    async getConversations(userId: string) {
        return await prisma.conversation.findMany({
            where: {
                OR: [{ user_id: userId }, { agent_id: userId }],
            },
            include: {
                messages: {
                    orderBy: {
                        created_at: "desc",
                    },
                    take: 1,
                },
                property: true,
            },
            orderBy: {
                last_message_at: "desc",
            },
        });
    }
}
