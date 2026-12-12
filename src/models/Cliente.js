class Cliente{
    #id;
    #cpf;
    nome;
    #telefone;

    constructor(nome, cpf, telefone, id = null){
        this.nome = nome;
        this.#cpf = cpf;
        this.#telefone = telefone;
        this.#id = id;

    }

    get cpf(){
        return this.#cpf;
    }

    get telefone(){
        return this.#telefone;
    }

    get id(){
        return this.#id;
    }

    set telefone(newTelefone){
        this.#telefone = newTelefone;
    }

    set cpf(newCpf){
        this.#cpf = newCpf;
    } 
}

export default Cliente