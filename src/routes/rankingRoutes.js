import { Router } from "express"
import * as rankingControllers from "../controllers/rankingControllers.js"

const router = Router()

router.get("/geral", rankingControllers.rankingGeral)
router.get("/jogo/:jogo_id", rankingControllers.rankingPorJogo)

export default router