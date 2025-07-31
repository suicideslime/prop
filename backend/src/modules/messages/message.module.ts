import MessageController from "./message.controller";
import MessageService from "./messages.service";

const messageService = new MessageService();
const messageController = new MessageController(messageService);

export { messageController, messageService };
