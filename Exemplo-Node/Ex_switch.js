import Promptsync from "prompt-sync"
const prompt = Promptsync()

// ESTRUTURA DE ESCOLHA
let opcao = Number(prompt('Atendimento ao Cliente:\nDigite uma opção: 1-Consulta 2-Exame 3-Agendamento 4-Atendente:\n'))
switch(opcao){
    case 1:
        console.log('Faça a marcação da sua consulta!')
        break
    case 2:
        console.log('Marque seu exame!')
        break
    case 3:
        console.log('Visualize seus agendamentos!')
        break
    case 4:
        console.log('Fale com um atendente!')
        break
    default:
        console.log('Número invalido!')
}