const miniaturas = document.querySelectorAll(".miniaturas img");
const videoDestaque = document.getElementById("video-destaque");
const source = videoDestaque.querySelector("source");

miniaturas.forEach(miniatura => {
  miniatura.addEventListener("click", () => {
    const novoVideo = miniatura.getAttribute("data-video");

    // Atualiza o src do vídeo principal
    source.setAttribute("src", novoVideo);
    videoDestaque.load();   // recarrega o vídeo
    videoDestaque.play();   // inicia automaticamente

    // Destaque visual na miniatura clicada
    miniaturas.forEach(m => m.classList.remove("ativo"));
    miniatura.classList.add("ativo");
  });
});