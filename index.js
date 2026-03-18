const Prisma = require('./models/Prisma')
const Piramide = require('./models/Piramide')
const rl = require('readline-sync')

let opcao = 0 // 0 => significa continua e  outro valor e 0 => significa fim do programa

// o programa continua rodando enquato defirente de 'sim' = 's'
do {
    console.log('=====================================')
    console.log(` 1 - Cálculo do Prisma Triangular `)
    console.log(` 2 - Cálculo da Pirâmide Triangular `)
    console.log(` 0 - Sair do Programa `)
    console.log('===================================== \n')
    opcao = Number(rl.question('Qual a sua escolha: '))

    switch (opcao) {
        case 1: 
            let lado = Number(rl.question('Digite o Valor do lado do Prisma '))
            console.log(lado)
            let altura = Number(rl.question('Digite o Valor do altura do Prisma '))
            console.log(altura)
            
            let prisma = new Prisma(lado, altura)
            
            let areaBase = prisma.areaBase()
            let areaLateral = prisma.areaLateral()
            let areaTotalpri = prisma.areaTotalpri()
            let VolumePri = prisma.VolumePri()
            
            
            console.log(`A área da base é: ${areaBase.toFixed(3)} m²`)
            console.log(`A área lateral do Prisma é: ${areaLateral.toFixed(3)} m²`)
            console.log(`A área Total do Prisma é: ${areaTotalpri.toFixed(3)} m²`)
            console.log(`O volume do Prisma é: ${VolumePri.toFixed(3)} m³`)
        break
        case 2:
            let aresta = Number(rl.question('Digite o Valor do aresta da Piramide '))
            console.log(aresta)
            let apotema = Number(rl.question('Digite o Valor do Apotema da Piramide '))
            console.log(apotema)
            let alturaPir = Number(rl.question('Digite o Valor da Altura da Piramide '))
            console.log(alturaPir)


            let piramide = new Piramide(aresta, apotema, alturaPir)
            
            let areaBasePir = piramide.areaBase()
            let areaLateralPir = piramide.areaLateral()
            let areaTotalPir = piramide.areaTotalPiramide()
            let VolumePir = piramide.volumePiramide()
            
            
            console.log(`A área da base da Pirâmide é: ${areaBasePir.toFixed(3)} m²`)
            console.log(`A área lateral da Pirâmide é: ${areaLateralPir.toFixed(3)} m²`)
            console.log(`A área Total da Pirâmide é: ${areaTotalPir.toFixed(3)} m²`)
            console.log(`O volume da Pirâmide é: ${VolumePir.toFixed(3)} m³`)
        break
//  default:
//  console.log('Opção Inválida! Digite Novamente!')
    }
} while (opcao !== 0)

    console.log('Saindo do Sistema...')
