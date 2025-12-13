import {Router} from  "express"

const router = Router();

//not implemnted ==> Only Testing Purpuse
router.post("/", (_req, res) => {
  return res.status(501).json({ message: "Not implemented" });
});

router.get("/", (_req, res) => {
  return res.status(501).json({ message: "Not implemented" });
});

router.get("/search", (_req, res) => {
  return res.status(501).json({ message: "Not implemented" });
});


export default router;