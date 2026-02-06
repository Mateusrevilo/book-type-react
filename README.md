# BiblioCRUD — Sistema de Gestão de Biblioteca Pessoal

**Nome técnico:** **BiblioCRUD** (Biblioteca CRUD — Create, Read, Update, Delete)

Aplicação web SPA para gerenciar uma biblioteca pessoal: cadastrar livros, marcar status de leitura (Lido / Não lido), filtrar a lista e excluir itens. Dados persistidos via API REST com interface com atualizações otimistas e rollback em caso de falha.

---

## Funcionalidades

| Recurso | Descrição |
|--------|------------|
| **Cadastro** | Adicionar livro com título, autor e status (Lido ou Não lido) |
| **Listagem** | Ver todos os livros com filtros: Todos, Lidos, Não lidos (com contadores) |
| **Status** | Alternar entre Lido e Não lido por livro |
| **Exclusão** | Remover livro da lista e do backend |
| **Persistência** | CRUD via API REST (dados salvos no servidor) |
| **Erros** | Mensagem de alerta e reversão da tela se a operação falhar |

---

## Stack

- **React 19** + **TypeScript**
- **Vite 7** (build e dev server)
- **Axios** (requisições HTTP)
- **API:** [crudcrud.com](https://crudcrud.com) (backend REST)

---

## Pré-requisitos

- [Node.js](https://nodejs.org/) (recomendado LTS)
- npm (já incluso no Node)

---

## Como rodar

### Instalar dependências

```bash
npm install
```

### Desenvolvimento

```bash
npm run dev
```

Abre em `http://localhost:5173` (ou outra porta indicada no terminal).

### Build para produção

```bash
npm run build
```

Saída em `dist/`.

### Preview do build

```bash
npm run preview
```

### Lint

```bash
npm run lint
```

---

## Estrutura do projeto

```
src/
├── App.tsx              # Estado global, API, filtros e modal da biblioteca
├── App.css
├── main.tsx
├── index.css
├── components/
│   ├── BookForm.tsx     # Formulário de cadastro (título, autor, status)
│   ├── BookList.tsx     # Lista de livros com filtro aplicado
│   └── BookItem.tsx     # Item da lista (exibir, inverter status, excluir)
└── tipos/
    └── Book.ts          # Tipo Book (title, author, status, _id?)
```

### Modelo de dados (Book)

| Campo   | Tipo   | Descrição                    |
|--------|--------|------------------------------|
| `_id`  | string | ID no backend (opcional no cadastro) |
| `title` | string | Título do livro             |
| `author` | string | Autor                       |
| `status` | `"Lido" \| "Não lido"` | Status de leitura |

---

## Uso da API

O app usa uma URL base de API definida em `App.tsx`. Para apontar para outro backend, altere a constante `API` nesse arquivo. O endpoint deve suportar:

- `GET /` — listar livros
- `POST /` — criar livro (body: `{ title, author, status }`)
- `PUT /:id` — atualizar livro
- `DELETE /:id` — remover livro

Respostas de criação/atualização devem incluir o campo `_id` no objeto retornado.

---

## Licença

Projeto de estudo. Uso livre.
