import { catchAsync } from "../../lib/handlers";
import MessageService from "./messages.service";

export default class MessageController {
    // Define your methods and properties here
    constructor(private messageService: MessageService) {}
    getConversations = catchAsync(async (req, res) => {
        const userId = req.user?.id;
        const conversations = await this.messageService.getConversations(
            userId as string
        );
        res.status(200).json(conversations);
    });
    getMessages = catchAsync(async (req, res) => {
        const { conversationId } = req.params;
        console.log(req.params)
        console.log("convera",conversationId)
        if (!conversationId || typeof conversationId !== "string") {
            return res.status(400).json({ error: "Invalid conversation ID" });
        }
        const messages = await this.messageService.getMessages(conversationId);
        res.status(200).json(messages);
    });
sendMessage = catchAsync(async (req, res) => {
        const { sender_id, recipient_id, property_id, content, attachments } =
            req.body;

        if (!sender_id || !recipient_id || !property_id || !content) {
            return res.status(400).json({ error: "Missing required fields" });
        }

        const message = await this.messageService.sendMessage({
            sender_id,
            recipient_id,
            property_id,
            content,
            attachments,
        });

        res.status(201).json(message);
    });
}
