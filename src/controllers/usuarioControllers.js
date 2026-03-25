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

export async function buscarPorId(req, res) {
    try {
        const usuario = await usuarioModels.buscarPorId(req.params.id);

        if (!usuario) {
            return res.status(404).json({ msg: "Usuário não encontrado" });
        }

        res.json(usuario);
    } catch (error) {
        res.status(500).json({ msg: "Erro ao buscar usuário", error: error.message });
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
        const usuario = await usuarioModels.buscarPorId(req.params.id);

        if (!usuario) {
            return res.status(404).json({ msg: "Usuário não encontrado" });
        }

        await usuarioModels.deletarUsuarios(req.params.id);

        res.status(200).json({ msg: "Usuário deletado com sucesso" });
    } catch (error) {
        res.status(500).json({ msg: "Erro ao deletar usuário", error: error.message });
    }
}