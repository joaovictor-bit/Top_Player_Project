import { Router } from "express"
import * as partidaControllers from "../controllers/partidaControllers.js"

const router = Router()

router.get("/", partidaControllers.listar)
router.get("/:id", partidaControllers.buscarPartidas)
router.post("/", partidaControllers.criar)
router.delete("/:id", partidaControllers.deletar)

export default router