import emprestimoRepository from "../repositories/emprestimoRepository.js";
import bcrypt from "bcrypt";

const emprestimoService = {
    recuperarEmprestimo: async () => {
        try{
            const resultado = await emprestimoRepository.selecionar()
            return resultado;
        }
        catch(error){
            console.log(error);
            throw new Error("Erro ao recuperar emprestimos: " + error.message);
        }
    },

    criarEmprestimo: async (emprestimo) => {
        try{
            const resultado = await emprestimoRepository.criar(
                emprestimo.id_cliente, emprestimo.id_livro, emprestimo.dt_retirada, emprestimo.dt_devolucao
            )
            return resultado
        }
        catch(error){
            console.log(error);
                throw new Error("Erro ao criar emprestimo");
        }
    },

    deletarEmprestimo: async (id) => {
        console.log("senai");
        
        try{
            const resultado = await emprestimoRepository.deletar(id);
            console.log(resultado);
            
            return resultado
        }
        catch(error){
            console.log(error);
                throw new Error("Erro ao deletar emprestimo");
        }
    },

    atualizarEmprestimo: async (emprestimo) => {
        try{
            const resultado = await emprestimoRepository.atualizar(emprestimo.dt_retirada, emprestimo.dt_devolucao)
            return resultado
        }
        catch(error){
            console.log(error);
                throw new Error("Erro ao atualizar emprestimo");
        }
    },
};

export default emprestimoService