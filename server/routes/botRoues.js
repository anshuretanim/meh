import { Router } from "express";
import { listBots, getBot, deleteBot, createBot } from "../controllers/botController.js";

const botRouter = Router()

botRouter.get("/", listBots);
botRouter.post("/", createBot);
botRouter.get("/:id", getBot);
botRouter.delete("/:id", deleteBot);

export default botRouter