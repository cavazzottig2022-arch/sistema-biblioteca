import pool from '../configs/Database.js'

const clienteRepository = {
    selecionar: async () => {
        const sql = `SELECT id, nome, cpf, telefone FROM clientes ORDER BY id DESC`;
        const [rows] = await pool.execute(sql);
        return rows;
    },

    criar: async (nome, cpf, telefone) => {
        // console.log({ nome, cpf, telefone }); // Mostra no terminal qual deles veio undefined
        const sql = `INSERT INTO clientes (nome, cpf, telefone) VALUES (?, ?, ?);`
        const resultado = await pool.execute(sql, [nome, cpf, telefone])
        return resultado
    },

    deletar: async (id) => {
        const sql = `DELETE FROM clientes WHERE id = ?;`
        const resultado = await pool.execute(sql, [id])
        return resultado
    },

    atualizar: async (nome, cpf, telefone, id) => {
        const sql = `UPDATE clientes SET nome = ?, cpf = ?, telefone = ? WHERE id = ?;`
        const [rows] = await pool.execute(sql, [nome, cpf, telefone, id])
        return rows
    },

    selecionarPorCpf: async (cpf) => {
        const sql = 'SELECT id, nome, cpf, telefone FROM clientes WHERE cpf = ?;';
        const rows = await pool.execute(sql, [cpf]);
        return rows[0][0];
    }
};

export default clienteRepository;