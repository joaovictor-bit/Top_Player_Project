import conexao from "../config/db.js";

export async function listarPartidas() {
        const [resultado] = await conexao.query(`
        SELECT 
            p.id,
            j.nome AS jogo,
            pl.nickname AS player,
            p.pontos,
            p.data_partida
        FROM partidas p
        JOIN jogos j ON j.id = p.jogo_id
        JOIN players pl ON pl.id = p.player_id
    `);

    return resultado;
}

export async function buscarPartidas(id) {
    const [resultado] = await conexao.query(
        "SELECT id, jogo_id, player_id, pontos, data_partida FROM partidas WHERE id = ?",
        [id]
    );
    return resultado
}

export async function criarPartidas({ jogo_id, player_id, pontos }) {
    const [resultado] = await conexao.query(
        "INSERT INTO partidas (jogo_id, player_id, pontos) VALUES (?, ?, ?)",
        [jogo_id, player_id, pontos]
    );
    return resultado.insertId;
}

export async function deletarPartidas(id) {
    const [resultado] = await conexao.query(
        "DELETE FROM partidas WHERE id = ?",
        [id]
    );
    return resultado
}