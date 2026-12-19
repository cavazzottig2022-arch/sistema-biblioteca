class Emprestimo {

    #id;
    #id_cliente;
    #id_livro;
    dt_retirada;
    dt_devolucao;

    constructor(id_cliente = null, id_livro = null, dt_retirada, dt_devolucao, id = null){
        this.#id = id;
        this.#id_cliente = id_cliente;
        this.#id_livro = id_livro;
        this.dt_devolucao = dt_devolucao;
        this.dt_retirada = dt_retirada;
    };

    get id(){
        return this.#id;
    };

    get id_cliente(){
        return this.#id_cliente;
    };

    get id_livro(){
        return this.#id_livro;
    };

    get dt_retirada(){
        return this.dt_retirada;
    };
    get dt_devolucao(){
        return this.dt_devolucao;
    };

};

export default Emprestimo;