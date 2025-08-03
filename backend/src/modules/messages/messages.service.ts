import { prisma } from "../../config/prisma";
import { SocketService } from "../socket/socket";

export default class MessageService {
    constructor() {}

    async sendMessage({
        sender_id,
        recipient_id,
        content,
        attachments = [],
    }: {
        sender_id: string;
        recipient_id: string;
        content: string;
        attachments?: string[];
    }) {
        const [user_id, agent_id] = [sender_id, recipient_id].sort((a, b) =>
            a.localeCompare(b)
        );

        const conversation = await prisma.conversation.upsert({
            where: {
                user_id_agent_id: {
                    user_id,
                    agent_id,
                },
            },
            create: {
                user_id,
                agent_id,
                last_message_at: new Date(),
            },
            update: {
                last_message_at: new Date(),
            },
        });

        const message = await prisma.message.create({
            data: {
                conversation_id: conversation.id,
                sender_id,
                content,
                attachments: attachments.length > 0 ? attachments : undefined,
            },
        });

        const instance = SocketService.getInstance();
        const io = instance.getIO();
        const onlineUsers = instance.getOnlineUsers();
        const socketId = onlineUsers.get(recipient_id);
        console.log(socketId);
        if (socketId) {
            io.to(socketId).emit("message", {
                message,
            });
        }
        return message;
    }

    async getMessages(conversationId: string) {
        return await prisma.message.findMany({
            where: { conversation_id: conversationId },
            orderBy: { created_at: "asc" },
        });
    }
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
                user: {
                    select: {
                        id: true,
                        full_name: true,
                        email: true,
                    },
                },
                agent: {
                    select: {
                        id: true,
                        full_name: true,
                        email: true,
                    },
                },
            },
            orderBy: {
                last_message_at: "desc",
            },
        });
    }
}
