// Pega os elementos (campos) do formulário
function getInputs(){
    return {
        nome: document.getElementById('nome'),
        email: document.getElementById('email'),
        data_nascimento: document.getElementById('data_nascimento'),
        jogador_favorito: document.getElementById('jogador_favorito'),
        pais: document.getElementById('pais'),
        senha: document.getElementById('senha')
    };
}

// Extrai e limpa os valores digitados nos campos
function getValores({nome, email, senha}){
    return {
        nome: nome.value.trim(),
        email: email.value.trim(),
        data_nascimento: data_nascimento.value.trim(),
        jogador_favorito: jogador_favorito.value.trim(),
        pais: pais.value.trim(),
        senha: senha.value.trim()
    };
}

// Envia o novo usuário para o backend e vai para a página de resultado
async function cadastrar(){
    const inputs = getInputs();
    const dados = getValores(inputs);

    await fetch('/api/usuarios', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(dados)
    });

    window.location.href = './../pages/resultado.html';
}

// Busca todos os usuários no backend e mostra na tela
async function mostrarResultado(){
    const resultadoDiv = document.getElementById('exibir_resultado');
    const resposta = await fetch('/api/usuarios');
    const usuarios = await resposta.json();

    if (usuarios.length === 0) {
        resultadoDiv.innerHTML = '<p>Nenhum usuário cadastrado ainda.</p>';
        return;
    }

    let html = '<table><thead><tr><th>ID</th><th>Nome</th><th>Email</th><th>Senha</th></tr></thead><tbody>';
    for (const u of usuarios) {
        html += `<tr><td>${u.id}</td><td>${u.nome}</td><td>${u.email}</td><td>${u.senha}</td></tr>`;
    }
    html += '</tbody></table>';

    resultadoDiv.innerHTML = html;
}

document.addEventListener('DOMContentLoaded', function() {
    // Página do formulário (index.html)
    const btnEnviar = document.getElementById('btnEnviar');
    if (btnEnviar) {
        btnEnviar.addEventListener('click', function(event) {
            event.preventDefault();
            cadastrar();
        });
    }

    // Página de resultado (resultado.html)
    if (document.getElementById('exibir_resultado')) {
        mostrarResultado();
    }
}); 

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

let idade = calcularIdade("2005-05-15"); // Substitua pela data de nascimento real
let categoria = "";

if (idade <= 16) {
    categoria = "Torcedor Mirim";
} else if (idade <= 30) {
    categoria = "Torcedor Novato";
} else if (idade <= 50) {
    categoria = "Torcedor Experiente";
}

console.log("Idade:", idade);
console.log("Categoria:", categoria);

function trocartema() {
    document.body.classList.toggle("dark");
}
