import Router from "express"

import { protect } from "../../middleware/auth"
import { profileController } from "./profile.module"
const router = Router()

router.post("/create",protect,profileController.create)
router.get("/getProfilePic",profileController.getProfilePic)
router.post("/upload-bank-details",profileController.updateBankDetails)
export default router