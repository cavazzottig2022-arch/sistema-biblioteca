import Livro from "../models/Livro.js";
import livroService from "../services/livroService.js";

const livroController = {
    selecionar: async (req, res) => {
        try{
            const resultado = await livroService.recuperarLivros();

            res.status(200).json({
                message: "Livros retornados com sucesso",
                data: resultado
            });
        }
        catch(error) {
            console.log(error);
            res.status(500).json({
                message: "Erro ao recuperar livros.", "error": error.message
            })
        }
    },

    criar: async (req, res) => {
     
            const {titulo, ano_de_publicacao, isbn, qt_disponivel, id_autor, id_editora} = req.body;

            const livro = new Livro(titulo, ano_de_publicacao, isbn, qt_disponivel, id_autor, id_editora);

        try{
            const resultado = await livroService.criarLivros(livro)
            res.status(201).json({
                message: "Livro criado com sucesso"
            });
        }
        catch(error){
            console.log(error);
            res.status(500).json({
                message: "Erro ao criar um livro.",
                error: error.message
            });
        };
    },

    deletar: async (req, res) => {
     
            const {id} = req.params;

        try{
            const resultado = await livroService.deletarLivros(id)
            res.status(200).json({
                message: "Livro deletado com sucesso"
            });
        }
        catch(error){
            console.log(error);
            res.status(500).json({
                message: "Erro ao deletar um livro.",
                error: error.message
            });
        };
    },

    atualizar: async (req, res) => {
     
            const {qt_disponivel} = req.body;
            const {id} = req.params

        try{
            
            const resultado = await livroService.atualizarLivros(qt_disponivel, id)
            res.status(200).json({
                message: "Livro atualizado com sucesso"
            });
        }
        catch(error){
            console.log(error);
            res.status(500).json({
                message: "Erro ao atualizar um livro.",
                error: error.message
            });
        };
    }
};

export default livroController