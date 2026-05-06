let numero = Number(prompt("Digite um número para ver a tabuada:"));

if (isNaN(numero)) {
    alert("Insira um número válido");
    
} else {
    let mensagem = `Tabuada do ${numero}`;

    for (let i = 1; i <= 10; i++) {
    mensagem += `${numero} x ${i} = ${numero * i} | `;
    }
   alert(mensagem);
}
