// criando Classes

//Class = define oque ela vai criar, a base da criação dela

// camelCase = Usado em variavel, função e objeto
// snake_case = Usado em variavel
// PascalCase = Usado sempre quando for criar uma classe
// kebab-case = Usado em arquivos, pastas.

// Uma variavel não pode começar com um numero

// Nome
// Idade
// Profissão

class Pessoa {
    constructor(nomePessoa, idadePessoa, profissaoPessoa){
        this.nome = nomePessoa
        this.idade = idadePessoa
        this.profissao = profissaoPessoa
    }
    quemSouEu(){
        return `Oi, eu sou o ${this.nome}, tenho ${this.idade} anos e trabalho com ${this.profissao}`
    }
    atualizarProfissao(novaProfissao){

        if(novaProfissao == ""){
            console.log("Por favor informe uma profissão Válida!")
            return false
        }
        this.profissao = novaProfissao
    }

    atualizarEndereco(lougradouro, nCasa){

        if(lougradouro != "" && nCasa >= 0){
            this.lougradouro = lougradouro
            this.nCasa = nCasa
        } else {
            console.log("Endereço não corresponde, por favor revise ")
        }
    }
    imprimirEndereco(){
        return `Endereço: ${this.lougradouro} \nNumero da Casa: ${this.nCasa}`
    }
    // agora, vcs vão criar o metodo para imprimir o endereço!
}

let pessoa1 = new Pessoa("João Pedro", 23, "Assistente de TI")
let pessoa2 = new Pessoa("Guto", 30, "Programador")

console.log(pessoa1.quemSouEu())

pessoa1.profissao = "Programador"
console.log(pessoa1.quemSouEu())

pessoa1.atualizarEndereco("Rua do céu", 777)
console.log(pessoa1.imprimirEndereco())
