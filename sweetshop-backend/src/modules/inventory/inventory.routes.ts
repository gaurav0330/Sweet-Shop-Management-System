import { Router } from "express";

const router = Router();

// NOT IMPLEMENTED :- Test Only
router.post("/:id/purchase", (_req, res) => {
  return res.status(501).json({ message: "Not implemented" });
});

router.post("/:id/restock", (_req, res) => {
  return res.status(501).json({ message: "Not implemented" });
});

export default router;
