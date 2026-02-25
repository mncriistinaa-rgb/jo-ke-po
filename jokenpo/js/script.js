// Lista com as opções do jogo
const opcoes = ['pedra', 'papel', 'tesoura']
 
// Guarda o que o jogador escolheu
let escolha = ''
 
// Guarda os pontos do jogador
let pontosJogador = 0
 
// Guarda os pontos do computador
let pontosComputador = 0
 
// Regras do jogo:
// cada opção vence a opção indicada
const regras = {
    pedra: 'tesoura',
    papel: 'pedra',
    tesoura: 'papel'
}
 
// Função que sorteia um número
function gerarNumeroAleatorio() {
    // Gera um número aleatório para escolher pedra, papel ou tesoura
    return Math.floor(Math.random() * opcoes.length)
}
 
// Função que volta o visual dos botões ao normal
function resetarFiltros() {
    // Passa por cada opção do jogo
    opcoes.forEach(opcao => {
        // Pega o botão pelo nome da opção
        const botao = document.querySelector(`#${opcao}`)
 
        // Deixa o botão com brilho normal
        botao.style.filter = 'brightness(100%)'
    })
}
// Função que configura o que acontece com os botões
function configurarEventosBotoes() {
 
    // Para cada opção do jogo
    opcoes.forEach(opcao => {
 
        // Pega o botão da tela
        const botao = document.querySelector(`#${opcao}`)
 
        // Quando o mouse passa em cima do botão
        botao.addEventListener('mouseover', () => {
 
            // Aplica uma animação
            botao.classList.add('a-jello-horizontal')
        })
 
        // Quando o mouse sai do botão
        botao.addEventListener('mouseout', () => {
 
            // Remove a animação
            botao.classList.remove('a-jello-horizontal')
        })
 
        // Quando o jogador clica no botão
        botao.addEventListener('click', () => {
 
            // Remove o destaque dos outros botões
            resetarFiltros()
 
            // Escurece o botão clicado
            botao.style.filter = 'brightness(50%)'
 
            // Guarda a escolha do jogador
            escolha = opcao
 
            // Mostra no console o que foi escolhido
            console.log('Jogador escolheu:', opcao)
        })
    })
}
// Função que faz o computador jogar
function jogarComputador() {
 
    // Sorteia uma opção para o computador
    const numeroAleatorio = gerarNumeroAleatorio()
    const escolhaComputador = opcoes[numeroAleatorio]
 
    // Mostra no console a escolha do computador
    console.log('Computador escolheu:', escolhaComputador)
 
    // Pega o botão do computador na tela
    const botaoComputador = document.querySelector(`#${escolhaComputador}-pc`)
 
    // Destaca a escolha do computador
    botaoComputador.style.filter = 'brightness(100%)'
    botaoComputador.classList.add('a-jello-horizontal')
 
    // Se jogador e computador escolheram igual
    if (escolha === escolhaComputador) {
        console.log('Empate')
 
    // Se o jogador venceu
    } else if (regras[escolha] === escolhaComputador) {
        console.log('Você ganhou')
        pontosJogador++
 
    // Se o computador venceu
    } else {
        console.log('Você perdeu')
        pontosComputador++
    }
 
    // Mostra os pontos do jogador na tela
    document.querySelector('#pontos-jogador').innerHTML = pontosJogador
 
    // Mostra os pontos do computador na tela
    document.querySelector('#pontos-maquina').innerHTML = pontosComputador
 
    // Após 3 segundos, remove o destaque do computador
    setTimeout(() => {
        botaoComputador.style.filter = 'brightness(0%)'
        botaoComputador.classList.remove('a-jello-horizontal')
    }, 3000)
}
// Espera a página carregar
document.addEventListener('DOMContentLoaded', () => {
 
    // Ativa os botões do jogo
    configurarEventosBotoes()
 
    // Quando clicar no botão "Jogar", o computador joga
    document.querySelector('button')
        .addEventListener('click', jogarComputador)
})
 