class Jogo {
  constructor() {
    this.jogadorAtual = "X";
    this.tabuleiro = ["", "", "", "", "", "", "", "", ""];
    this.historicoDeJogadas = [];
    this.jogoFinalizado = false;
    this.combinacoesVitoria = [
      [0, 1, 2],
      [3, 4, 5],
      [6, 7, 8],
      [0, 3, 6],
      [1, 4, 7],
      [2, 5, 8],
      [0, 4, 8],
      [2, 4, 6],
    ];
  }

  realizarJogada(indice) {
    if (this.tabuleiro[indice] === "" && !this.jogoFinalizado) {
      this.tabuleiro[indice] = this.jogadorAtual;
      this.historicoDeJogadas.push({
        jogador: this.jogadorAtual,
        posicao: indice,
      });

      const vencedor = this.verificarVencedor();

      if (vencedor) {
        console.log(`O vencedor é ${vencedor}!`);
        this.jogoFinalizado = true;
      } else if (this.verificarEmpate()) {
        console.log("Deu empate!");
        this.jogoFinalizado = true;
      } else {
        this.trocarJogador();
      }
    }
  }

  trocarJogador() {
    this.jogadorAtual = this.jogadorAtual === "X" ? "O" : "X";
  }

  verificarVencedor() {
    for (const combinacao of this.combinacoesVitoria) {
      const [idxA, idxB, idxC] = combinacao;
      const valorA = this.tabuleiro[idxA];
      const valorB = this.tabuleiro[idxB];
      const valorC = this.tabuleiro[idxC];

      if (valorA !== "" && valorA === valorB && valorB === valorC) {
        return valorA;
      }
    }
    return null;
  }

  verificarEmpate() {
    return !this.tabuleiro.includes("");
  }
}

// ===============================================
// CONEXÃO COM O HTML
// ===============================================

const meuJogo = new Jogo();

function jogar(elementoClicado) {
  const indice = elementoClicado.dataset.indice;
  meuJogo.realizarJogada(parseInt(indice));
  atualizarTela();
}

function atualizarTela() {
  const todosOsQuadrados = document.querySelectorAll(".quadrado");
  todosOsQuadrados.forEach((quadrado, indice) => {
    quadrado.textContent = meuJogo.tabuleiro[indice];
  });
  const mensagemTela = document.getElementById("mensagem");
  const vencedor = meuJogo.verificarVencedor();
  const empate = meuJogo.verificarEmpate();
  if (vencedor) {
    mensagemTela.innerHTML = "O vencedor é: " + vencedor;
  } else if (empate) {
    mensagemTela.innerHTML = "O jogo deu empate!";
  } else {
    mensagemTela.innerHTML = "Vez de : " + meuJogo.jogadorAtual;
  }
}

function resetGame() {
  window.location.reload();
}
