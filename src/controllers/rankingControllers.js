import * as rankingModels from "../models/rankingModels.js";


export async function rankingGeral(req, res) {
    try {
        const limite = req.query.limite || 10;

        const ranking = await rankingModels.rankingGeral(limite);

        res.json(ranking);
    } catch (error) {
        console.error(error);
        res.status(500).json({ msg: "Erro ao buscar ranking geral" });
    }
}

export async function rankingPorJogo(req, res) {
    try {
        const { jogo_id } = req.params;
        const limite = req.query.limite || 10;

        const ranking = await rankingModels.rankingPorJogo(jogo_id, limite);

        if (!ranking || ranking.length === 0) {
            return res.status(404).json({ msg: "Nenhum ranking encontrado para esse jogo" });
        }

        res.json(ranking);
    } catch (error) {
        console.error(error);
        res.status(500).json({ msg: "Erro ao buscar ranking por jogo" });
    }
}