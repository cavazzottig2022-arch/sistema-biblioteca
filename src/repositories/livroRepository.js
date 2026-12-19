import pool from '../configs/Database.js'

const livroRepository = {
    selecionar: async () => {
        const sql = `SELECT 
                     l.id, l.titulo, l.ano_de_publicação, l.isbn, l.quantidade,
                     a.nome as autor, 
                     e.nome, e.cnpj as editora
                     FROM livros AS l 
                     INNER JOIN autores AS a 
                     ON l.id_autores = a.id
                     INNER JOIN editoras AS e
                     ON l.id_editoras = e.id`;
        const [rows] = await pool.execute(sql);
        return rows;
    },

    criar: async (titulo, ano_de_publicacao, isbn, qt_disponivel, id_autor, id_editora) => {
        console.log(titulo + ano_de_publicacao + isbn + qt_disponivel + id_autor +  id_editora);
        const sql = `INSERT INTO livros (titulo, ano_de_publicação, isbn, quantidade, id_autores, id_editoras) VALUES (?, ?, ?, ?, ?, ?);`
        const resultado = await pool.execute(sql, [titulo, ano_de_publicacao, isbn, qt_disponivel, id_autor, id_editora])
        
        
        return resultado
    },

    deletar: async (id) => {
        const sql = `DELETE FROM livros WHERE id = ?;`
        const resultado = await pool.execute(sql, [id])
        return resultado
    },

    atualizar: async (qt_disponivel, id) => {
        const sql = `UPDATE livros SET quantidade = ? WHERE id = ?;`
        const [rows] = await pool.execute(sql, [qt_disponivel, id])
        return rows
    }

    //selecionarPorEmail: async (email) => {
    //    const sql = 'SELECT id, nome, email, senha FROM usuarios WHERE email = ?;';
    //    const rows = await pool.execute(sql, [email]);
    //    return rows[0][0];
    //}
}

export default livroRepository;