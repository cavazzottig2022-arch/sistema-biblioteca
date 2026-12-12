class Usuarios {

    #id;
    #nome;
    #email;
    #senha;

    constructor(nome, email, senha, id = null){
        this.#nome = nome;
        this.#email = email;
        this.#senha = senha;
        this.#id = id;
    };

    //Getters

    get id(){
        return this.#id;
    };

    get nome(){
        return this.#nome;
    };

    get email(){
        return this.#senha;
    };

    get senha(){
        return this.#senha;
    };

    //Setters

    set nome(newNome){
        this.#nome = newNome;
    };

    set email(newEmail){
        this.#email = newEmail;
    };

    set senha(newSenha){
        this.#password = newSenha;
    };
};

export default Usuarios;