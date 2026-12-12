import pool from '../configs/Database.js'

const userRepository = {
    selecionar: async () => {
        const sql = `SELECT id, nome, email, senha FROM usuarios ORDER BY id DESC`;
        const [rows] = await pool.execute(sql);
        return rows;
    },

    criar: async (nome, email, senha ) => {
        const sql = `INSERT INTO usuarios (nome, email, senha) VALUES (?, ?, ?);`
        const resultado = await pool.execute(sql, [nome, email, senha])
        return resultado
    },

    deletar: async (id) => {
        const sql = `DELETE FROM usuarios WHERE id = ?;`
        const resultado = await pool.execute(sql, [id])
        return resultado
    },

    atualizar: async (nome, email, senha, id) => {
        const sql = `UPDATE usuarios SET nome = ?, email = ?, senha = ? WHERE id = ?;`
        const [rows] = await pool.execute(sql, [nome, email, senha, id])
        return rows
    },

    selecionarPorEmail: async (email) => {
        const sql = 'SELECT id, nome, email, senha FROM usuarios WHERE email = ?;';
        const rows = await pool.execute(sql, [email]);
        return rows[0][0];
    }
}

export default userRepository;