import express from "express";
import { createSnippet, getAllSnippets, updateSnippet, deleteSnippet } from "../controllers/snippetController.js"

const router = express.Router();

router.post("/", createSnippet)
router.get("/", getAllSnippets)
router.put("/:id", updateSnippet)
router.delete("/:id", deleteSnippet)

export default router