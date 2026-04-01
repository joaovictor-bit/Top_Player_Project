import * as usuarioModels from "../models/usuarioModels.js"
import crypto from "crypto"

export async function listar(req, res) {
    try {
        const usuarios = await usuarioModels.listarUsuarios();
        res.json(usuarios);
    } catch (error) {
        res.status(500).json({ msg: "Erro ao listar usuários", error: error.message });
    }
}

export async function buscarPorId(id) {
    try {
        const [resultado] = await conexao.query(
            "SELECT id, nome, email, criado_em FROM usuarios WHERE id = ?",
            [id]
        );

        return resultado.length ? resultado[0] : null;

    } catch (error) {
        throw new Error("Erro ao buscar usuário: " + error.message);
    }
}

export async function editar(req, res) {
    try {
        const { id } = req.params;
        const { nome, email } = req.body;

        // validação básica
        if (!nome || !email) {
            return res.status(400).json({
                msg: "nome e email são obrigatórios"
            });
        }

        // verifica se o usuário existe
        const usuario = await usuarioModels.buscarPorId(id);

        if (!usuario) {
            return res.status(404).json({
                msg: "Usuário não encontrado"
            });
        }

        // atualiza
        await usuarioModels.editarUsuario(id, { nome, email });

        return res.status(200).json({
            msg: "Usuário atualizado com sucesso"
        });

    } catch (error) {
        return res.status(500).json({
            msg: "Erro ao atualizar usuário",
            error: error.message
        });
    }
}

export async function criar(req, res) {
    try {
        const { nome, email, senha } = req.body;

        if (!nome || !email || !senha) {
            return res.status(400).json({
                msg: "nome, email e senha são obrigatórios"
            });
        }

        const senha_hash = crypto.createHash("sha256")
            .update(senha)
            .digest("hex");

        const id = await usuarioModels.criarUsuario({
            nome, email, senha_hash
        });

        res.status(201).json({
            msg: "Usuário criado com sucesso",
            id
        });
    } catch (error) {
        res.status(500).json({ msg: "Erro ao criar usuário", error: error.message });
    }
}

export async function login(req, res) {
    try {
        const { email, senha } = req.body;

        if (!email || !senha) {
            return res.status(400).json({ msg: "Email e senha são obrigatórios" });
        }

        const usuario = await usuarioModels.buscarUsuariosPorEmail(email);

        if (!usuario) {
            return res.status(400).json({ msg: "Credenciais inválidas" });
        }

        const senha_hash = crypto.createHash("sha256")
            .update(senha)
            .digest("hex");

        if (senha_hash !== usuario.senha_hash) {
            return res.status(400).json({ msg: "Credenciais inválidas" });
        }

        const token = crypto.randomBytes(24).toString("hex");

        return res.status(200).json({
            msg: "Login realizado com sucesso!",
            token,
            usuario: {
                id: usuario.id,
                nome: usuario.nome, // corrigido aqui
                email: usuario.email
            }
        });
    } catch (error) {
        res.status(500).json({ msg: "Erro ao fazer login", error: error.message });
    }
}

export async function deletar(req, res) {
    try {
        const { id } = req.params;

        const usuario = await usuarioModels.buscarPorId(id);

        // 🔥 ESSA LINHA GARANTE FUNCIONAMENTO
        if (!usuario || (Array.isArray(usuario) && usuario.length === 0)) {
            return res.status(404).json({
                msg: "Usuário não encontrado"
            });
        }

        await usuarioModels.deletarUsuarios(id);

        return res.status(200).json({
            msg: "Usuário deletado com sucesso"
        });

    } catch (error) {
        return res.status(500).json({
            msg: "Erro ao deletar usuário",
            error: error.message
        });
    }
}