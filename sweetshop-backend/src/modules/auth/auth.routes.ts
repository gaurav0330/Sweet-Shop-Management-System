import { Router } from "express";

const router = Router();

// Empty routes for now — tests will FAIL (RED step)
router.post("/register", (req, res) => {
  return res.status(501).json({ message: "Not implemented" });
});

router.post("/login", (req, res) => {
  return res.status(501).json({ message: "Not implemented" });
});

export default router;
