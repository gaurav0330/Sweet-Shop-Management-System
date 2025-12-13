import { Router } from "express";
import { InventoryController } from "./inventory.controller";
import { authenticate } from "../../middleware/auth";
import { catchAsync } from "../../utils/catchAsync";

const router = Router();
const controller = new InventoryController();

// Purchase sweet (authenticated users)
router.post("/:id/purchase",authenticate,catchAsync(controller.purchase));

// Restock sweet (admin only)
router.post("/:id/restock",authenticate,catchAsync(controller.restock));

export default router;
