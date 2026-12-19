DROP DATABASE IF EXISTS projetofinal;
CREATE DATABASE projetofinal;
USE projetofinal;

CREATE TABLE autores (
	id INT PRIMARY KEY AUTO_INCREMENT,
    nome VARCHAR(50) NOT NULL
);
CREATE TABLE editoras (
	id INT PRIMARY KEY AUTO_INCREMENT,
    nome VARCHAR(50) NOT NULL,
    cnpj CHAR(15) NOT NULL
);
CREATE TABLE livros (
	id INT PRIMARY KEY AUTO_INCREMENT,
    titulo VARCHAR(100) NOT NULL,
    ano_de_publicacao VARCHAR(16) NOT NULL,
    isbn VARCHAR(15) NOT NULL,
    quantidade INT,
    id_autores INT,
    id_editoras INT,
    
	FOREIGN KEY (id_autores) REFERENCES autores(id),
    FOREIGN KEY (id_editoras) REFERENCES editoras(id)
    );
CREATE TABLE usuarios (
	id INT PRIMARY KEY AUTO_INCREMENT,
    nome VARCHAR(100) NOT NULL,
    email VARCHAR(150) NOT NULL,
    senha VARCHAR(200) NOT NULL
);
CREATE TABLE clientes (
	id INT PRIMARY KEY AUTO_INCREMENT,
	cpf CHAR(15) NOT NULL,
    nome VARCHAR(100) NOT NULL,
    telefone VARCHAR(200) NOT NULL
);
CREATE TABLE emprestimos (
	id INT PRIMARY KEY AUTO_INCREMENT,
    id_clientes INT,
    id_livros INT,
    dt_retirada DATE NOT NULL,
    dt_devolucao DATE NOT NULL,

    FOREIGN KEY (id_livros) REFERENCES livros(id),
	FOREIGN KEY (id_clientes) REFERENCES clientes(id)
);    
