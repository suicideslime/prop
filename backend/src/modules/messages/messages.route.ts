import { Router } from "express";
import { protect } from "../../middleware/auth";
import { messageController } from "./message.module";

const router = Router();

router.get("/conversations", protect, messageController.getConversations);
router.get("/", protect, messageController.getMessages);
router.post("/send", protect, messageController.sendMessage);

export default router;
