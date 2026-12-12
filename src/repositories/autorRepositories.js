import pool from '../configs/Database.js'

const autorRepository = {
    selecionar: async () => {
        const sql = `SELECT id, nome FROM autores ORDER BY id DESC`;
        const [rows] = await pool.execute(sql);
        return rows;
    },

    criar: async (nome) => {
        const sql = `INSERT INTO autores (nome) VALUES (?);`
        const resultado = await pool.execute(sql, [nome])
        return resultado
    },

    deletar: async (id) => {
        const sql = `DELETE FROM autores WHERE id = ?;`
        const resultado = await pool.execute(sql, [id])
        return resultado
    },

    atualizar: async (nome, id) => {
        const sql = `UPDATE autores SET nome = ? WHERE id = ?;`
        const [rows] = await pool.execute(sql, [nome, id])
        return rows
    }

}

export default autorRepository;