import clienteRepository from "../repositories/clienteRepository.js";
import bcrypt from "bcrypt";

const clienteService = {
    recuperarClientes: async () => {
        try{
            const resultado = await clienteRepository.selecionar()
            return resultado;
        }
        catch(error){
            console.log(error);
            throw new Error("Erro ao recuperar clientes: " + error.message);
        }
    },

    criarClientes: async (cliente) => {
        try{
            const resultado = await clienteRepository.criar(
                cliente.nome, cliente.cpf, cliente.telefone
            )
            return resultado
        }
        catch(error){
            console.log(error);
                throw new Error("Erro ao criar cliente");
        }
    },

    deletarClientes: async (id) => {
        try{
            const resultado = await clienteRepository.deletar(id)
            return resultado
        }
        catch(error){
            console.log(error);
                throw new Error("Erro ao deletar cliente");
        }
    },

    atualizarClientes: async (cliente) => {
        try{
            const resultado = await clienteRepository.atualizar(cliente.nome, cliente.cpf, cliente.telefone, cliente.id)
            return resultado
        }
        catch(error){
            console.log(error);
                throw new Error("Erro ao atualizar cliente");
        }
    },

    recuperarClientesPorCpf: async (cpf) => {
        try{
            const resultado = await clienteRepository.selecionarPorCpf(cpf);
            return resultado;
        }
        catch(error){
            console.error(error);
            throw new Error("Erro ao recuperar cliente por cpf: " + error.message);
        }
    }
};

export default clienteService