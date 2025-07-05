import { Router } from "express";
import { protect } from "../../middleware/auth";
import { propertyController } from "./properties.module";

const router = Router();
router.post("/create", protect, propertyController.create);
router.get("", propertyController.getAll);
router.get("/:id", propertyController.getById);
router.delete("/:id", protect, propertyController.delete);

export default router;
