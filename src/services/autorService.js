import autorRepository from "../repositories/autorRepositories.js";
import bcrypt from "bcrypt";

const autorService = {
    recuperarAutores: async () => {
        try{
            const resultado = await autorRepository.selecionar()
            return resultado;
        }
        catch(error){
            console.log(error);
            throw new Error("Erro ao recuperar autores: " + error.message);
        }
    },

    criarAutores: async (autor) => {
        try{
            const resultado = await autorRepository.criar(
                autor.nome
            )
            return resultado
        }
        catch(error){
            console.log(error);
                throw new Error("Erro ao criar autor");
        }
    },

    deletarAutores: async (id) => {
        try{
            const resultado = await autorRepository.deletar(id)
            return resultado
        }
        catch(error){
            console.log(error);
                throw new Error("Erro ao deletar autor");
        }
    },

    atualizarAutores: async (autor) => {
        try{
            const resultado = await autorRepository.atualizar(autor.nome, autor.id)
            return resultado
        }
        catch(error){
            console.log(error);
                throw new Error("Erro ao atualizar autor");
        }
    }

};

export default autorService