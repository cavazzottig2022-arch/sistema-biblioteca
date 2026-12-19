import Editora from "../models/Editora.js";
import editoraService from "../services/editoraService.js";

const editoraController = {
    selecionar: async (req, res) => {
        try{
            const resultado = await editoraService.recuperarEditora();

            res.status(200).json({
                message: "Editoras retornadas com sucesso",
                data: resultado
            });
        }
        catch(error) {
            console.log(error);
            res.status(500).json({
                message: "Erro ao recuperar editoras.", "error": error.message
            })
        }
    },

    criar: async (req, res) => {
     
            const {nome, cnpj} = req.body;

            const editora = new Editora (nome, cnpj);

        try{
            const resultado = await editoraService.criarEditora(editora)
            res.status(201).json({
                message: "Editora criado com sucesso"
            });
        }
        catch(error){
            console.log(error);
            res.status(500).json({
                message: "Erro ao criar uma editora.",
                error: error.message
            });
        };
    },

    deletar: async (req, res) => {
     
            const {id} = req.params;

        try{
            const resultado = await editoraService.deletarEditoras(id)
            res.status(200).json({
                message: "Editora deletada com sucesso"
            });
        }
        catch(error){
            console.log(error);
            res.status(500).json({
                message: "Erro ao deletar uma editora.",
                error: error.message
            });
        };
    },

    atualizar: async (req, res) => {
     
            const {nome, cnpj} = req.body;
            const {id} = req.params

            const editora = new Editora(nome, cnpj, id)

        try{
            const resultado = await editoraService.atualizarEditoras(editora)
            res.status(200).json({
                message: "Editora atualizada com sucesso"
            });
        }
        catch(error){
            console.log(error);
            res.status(500).json({
                message: "Erro ao atualizar uma editora.",
                error: error.message
            });
        };
    }
};

export default editoraController