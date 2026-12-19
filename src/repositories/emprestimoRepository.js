import pool from '../configs/Database.js'


const emprestimoRepository = {


    selecionar: async () => {
        const sql = `SELECT e.id, c.cpf, c.nome, c.telefone,
                     l.titulo, l.isbn FROM emprestimos AS e 
                     INNER JOIN clientes AS c ON c.id = e.id_clientes 
                     INNER JOIN livros AS l on l.id = e.id_livros;`
        const [rows] = await pool.execute(sql)
        return rows;
    },

    criar: async (id_cliente, id_livro, dt_retirada, dt_devolucao ) => {
        const sql = `INSERT INTO emprestimos (id_clientes, id_livros, dt_retirada, dt_devolucao) VALUES (?, ?, ?, ?);`
        const resultado = await pool.execute(sql, [id_cliente, id_livro, dt_retirada, dt_devolucao])
        return resultado
    },

    deletar: async (id) => {
        console.log(id);
        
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