class Livro{
    #id;
    titulo;
    ano_de_publicacao;
    isbn;
    #id_autor;
    #id_editora;
    #qt_disponivel;

    constructor(titulo, ano_de_publicacao, isbn, qt_disponivel, id_autor,
        id_editora, id = null ){
        this.titulo = titulo;
        this.ano_de_publicacao = ano_de_publicacao;
        this.isbn = isbn;
        this.#id_autor = id_autor;
        this.#id_editora = id_editora;
        this.#id = id;
        this.#qt_disponivel = qt_disponivel;

    }

    //getters

    get id(){
        return this.#id
    }

    get id_editora(){
        return this.#id_editora
    }

    get id_autor(){
        return this.#id_autor
    }

    get qt_disponivel(){
        return this.#qt_disponivel
    }

    //setters

    set titulo(newTitulo){
        this.titulo = newTitulo;
    }

    set titulo(newAnoDePublicacao){
        this.ano_de_publicacao = newAnoDePublicacao;
    }

    set isbn(newIsbn){
        this.isbn = newIsbn;
    }

    set qtDisponivel(newQtDisponivel){
        this.#qt_disponivel = newQtDisponivel;
    }
}

export default Livro