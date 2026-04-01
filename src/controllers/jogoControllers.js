import conexao from "../config/db.js"
import * as jogoModels from "../models/jogoModels.js"

export async function listar(req, res) {
    try {
        const jogos = await jogoModels.listarJogos();
        res.status(200).json(jogos);
    } catch (error) {
        console.error("Erro ao listar jogos:", error);
        res.status(500).json({
            msg: "Erro ao listar jogos",
            error: error.message
        });
    }
}

export async function buscarJogos(req, res) {
    try {
        const jogo = await jogoModels.buscarJogos(req.params.id);

        if (!jogo || jogo.length === 0) {
            return res.status(404).json({ msg: "Jogo não encontrado" });
        }

        res.status(200).json(jogo);
    } catch (error) {
        console.error("Erro ao buscar jogo:", error);
        res.status(500).json({
            msg: "Erro ao buscar jogo",
            error: error.message
        });
    }
}

export async function criar(req, res) {
    try {
        const { nome, genero } = req.body;

        if (!nome || !genero) {
            return res.status(400).json({
                msg: "nome e genero são obrigatórios"
            });
        }

        const id = await jogoModels.criarJogo({ nome, genero });

        return res.status(201).json({
            msg: "Jogo criado com sucesso",
            id
        });

    } catch (error) {
        if (error.code === 'ER_DUP_ENTRY') {
            return res.status(400).json({
                msg: "Jogo já cadastrado"
            });
        }

        console.error("Erro ao criar jogo:", error);

        return res.status(500).json({
            msg: "Erro ao criar jogo",
            error: error.message
        });
    }
}

export async function atualizar(req, res) {
    try {
        const { nome, genero } = req.body;

        const jogo = await jogoModels.buscarJogos(req.params.id);

        if (!jogo || jogo.length === 0) {
            return res.status(404).json({ msg: "Jogo não encontrado" });
        }

        await jogoModels.atualizarJogo(req.params.id, nome, genero);

        res.status(200).json({ msg: "Jogo atualizado com sucesso" });
    } catch (error) {
        console.error("Erro ao atualizar jogo:", error);
        res.status(500).json({
            msg: "Erro ao atualizar jogo",
            error: error.message
        });
    }
}

export async function deletar(req, res) {
    try {
        const jogo = await jogoModels.buscarJogos(req.params.id);

        if (!jogo || jogo.length === 0) {
            return res.status(404).json({ msg: "Jogo não encontrado" });
        }

        await jogoModels.deletarJogo(req.params.id);

        res.status(200).json({
            msg: "Jogo deletado com sucesso"
        });
    } catch (error) {
        console.error("Erro ao deletar jogo:", error);
        res.status(500).json({
            msg: "Erro ao deletar jogo",
            error: error.message
        });
    }
}