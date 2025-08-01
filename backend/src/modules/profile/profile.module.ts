import { ProfileController } from "./profile.controller";
import { ProfileService } from "./profile.service";

const profileService = new ProfileService();
const profileController = new ProfileController(profileService);

export { profileService, profileController };
