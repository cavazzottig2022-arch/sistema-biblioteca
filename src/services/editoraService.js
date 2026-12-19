import editoraRepository from "../repositories/editoraRepository.js";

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
                throw new Error("Erro ao atualizar editora");
        }
    }
}

export default editoraService