# Pasta: backend

## Propósito
Esta pasta contém a **API REST assíncrona** desenvolvida com **FastAPI** e os **Workers** configurados com **Celery + Redis**. Ela gerencia a lógica de negócio principal do **AutoApply**, incluindo:

- Autenticação e autorização de usuários (JWT).
- Gerenciamento de perfis e currículos de candidatos.
- Integração com modelos de IA (Claude/GPT) para otimização de currículo e respostas personalizadas.
- Enfileiramento e acompanhamento de tarefas assíncronas de longa duração (como execução de scrapers).
- Conexão e migrações do banco de dados relacional PostgreSQL.
