
// Cria uma função chamada generateNumber
// Essa função será executada quando o botão for clicado
function generateNumber() {

    // Procura o elemento que possui a classe "input-min"
    // Pega o valor digitado pelo usuário
    // Math.ceil() arredonda para cima caso exista casa decimal
    const min = Math.ceil(
        document.querySelector(".input-min").value
    );

    // Procura o elemento que possui a classe "input-max"
    // Pega o valor digitado pelo usuário
    // Math.floor() arredonda para baixo caso exista casa decimal
    const max = Math.floor(
        document.querySelector(".input-max").value
    );

    // Verifica se o número mínimo é maior ou igual ao máximo
    if (min >= max) {

        // Exibe uma mensagem de erro
        alert("O valor mínimo deve ser menor que o valor máximo!");

        // Interrompe a execução da função
        return;
    }

    // Gera um número aleatório
    const result = Math.floor(

        // Math.random() gera um número entre 0 e 1
        Math.random()

        // Define o intervalo do sorteio
        * (max - min + 1)

    )

    // Soma o valor mínimo para começar a contagem a partir dele
    + min;

    // Mostra o resultado na tela
    alert(`Número sorteado: ${result}`);


}