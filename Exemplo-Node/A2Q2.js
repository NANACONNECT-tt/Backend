import Promptsync from "prompt-sync"
const prompt = Promptsync()
let continuar
let itensPedido = 0
let total = 0
let totalPedido = 0 
do {

    console.log(` ## Cardápio ##
    1- Burguer - R$ 19,50
    2- X-Burguer - R$ 21,50
    3- X-Salada - R$ 23,50
    4- X-Bacon - R$ 24,50
    5- X-Bacon egg - R$ 25,50
    6- X-Tudo - R$ 25,50
    7- Caipira - R$ 22,50
    `)

    let opcao = Number(prompt('Digite de 1 a 7 para escolher seu pedido: '))
    let quantidade = Number(prompt('Digite a quantidade: '))
    switch (opcao) {
        case 1:
            console.log('Pedido: ', quantidade, 'Burguer\nTotal: ', quantidade * 19.50)
            total = quantidade * 19.50
            break
        case 2:
            console.log('Pedido: ', quantidade, 'X-Burguer\nTotal: ', quantidade * 21.50)
            total =  quantidade * 21.50
            break
        case 3:
            console.log('Pedido: ', quantidade, 'X-Salada\nTotal: ', quantidade * 23.50)
            total = quantidade * 23.50
            break
        case 4:
            console.log('Pedido: ', quantidade, 'X-Bacon\nTotal: ', quantidade * 24.50)
            total = quantidade * 24.50
            break
        case 5:
            console.log('Pedido: ', quantidade, 'X-Bacon egg\nTotal: ', quantidade * 25.50)
            total = quantidade * 25.50
            break
        case 6:
            console.log('Pedido: ', quantidade, 'X-Tudo\nTotal: ', quantidade * 25.50)
            total = quantidade * 25.50
            break
        case 7:
            console.log('Pedido:', quantidade, 'Caipira\nTotal: ', quantidade * 22.50)
            total = quantidade * 22.50
            break
        default:
            console.log('Número invalido!')
    }
    totalPedido = totalPedido + total
    itensPedido = itensPedido + quantidade
    continuar = prompt('Deseja continuar S ou N?').toLowerCase()// converte o texto do maiusculo para o minisculo //toUpperCase converter o texto minusculo para o maiusculo
    } while (continuar === 's')
    console.log('## Nota do Pedido## \nQuantidadede de itens: ', itensPedido, '\nTotal do pedido: ', totalPedido)