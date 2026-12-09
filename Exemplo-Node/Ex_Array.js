import Promptsync from "prompt-sync"
const prompt = Promptsync()

//let nome = prompt('Digite seu nome: ')
//console.log("Nome: ",)

let turma = []
for(let i = 0; i<9; i++){
turma [i] = prompt('Digite seu nome: ')
}
console.log("Turma: ", turma)

turma[1] ='Z'
console.log("Turma: ", turma)
turma.push('X') // push adicionar valor no final do array
turma.unshift('M') //unshift adiciona vallr no inicio do array
console.log("Turma: ", turma)
console.log('Quantidade de elementos no array: ', turma.length)
turma.pop() 
// pop: retirar valor do final do array
turma.shift() 
//shift: retirar valor do início do array 
console.log("Turma: ", turma.toString()) 
//toString: converte os valores do array em texto
console.log("Laura: ", turma.includes('Laura')) 
console.log("A: ", turma.includes('a'))
// Includes verificar se o valor passado está dentro do array
console.log("Gisele: ", turma.indexOf('Gisele'))
console.log("Gisele: ", turma.indexOf('g'))
// IndexOf: retorna a posição do elemnto passado quando encontra, ou -1 quando não encontra //
// */: para permitir quebra de linha
console.log("Turma ao contrário: ", turma.reverse())
// inverte a ordem do array de trás pra frente
let texto = 'Programação é bom demais!'
console.log('Array novo: ', texto.split(' '))

