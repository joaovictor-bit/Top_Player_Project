import * as partidaModels from "../models/partidaModels.js"
import * as jogoModels from "../models/jogoModels.js"

export async function listar(req, res) {
    try {
        const partidas = await partidaModels.listarPartidas();
        res.status(200).json(partidas);
    } catch (error) {
        console.error("Erro ao listar partidas:", error);
        res.status(500).json({
            msg: "Erro ao listar partidas",
            error: error.message
        });
    }
}

export async function buscarPartidas(req, res) {
    try {
        const partida = await jogoModels.buscarJogos(req.params.id);

        if (!partida || partida.length === 0) {
            return res.status(404).json({ msg: "Partida não encontrada" });
        }

        res.status(200).json(partida);
    } catch (error) {
        console.error("Erro ao buscar partida:", error);
        res.status(500).json({
            msg: "Erro ao buscar partida",
            error: error.message
        });
    }
}

export async function criar(req, res) {
    try {
        const { jogo_id, player_id, pontos } = req.body;

        if (!jogo_id || !player_id || pontos === undefined) {
            return res.status(400).json({
                msg: "jogo_id, player_id e pontos são obrigatórios"
            });
        }

        const jogo = await jogoModels.buscarJogos(jogo_id);

        if (!jogo || jogo.length === 0) {
            return res.status(400).json({ msg: "Jogo não existe" });
        }

        const id = await partidaModels.criarPartidas({
            jogo_id,
            player_id,
            pontos
        });

        res.status(201).json({
            msg: "Partida criada com sucesso",
            id: id
        });
    } catch (error) {
        console.error("Erro ao criar partida:", error);
        res.status(500).json({
            msg: "Erro ao criar partida",
            error: error.message
        });
    }
}

export async function deletar(req, res) {
    try {
        const partida = await partidaModels.buscarPartidas(req.params.id);

        if (!partida || partida.length === 0) {
            return res.status(404).json({ msg: "Partida não encontrada" });
        }

        await partidaModels.deletarPartidas(req.params.id);

        res.status(200).json({
            msg: "Partida deletada com sucesso"
        });
    } catch (error) {
        console.error("Erro ao deletar partida:", error);
        res.status(500).json({
            msg: "Erro ao deletar partida",
            error: error.message
        });
    }
}