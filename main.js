// let carro = {
//     nome: "Audi A3",
//     tipo: "Sportback",
//     motor: "2.0 Turbo",
//     potencia: "190cv",
//     preco: "R$95.000,00",
//     apresentacao: function () {
//         return `Dados do Carro \nNome: ${this.nome} \nTipo: ${this.tipo} \nMotorização: ${this.motor} \nPotencia: ${this.potencia} \nPreço: ${this.preco}`
//     }
// }

// console.log(carro.apresentacao())

let glock = {
    nome: "Glock 19",
    modelo: "G19 Gen4",
    peso: "850g Carregada",
    capacidade: "15 Disparos",
    calibre: "9mm Luger",
    disparo: "Safe Action(Sem Trava Manual Externa)",
    apresentacao1: function () {
        return `Dados da Arma \nNome: ${this.nome} \nModelo: ${this.modelo} \nPeso: ${this.peso} \nCapacidade: ${this.capacidade} \nCalibre: ${this.calibre} \nModo de Disparo: ${this.disparo}`
    }
}

console.log(glock.apresentacao1())