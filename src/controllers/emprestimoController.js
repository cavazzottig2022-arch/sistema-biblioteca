import Emprestimo from "../models/Emprestimo.js";
import emprestimoService from "../services/emprestimoService.js";

const emprestimoController = {
    selecionar: async (req, res) => {
        try{
            const resultado = await emprestimoService.recuperarEmprestimo();

            res.status(200).json({
                message: "Emprestimos retornados com sucesso",
                data: resultado
            });
        }
        catch(error) {
            console.log(error);
            res.status(500).json({
                message: "Erro ao recuperar emprestimos.", "error": error.message
            })
        }
    },

    criar: async (req, res) => {
     
            const {id_cliente, id_livro, dt_retirada, dt_devolucao} = req.body;

            const emprestimo = new Emprestimo (id_cliente, id_livro, dt_retirada, dt_devolucao);

        try{
            const resultado = await emprestimoService.criarEmprestimo(emprestimo)
            res.status(201).json({
                message: "Emprestimo criado com sucesso"
            });
        }
        catch(error){
            console.log(error);
            res.status(500).json({
                message: "Erro ao criar um emprestimo.",
                error: error.message
            });
        };
    },

    deletar: async (req, res) => {
     
        const {id} = req.params;

        try{
            console.log(id);
            
            const resultado = await emprestimoService.deletarEmprestimo(id);

            res.status(200).json({
                message: "Emprestimo deletado com sucesso2"
            });
        }
        catch(error){
            console.log(error);
            res.status(500).json({
                message: "Erro ao deletar um emprestimo.",
                error: error.message
            });
        };
    },

    atualizar: async (req, res) => {
     
            const {id_cliente, id_livro, dt_retirada, dt_devolucao} = req.body;
            const {id} = req.params

            const editora = new Emprestimo(id_cliente, id_livro, dt_retirada, dt_devolucao, id)

        try{
            const resultado = await emprestimoService.atualizarEmprestimo(editora)
            res.status(200).json({
                message: "emprestimo atualizada com sucesso"
            });
        }
        catch(error){
            console.log(error);
            res.status(500).json({
                message: "Erro ao atualizar uma emprestimo.",
                error: error.message
            });
        };
    }
};

export default emprestimoController