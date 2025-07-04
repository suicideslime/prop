import { Router } from "express";
import auth from "./module";
import { protect } from "../../middleware/auth";

const router = Router();

router.post("/register", auth.register);
router.post("/login", auth.login);
router.post("/me", protect, auth.me);

export default router;
