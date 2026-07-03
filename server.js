const HTTP = require('node:http');
const FS = require('node:fs');
const PATH = require('node:path');
const { DatabaseSync } = require('node:sqlite');
// Import do JS

const db = new DatabaseSync(PATH.join(__dirname, 'dbargentina.db'));

db.exec(`CREATE TABLE IF NOT EXISTS usuarios (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    nome TEXT NOT NULL,
    email TEXT NOT NULL,
    senha TEXT NOT NULL
)`);

const PORT = 3000;

const servidor = HTTP.createServer(async (req, res) => {

    if (req.url === '/api/usuarios' && req.method === "GET") {

        const usuarios = db
            .prepare('SELECT * FROM usuarios ORDER BY id DESC')
            .all();

        res.writeHead(200, {
            "Content-Type": "application/json"
        });

        res.end(JSON.stringify(usuarios));

        return;
    }
    if (req.url === '/api/usuarios' && req.method === "POST") {
        let body = '';
        for await (const pedaco of req) body += pedaco;
        const dados = JSON.parse(body);
        db.prepare('INSERT INTO usuarios (nome, email, senha) VALUES(?, ?, ?)').run(dados.nome, dados.email, dados.senha);
        res.end('ok')
        return;
    }

    const paginaInicial = req.url === '/' ? './index.html' : req.url;

    if (paginaInicial.endsWith('./css/style.css')) {
        res.setHeaders('Content-Type', 'text/css');
    }

    FS.readFile(PATH.join(__dirname, paginaInicial), (erro, conteudo) => {
        res.end(erro ? "Arquivo não encontrado" : conteudo);
    });
});

servidor.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:3000`);
})

const { databaseSync } = require('node:sqlite');