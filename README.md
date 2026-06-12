# CodeHelper

Projeto desenvolvido no **DevClub** para criar um assistente de código com backend em Node.js e banco PostgreSQL, orquestrados via Docker.

## 🚀 Sprint 1 - Concluída
- Backend em **Node.js/Express** rodando na porta `5000`.
- Rota `POST /api/ask` respondendo em JSON.
- Banco de dados **PostgreSQL** rodando em container na porta `5432`.
- Orquestração completa via **Docker Compose**.

### ✅ Teste da API
Exemplo de requisição usando `curl`:
curl -X POST http://localhost:5000/api/ask \
  -H "Content-Type: application/json" \
  -d '{"question":"me mostra html"}'

Resposta esperada:
{"answer":"<h1>Olá Mundo!</h1>"}

📦 Como rodar o projeto
Na raiz do projeto:

docker-compose up --build
Isso vai subir:

backend → Node.js na porta 5000

db → PostgreSQL na porta 5432

Para rodar em segundo plano:

docker-compose up -d
Para encerrar:

docker-compose down
🗂️ Estrutura

```
CodeHelper/
 ├── backend/        # Código do servidor Node.js
 │   ├── src/        # Rotas e lógica
 │   ├── package.json
 │   └── Dockerfile
 ├── docker-compose.yml
 └── README.md
 ```

🔜 Próximos passos
Sprint 2: Criar frontend em React com chat e editor de código.

Sprint 3: Persistência de dados no banco.

Sprint 4: Deploy com Supabase (DB) e Vercel (frontend).
