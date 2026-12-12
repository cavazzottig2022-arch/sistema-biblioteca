import userRepository from "../repositories/userRepository.js";
import bcrypt from "bcrypt";

const userService = {
    recuperarUsuarios: async () => {
        try{
            const resultado = await userRepository.selecionar()
            return resultado;
        }
        catch(error){
            console.log(error);
            throw new Error("Erro ao recuperar usuários: " + error.message);
        }
    },

    criarUsuarios: async (usuario) => {
        try{
            const resultado = await userRepository.criar(
                usuario.name, usuario.email, usuario.password
            )
            return resultado
        }
        catch(error){
            console.log(error);
                throw new Error("Erro ao criar usuário");
        }
    },

    deletarUsuarios: async (id) => {
        try{
            const resultado = await userRepository.deletar(id)
            return resultado
        }
        catch(error){
            console.log(error);
                throw new Error("Erro ao deletar usuário");
        }
    },

    atualizarUsuarios: async (usuario) => {
        try{
            const resultado = await userRepository.atualizar(usuario.name, usuario.email, usuario.password, user.id)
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

export default userService