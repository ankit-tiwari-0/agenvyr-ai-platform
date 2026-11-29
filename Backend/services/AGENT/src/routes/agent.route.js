import { Router } from "express";
import { agent } from "../controller/agent,controller.js";

const router = Router();

router.post("/chat", agent)

export default router;