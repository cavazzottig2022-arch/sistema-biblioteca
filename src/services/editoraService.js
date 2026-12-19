import editoraRepository from "../repositories/editoraRepository.js";
import bcrypt from "bcrypt";

const editoraService = {
    recuperarEditora: async () => {
        try{
            const resultado = await editoraRepository.selecionar()
            return resultado;
        }
        catch(error){
            console.log(error);
            throw new Error("Erro ao recuperar editora: " + error.message);
        }
    },

    criarEditora: async (editora) => {
        try{
            const resultado = await editoraRepository.criar(
                editora.nome, editora.cnpj
            )
            return resultado
        }
        catch(error){
            console.log(error);
                throw new Error("Erro ao criar editora");
        }
    },

    deletarEditora: async (id) => {
        try{
            const resultado = await editoraRepository.deletar(id)
            return resultado
        }
        catch(error){
            console.log(error);
                throw new Error("Erro ao deletar editora");
        }
    },

    atualizarEditora: async (editora) => {
        try{
            const resultado = await editoraRepository.atualizar(editora.nome, editora.cnpj, editora.id)
            return resultado
        }
        catch(error){
            console.log(error);
                throw new Error("Erro ao atualizar usuário");
        }
    },

    recuperarUsuariosPorEmail: async (email) => {
        try{
            const resultado = await userRepository.selecionarPorEmail(email);
            return resultado;
        }
        catch(error){
            console.error(error);
            throw new Error("Erro ao recuperar usuário por email: " + error.message);
        }
    },

    hashPassword: async (senha) => {
        const hashedSenha = await bcrypt.hash(senha, 10);
        return hashedSenha;
    }
};

export default editoraService