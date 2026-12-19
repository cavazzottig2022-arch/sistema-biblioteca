import livroRepository from "../repositories/livroRepository.js";
import bcrypt from "bcrypt";

const livroService = {
    recuperarLivros: async () => {
        try{
            const resultado = await livroRepository.selecionar()
            return resultado;
        }
        catch(error){
            console.log(error);
            throw new Error("Erro ao recuperar livros: " + error.message);
        }
    },

    criarLivros: async (livro) => {
        try{
            const resultado = await livroRepository.criar(
                livro.titulo, livro.ano_de_publicacao, livro.isbn, livro.qt_disponivel, livro.id_autor, livro.id_editora 
            )
            return resultado
        }
        catch(error){
            console.log(error);
                throw new Error("Erro ao criar livro");
        }
    },

    deletarLivros: async (id) => {
        try{
            const resultado = await livroRepository.deletar(id)
            return resultado
        }
        catch(error){
            console.log(error);
                throw new Error("Erro ao deletar livro");
        }
    },

    atualizarLivros: async (qt_disponivel, id) => {
        try{
            const resultado = await livroRepository.atualizar(qt_disponivel, id)
            return resultado
        }
        catch(error){
            console.log(error);
                throw new Error("Erro ao atualizar livro");
        }
    }

    // recuperarUsuariosPorEmail: async (email) => {
    //     try{
    //         const resultado = await userRepository.selecionarPorEmail(email);
    //         return resultado;
    //     }
    //     catch(error){
    //         console.error(error);
    //         throw new Error("Erro ao recuperar usuário por email: " + error.message);
    //     }
    // },

    // hashPassword: async (senha) => {
    //     const hashedSenha = await bcrypt.hash(senha, 10);
    //     return hashedSenha;
    // }
}

export default livroService