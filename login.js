// Seleciona o formulário de login
const formLogin = document.getElementById("form-login");

formLogin.addEventListener("submit", function (evento) {
    evento.preventDefault(); // Impede que a página recarregue sozinha

    // Aqui você poderia pegar os valores de e-mail e senha para validar:
    const email = document.getElementById("email").value.trim();
    const senha = document.getElementById("senha").value.trim();

    // Validação básica de exemplo (pode ser ajustada para sua regra)
    if (email === "" || senha === "") {
        alert("Por favor, preencha todos os campos!");
        return;
    }

    // Se estiver tudo ok, redireciona para a página principal (BeliCash)
    // Certifique-se de que o nome do arquivo principal seja index.html
    window.location.href = "inicio.html";
});