import Promptsync from "prompt-sync"
const prompt = Promptsync()

console.log('Iniciando node.js...')

console.log('teste')

let nome = "Fernanda"
let sobrenome = "Oliveira"

console.log('Olá,' , nome, ' ', sobrenome)

let num1 = 10
let num2 = 20
console.log('Soma: ', num1+num2)
console.log(`Soma: ${num1 + num2}`)

num1 = Number(prompt('Digite um número: '))
num1 = Number(prompt('Digite um número: '))

let mult = num1 * num2
console.log('Multiplicação: ', mult)

if(mult > 100){
    console.log('Resultado maior que 100')
}else{
    console.log('Resultado menor que 100')
}

nome = prompt('Digite seu nome: ')
if(nome === 'Fernanda'){
 console.log('Login liberado!')
}else{
    console.log('Login incorreto!')
}

