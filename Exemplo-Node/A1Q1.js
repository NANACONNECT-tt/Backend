import Promptsync from "prompt-sync"
const prompt = Promptsync()

console.log('Responda as perguntas com 1-SIM OU 2-NÃO')

let p1 = Number(prompt('Você telefonou para a vítima?'))
let p2 = Number(prompt('Você esteve no local do crime?'))
let p3 = Number(prompt('Você mora perto da vítima?'))
let p4 = Number(prompt('Você devia a vítima?'))
let p5 = Number(prompt('Você já trabalhou coma vítima?'))

let sim = 0


if(p1 === 1){
    sim = sim + 1
}
if(p2 === 1){
    sim = sim + 1
}
if(p3 === 1){
    sim = sim + 1
}
if(p4 === 1){
    sim = sim + 1
}
if(p5 === 1){
    sim = sim + 1
}
if(sim === 2){
    console.log('Você é SUSPEITO do crime!')
}else if(sim === 3 || sim === 4){
    console.log('Você é CÚMPLICE no crime!')
}else if (sim === 5){
    console.log('Você é CULPADO no crime!')
}else{
    console.log('Você é INOCENTE no crime!')
}
