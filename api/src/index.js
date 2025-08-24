const express = require("express");
const app = express();
const port = 3000;

app.get("/", (_, res) => {
  res.json({ mensagem: "Bem-vindo à minha API!" });
});

app.get("/sobre", (_, res) => {
  res.json({ autor: "Sirval", versao: "1.0.0" });
});

let produtos = [
  { id: 1, nome: "Teclado Mecânico", preco: 450.0 },
  { id: 2, nome: "Mouse Gamer", preco: 200.0 },
  { id: 3, nome: "Monitor Ultra-wide", preco: 1800.0 },
];

let nextProductId = 4;

app.get("/produtos", (_, res) => {
  res.json(produtos);
});

app.post("/produtos", (req, res) => {
  const novoProduto = {
    id: nextProductId++,
    nome: req.body.nome,
    preco: req.body.preco,
  };

  produtos.push(novoProduto);
  res.status(201).json(novoProduto);
});

app.delete("/produtos/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const produtoInicial = produtos.length;

  produtos = produtos.filter((produto) => produto.id !== id);

  if (produtos.length < produtoInicial) {
    res.status(200).json({ mensagem: "Produto removido com sucesso." });
  } else {
    res.status(404).json({ mensagem: "Produto não encontrado." });
  }
});

const contatos = [
  { id: 1, nome: "João Silva", telefone: "11987654321" },
  { id: 2, nome: "Maria Souza", telefone: "21912345678" },
  { id: 3, nome: "Pedro Alvares", telefone: "31998765432" },
  { id: 4, nome: "Ana Maria", telefone: "41911223344" },
];

app.get("/contatos", (req, res) => {
  const nomeBusca = req.query.nome;

  if (nomeBusca) {
    const contatosFiltrados = contatos.filter((contato) =>
      contato.nome.toLowerCase().includes(nomeBusca.toLowerCase())
    );
    res.json(contatosFiltrados);
  } else {
    res.json(contatos);
  }
});

app.use(express.json());

let tarefas = [
  { id: 1, descricao: "Fazer compras", concluida: false },
  { id: 2, descricao: "Estudar Node.js", concluida: true },
];

let nextId = 3;
app.get("/tarefas", (req, res) => {
  res.json(tarefas);
});

app.get("/tarefas/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const tarefa = tarefas.find((t) => t.id === id);

  if (tarefa) {
    res.json(tarefa);
  } else {
    res.status(404).json({ mensagem: "Tarefa não encontrada." });
  }
});

app.post("/tarefas", (req, res) => {
  const novaTarefa = {
    id: nextId++,
    descricao: req.body.descricao,
    concluida: false,
  };
  tarefas.push(novaTarefa);
  res.status(201).json(novaTarefa);
});

app.put("/tarefas/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const tarefa = tarefas.find((t) => t.id === id);

  if (tarefa) {
    if (req.body.descricao !== undefined) {
      tarefa.descricao = req.body.descricao;
    }
    if (req.body.concluida !== undefined) {
      tarefa.concluida = req.body.concluida;
    }
    res.json(tarefa);
  } else {
    res.status(404).json({ mensagem: "Tarefa não encontrada." });
  }
});
app.delete("/tarefas/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const numeroInicialDeTarefas = tarefas.length;

  tarefas = tarefas.filter((t) => t.id !== id);

  if (tarefas.length < numeroInicialDeTarefas) {
    res.json({ mensagem: "Tarefa removida com sucesso." });
  } else {
    res.status(404).json({ mensagem: "Tarefa não encontrada." });
  }
});

app.listen(port, () => {
  console.log(`Servidor rodando em http://localhost:${port}`);
});
