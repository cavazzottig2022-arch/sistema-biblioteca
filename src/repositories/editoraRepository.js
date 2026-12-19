import pool from '../configs/Database.js'

const editoraRepository = {
    selecionar: async () => {
        const sql = `SELECT id, nome, cnpj FROM editoras ORDER BY id DESC`;
        const [rows] = await pool.execute(sql);
        return rows;
    },

    criar: async (nome, cnpj ) => {
        const sql = `INSERT INTO editoras (nome, cnpj) VALUES (?, ?);`
        const resultado = await pool.execute(sql, [nome, cnpj])
        return resultado
    },

    deletar: async (id) => {
        const sql = `DELETE FROM editoras WHERE id = ?;`
        const resultado = await pool.execute(sql, [id])
        return resultado
    },

    atualizar: async (nome, cnpj, id) => {
        const sql = `UPDATE editoras SET nome = ?, cnpj = ? WHERE id = ?;`
        const [rows] = await pool.execute(sql, [nome, cnpj, id])
        return rows
    },

}

export default editoraRepository;