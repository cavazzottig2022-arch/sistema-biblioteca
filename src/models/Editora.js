class Editora {
    #id;
    nome;
    #cnpj;

    constructor(nome,cnpj, id = null){
        this.nome = nome;
        this.#cnpj = cnpj;
        this.#id = id;
    };

    get nome(){
        return this.nome;
    };
    get id(){
        return this.#id;
    };
    get cnpj(){
        return this.#cnpj;
    };

    set nome(nome){
        this.nome = nome;
    };
    set cnpj(cnpj){
        this.#cnpj = cnpj;
    };
};

export default Editora;