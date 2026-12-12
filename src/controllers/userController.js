import Usuario from "../models/Usuario.js";
import userService from "../services/userService.js";

const userController = {
    selecionar: async (req, res) => {
        try{
            const resultado = await userService.recuperarUsuarios();

            res.status(200).json({
                message: "Usuários retornados com sucesso",
                data: resultado
            });
        }
        catch(error) {
            console.log(error);
            res.status(500).json({
                message: "Erro ao recuperar usuários.", "error": error.message
            })
        }
    },

    criar: async (req, res) => {
     
            const {nome, email, senha} = req.body;

            const hashedSenha = await userService.hashPassword(senha)

            const usuario = new Usuario(nome, email, hashedSenha);

        try{
            const resultado = await userService.criarUsuarios(usuario)
            res.status(201).json({
                message: "Usuário criado com sucesso"
            });
        }
        catch(error){
            console.log(error);
            res.status(500).json({
                message: "Erro ao criar um usuario.",
                error: error.message
            });
        };
    },

    deletar: async (req, res) => {
     
            const {id} = req.params;

        try{
            const resultado = await userService.deletarUsuarios(id)
            res.status(200).json({
                message: "Usuário deletado com sucesso"
            });
        }
        catch(error){
            console.log(error);
            res.status(500).json({
                message: "Erro ao deletar um usuario.",
                error: error.message
            });
        };
    },

    atualizar: async (req, res) => {
     
            const {nome, email, senha} = req.body;
            const {id} = req.params

            const usuario = new Usuario(nome, email, senha, id)

        try{
            const resultado = await userService.atualizarUsuarios(usuario)
            res.status(200).json({
                message: "Usuário atualizado com sucesso"
            });
        }
        catch(error){
            console.log(error);
            res.status(500).json({
                message: "Erro ao atualizar um usuario.",
                error: error.message
            });
        };
    }
};

export default userController