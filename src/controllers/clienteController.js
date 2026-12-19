import Cliente from "../models/Cliente.js";
import clienteService from "../services/clienteService.js";

const clienteController = {
    selecionar: async (req, res) => {
        try{
            const resultado = await clienteService.recuperarClientes();

            res.status(200).json({
                message: "Clientes retornados com sucesso",
                data: resultado
            });
        }
        catch(error) {
            console.log(error);
            res.status(500).json({
                message: "Erro ao recuperar clientes.", "error": error.message
            })
        }
    },

    criar: async (req, res) => {
     
            const {nome, cpf, telefone} = req.body;

            const cliente = new Cliente(nome, cpf, telefone);

        try{
            const resultado = await clienteService.criarClientes(cliente)
            res.status(201).json({
                message: "Cliente criado com sucesso"
            });
        }
        catch(error){
            console.log(error);
            res.status(500).json({
                message: "Erro ao criar um cliente.",
                error: error.message
            });
        };
    },

    deletar: async (req, res) => {
     
            const {id} = req.params;

        try{
            const resultado = await clienteService.deletarClientes(id)
            res.status(200).json({
                message: "Cliente deletado com sucesso"
            });
        }
        catch(error){
            console.log(error);
            res.status(500).json({
                message: "Erro ao deletar um cliente.",
                error: error.message
            });
        };
    },

    atualizar: async (req, res) => {
     
            const {nome, cpf, telefone} = req.body;
            const {id} = req.params

            const cliente = new Cliente(nome, cpf, telefone, id)

        try{
            const resultado = await clienteService.atualizarClientes(cliente)
            res.status(200).json({
                message: "Cliente atualizado com sucesso"
            });
        }
        catch(error){
            console.log(error);
            res.status(500).json({
                message: "Erro ao atualizar um cliente.",
                error: error.message
            });
        };
    },

    selecionarCpf: async (req, res) => {
        try{
            const {cpf} = req.params;

            const resultado = await clienteService.recuperarClientesPorCpf(cpf);

            res.status(200).json({
                message: "Cliente retornado com sucesso",
                data: resultado
            });
        }
        catch(error) {
            console.log(error);
            res.status(500).json({
                message: "Erro ao recuperar cliente.", "error": error.message
            })
        }
    }
};

export default clienteController