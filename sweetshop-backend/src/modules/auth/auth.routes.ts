import { Router } from "express";
import { AuthController } from "./auth.controller";
import { catchAsync } from "../../utils/catchAsync";

const router = Router();
const controller = new AuthController();

router.post("/register", catchAsync(controller.register));
router.post("/login", catchAsync(controller.login));

export default router;
