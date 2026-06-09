# 🎓 Cadastro de Alunos

Aplicação React + Vite que consome uma API fake com JSON Server para listagem e cadastro de alunos, com dashboard de estatísticas em tempo real.

---

## 👨‍💻 Autores

| Nome | 
|------|
| Lucas Cassiano |
| Murilo do Carmo |

---

## 📦 Tecnologias utilizadas

- React 18
- Vite
- JSON Server
- CSS puro (sem bibliotecas externas)

---

## 🚀 Como rodar o projeto

### 1. Instale as dependências

```bash
npm install
```

### 2. Inicie o JSON Server (API fake) — Terminal 1

```bash
npm run server
```

A API ficará disponível em: `http://localhost:3001/alunos`

### 3. Inicie o React — Terminal 2

```bash
npm run dev
```

Acesse a aplicação em: `http://localhost:5173`

> ⚠️ Os dois servidores precisam estar rodando ao mesmo tempo.  
> `http://localhost:3001` é apenas a API (JSON puro), a interface visual fica em `http://localhost:5173`.

---

## 📋 Funcionalidades

- **Dashboard** com cards de estatísticas em tempo real:
  - Total de alunos
  - Alunos por turno (Manhã, Tarde, Noite, Integral)
  - Cursos distintos cadastrados
- **Listagem** de alunos consumida via `fetch` + `useEffect`
- **Formulário de cadastro** em modal com 6 campos obrigatórios:
  - Nome completo
  - E-mail
  - Matrícula
  - Data de nascimento
  - Curso
  - Turno
- Cadastro via requisição **POST**
- Atualização automática da lista e do dashboard após cadastro
- Validação de campos com feedback visual (verde/vermelho)
- Fechar modal com botão ✕, clique fora ou tecla `ESC`

---

## 📁 Estrutura do projeto

```
cadastro-alunos/
├── db.json                  # Banco de dados fake (JSON Server)
├── index.html
├── package.json
├── vite.config.js
├── README.md
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── App.css
    ├── index.css
    └── components/
        ├── Dashboard.jsx        # Cards de estatísticas
        ├── Dashboard.css
        ├── Modal.jsx            # Modal de cadastro
        ├── Modal.css
        ├── FormularioAluno.jsx  # Formulário com validação
        ├── FormularioAluno.css
        ├── ListaAlunos.jsx      # Lista os cards
        ├── ListaAlunos.css
        ├── CardAluno.jsx        # Card visual de cada aluno
        └── CardAluno.css
```

---

## ✅ Requisitos atendidos

- [x] Projeto criado com React + Vite
- [x] Arquivo `db.json` configurado para simular uma API
- [x] JSON Server funcionando localmente
- [x] Listagem de dados consumidos da API com `fetch`
- [x] Uso de `useState` e `useEffect`
- [x] Formulário com 6 campos (mínimo exigido: 3)
- [x] Todos os campos marcados como obrigatórios
- [x] Cadastro de novos registros usando requisição POST
- [x] Atualização da lista após o cadastro
- [x] Interface organizada, responsiva e de fácil entendimento
