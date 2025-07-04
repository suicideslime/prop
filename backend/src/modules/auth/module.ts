import { prisma } from "../../config/prisma";
import { AuthController } from "./auth.controller";
import { AuthService } from "./auth.services";

const authService = new AuthService(prisma);
const auth = new AuthController(authService);

export default auth;
