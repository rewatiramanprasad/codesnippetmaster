import express from "express";
const router = express.Router();


router.post("/", createSnippet)
router.get("/", getAllSnippets)
router.put("/:id", updateSnippet)
router.delete("/:id", deleteSnippet)

export default router