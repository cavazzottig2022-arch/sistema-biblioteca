import pool from '../configs/Database.js'


const emprestimoRepository = {


    selecionar: async () => {
        const sql = `SELECT c.id, c.cpf, c.nome, c.telefone AS c, l.titulo, l.ano_de_publicação, l.isbn, l.quantidade AS l FROM emprestimos as e INNER JOIN clientes AS c ON c.id = e.id_clientes INNER JOIN livros AS l on l.id = e.id_livros;`
        const resultado = await pool.execute(sql)
        return resultado
    },
    /*selecionar: async () => {
        const sql = `SELECT 
                    e.id AS emprestimos_id,
                    c.id AS clientes_id,
                    l.id AS livros_is,
                    c.nome AS clientes_nomes,
                    l.titulo AS livros_titulos,
                    e.dt_retirada, 
                    e.dt_devolucao FROM emprestimos e
                    INNER JOIN clientes c ON c.id = e.id_clientes
                    INNER JOIN livros l on l.id = e.id_livros
                    ORDER BY e.id DESC`;
        const [rows] = await pool.execute(sql);
        return rows;
    },*/

    criar: async (id_cliente, id_livro, dt_retirada, dt_devolucao ) => {
        const sql = `INSERT INTO emprestimos (id_clientes, id_livros, dt_retirada, dt_devolucao) VALUES (?, ?, ?, ?);`
        const resultado = await pool.execute(sql, [id_cliente, id_livro, dt_retirada, dt_devolucao ?? null])
        return resultado
    },

    deletar: async (id) => {
        const sql = `DELETE FROM emprestimos WHERE id = ?;`
        const resultado = await pool.execute(sql, [id])
        return resultado
    },

    atualizar: async (dt_retirada, dt_devolucao) => {
        const sql = `UPDATE emprestimos SET dt_retirada = ?, dt_devolucao = ? WHERE id = ?;`
        const [rows] = await pool.execute(sql, [dt_retirada, dt_devolucao])
        return rows
    },

}

export default emprestimoRepository;