function calcularIdade(dataNascimento) {
    const hoje = new Date();
    const nascimento = new Date(dataNascimento);

    let idade = hoje.getFullYear() - nascimento.getFullYear();

    const mes = hoje.getMonth() - nascimento.getMonth();

    if (mes < 0 || (mes === 0 && hoje.getDate() < nascimento.getDate())) {
        idade--;
    }

    return idade;
}


let categoria;

if (idade <= 16) {
    categoria = "Torcedor Mirim";
} else if (idade <= 30) {
    categoria = "Torcedor Novato";
} else {
    categoria = "Torcedor Experiente";
}

console.log("Idade:", idade);
console.log("Categoria:", categoria);

function trocartema() {
    document.body.classList.toggle("dark");
}
