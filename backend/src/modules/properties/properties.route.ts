import { Router } from "express";
import { protect, restrictTo } from "../../middleware/auth";
import { propertyController } from "./properties.module";
import upload from "../../middleware/multerFIleHandler";

const router = Router();

console.log("Multer upload instance in property.route:", upload);

router.post("/create", protect, propertyController.create);
router.get("", propertyController.getAll);

router.get("/:id", propertyController.getById);

router.delete("/:id", protect, propertyController.delete);

export default router;
