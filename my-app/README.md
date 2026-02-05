# BiblioCRUD — Sistema de Gestão de Biblioteca Pessoal

**Nome técnico:** **BiblioCRUD** (Biblioteca CRUD — Create, Read, Update, Delete)

## Descrição do sistema

O **BiblioCRUD** é uma aplicação web de página única (SPA) para gestão de uma biblioteca pessoal de livros. Permite cadastrar livros (título e autor), marcar status de leitura (Lido / Não lido), filtrar a lista e remover itens. Os dados são persistidos em um backend REST (API externa) e a interface usa atualizações otimistas com rollback em caso de falha.

### Funcionalidades principais

- **Cadastro de livros:** formulário para adicionar título, autor e status inicial (Lido ou Não lido).
- **Listagem com filtros:** visualização por “Todos”, “Lidos” ou “Não lidos”, com contadores em cada filtro.
- **Alteração de status:** alternar entre Lido e Não lido por livro.
- **Exclusão:** remoção de livros da lista e do backend.
- **Persistência:** integração com API REST (CRUD) para criar, listar, atualizar e deletar registros.
- **Feedback de erros:** mensagens de alerta e reversão da UI quando operações de rede falham.

### Stack técnica

- **Frontend:** React 19, TypeScript, Vite 7
- **HTTP:** Axios
- **Backend:** API REST (crudcrud.com) para persistência

### Estrutura do projeto

- `App.tsx` — estado global, chamadas à API, filtros e modal da biblioteca
- `BookForm` — formulário de cadastro de livro
- `BookList` / `BookItem` — listagem e ações por item (status, delete)
- `tipos/Book.ts` — tipo `Book` (title, author, status, _id)

---

# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```
