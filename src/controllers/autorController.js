import Autor from "../models/Autor.js";
import autorService from "../services/autorService.js";

const autorController = {
    selecionar: async (req, res) => {
        try{
            const resultado = await autorService.recuperarAutores();

            res.status(200).json({
                message: "Autores retornados com sucesso",
                data: resultado
            });
        }
        catch(error) {
            console.log(error);
            res.status(500).json({
                message: "Erro ao recuperar autores.", "error": error.message
            })
        }
    },

    criar: async (req, res) => {
     
            const {nome} = req.body;

            const autor = new Autor(nome);

        try{
            const resultado = await autorService.criarAutores(autor)
            res.status(201).json({
                message: "Autor criado com sucesso"
            });
        }
        catch(error){
            console.log(error);
            res.status(500).json({
                message: "Erro ao criar um autor.",
                error: error.message
            });
        };
    },

    deletar: async (req, res) => {
     
            const {id} = req.params;

        try{
            const resultado = await autorService.deletarAutores(id)
            res.status(200).json({
                message: "autor deletado com sucesso"
            });
        }
        catch(error){
            console.log(error);
            res.status(500).json({
                message: "Erro ao deletar um autor.",
                error: error.message
            });
        };
    },

    atualizar: async (req, res) => {
     
            const {nome} = req.body;
            const {id} = req.params

            const autor = new Autor(nome, id)

        try{
            const resultado = await autorService.atualizarAutores(autor)
            res.status(200).json({
                message: "Autor atualizado com sucesso"
            });
        }
        catch(error){
            console.log(error);
            res.status(500).json({
                message: "Erro ao atualizar um autor.",
                error: error.message
            });
        };
    }
};

export default autorController