import {Router} from  "express"
import { SweetsController } from "./sweets.controller";
import { authenticate } from "../../middleware/auth";
import { catchAsync } from "../../utils/catchAsync";

const router = Router();
const controller = new SweetsController();


router.post("/", authenticate,catchAsync(controller.create));

router.get("/", catchAsync(controller.getAll));

router.get("/search", catchAsync(controller.search));

router.put("/:id", (_req, res) =>
  res.status(501).json({ message: "Not implemented" })
);

router.delete("/:id", (_req, res) =>
  res.status(501).json({ message: "Not implemented" })
);

export default router;