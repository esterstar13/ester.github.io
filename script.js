// ===== Criar estrelas no fundo =====
function criarEstrelas(qtd) {
    for (let i = 0; i < qtd; i++) {
      const estrela = document.createElement("span");
      estrela.classList.add("estrela");
  
      // Posição aleatória na tela
      estrela.style.left = Math.random() * window.innerWidth + "px";
      estrela.style.top = Math.random() * window.innerHeight + "px";
  
      // Tamanho e duração da animação aleatórios
      const size = Math.random() * 3 + 2 + "px";
      estrela.style.width = size;
      estrela.style.height = size;
  
      estrela.style.animationDuration = Math.random() * 3 + 2 + "s";
  
      document.body.appendChild(estrela);
  
      // Remover estrela depois de um tempo
      setTimeout(() => {
        estrela.remove();
      }, 5000);
    }
  }
  
  // Chama quando entra no site
  window.addEventListener("load", () => {
    setInterval(() => criarEstrelas(5), 500); // cria 5 estrelas a cada 0.5s
  });
  