class Autor {
    #id
    #nome

    constructor(nome, id = null){

        this.nome = nome;
        this.#id = id;
    }

    get id(){
        return this.#id;
    }

};

export default Autor