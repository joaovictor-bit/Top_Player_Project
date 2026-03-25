import conexao from "../config/db.js"
import * as playerModels from "../models/playerModels.js"

export async function listar(req, res) {
    try {
        const players = await playerModels.listarPlayers();
        res.status(200).json(players);
    } catch (error) {
        console.error("Erro ao listar players:", error);
        res.status(500).json({
            msg: "Erro ao listar players",
            error: error.message
        });
    }
}

export async function buscarPlayer(req, res) {
    try {
        const player = await playerModels.buscarPlayer(req.params.id);

        if (!player || player.length === 0) {
            return res.status(404).json({ msg: "Player não encontrado" });
        }

        res.status(200).json(player);
    } catch (error) {
        console.error("Erro ao buscar player:", error);
        res.status(500).json({
            msg: "Erro ao buscar player",
            error: error.message
        });
    }
}

export async function criar(req, res) {
    try {
        const { nickname, plataforma } = req.body;

        if (!nickname || !plataforma) {
            return res.status(400).json({
                msg: "nickname e plataforma são obrigatórios"
            });
        }

        const id = await playerModels.criarPlayer({ nickname, plataforma });

        res.status(201).json({
            msg: "Player criado com sucesso",
            id: id
        });
    } catch (error) {
        console.error("Erro ao criar player:", error);
        res.status(500).json({
            msg: "Erro ao criar player",
            error: error.message
        });
    }
}

export async function deletar(req, res) {
    try {
        const player = await playerModels.buscarPlayer(req.params.id);

        if (!player || player.length === 0) {
            return res.status(404).json({ msg: "Player não encontrado" });
        }

        await playerModels.deletarPlayer(req.params.id);

        res.status(200).json({
            msg: "Player deletado com sucesso"
        });
    } catch (error) {
        console.error("Erro ao deletar player:", error);
        res.status(500).json({
            msg: "Erro ao deletar player",
            error: error.message
        });
    }
}