// Validação do formulário de cadastro
document.addEventListener("DOMContentLoaded", () => {
  const form = document.querySelector("form");

  form.addEventListener("submit", (event) => {
    event.preventDefault(); // evita envio automático

    const nome = document.getElementById("nome").value.trim();
    const email = document.getElementById("email").value.trim();
    const idade = document.getElementById("idade").value.trim();
    const telefone = document.getElementById("telefone").value.trim();
    const nomePet = document.getElementById("nome-pet").value.trim();
    const idadePet = document.getElementById("idade-pet").value.trim();
    const raca = document.getElementById("raca").value.trim();

    if (!nome || !email || !idade || !telefone || !nomePet || !idadePet || !raca) {
      alert("Por favor, preencha todos os campos.");
      return;
    }

    const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!regexEmail.test(email)) {
      alert("Digite um e-mail válido.");
      return;
    }

    if (idade <= 0 || idadePet <= 0) {
      alert("Idade inválida. Digite um número maior que zero.");
      return;
    }

    if (telefone.length < 8) {
      alert("Digite um telefone válido com pelo menos 8 dígitos.");
      return;
    }

    alert("Cadastro realizado com sucesso!");
    form.reset();
  });
});