---
name: autoapply-architect
description: Ativa quando há decisões de arquitetura, criação de novos módulos ou integrações no AutoApply.
---

# AutoApply Architect Skill

Esta skill é ativada quando são tomadas decisões de arquitetura, planejamento de novos módulos ou integrações no projeto AutoApply.

## Diretrizes de Arquitetura

Ao projetar novos componentes ou alterar a arquitetura existente, você deve seguir estritamente estas três regras fundamentais:

### 1. Design para Anti-Detecção (Anti-Detection First)
* Toda automação ou scraper deve ser isolado em seu próprio módulo (`scrapers/`).
* O backend e outros serviços não devem interagir diretamente com as plataformas de emprego sem passar pela camada de abstração do scraper.
* Certifique-se de que os agentes de scraping utilizem técnicas de evasão de impressões digitais digitais (stealth), rotação de IP (se necessário) e cabeçalhos realistas.

### 2. Privacidade e Conformidade de Dados
* Informações pessoais (currículos, CPF, RG, histórico profissional) devem ser tratadas com o mais alto nível de privacidade.
* Dados sensíveis devem ser armazenados de forma criptografada no banco de dados e nunca devem ser expostos em logs de execução ou payloads de erro da API.
* Siga as melhores práticas da LGPD (Lei Geral de Proteção de Dados) no Brasil e GDPR internacionalmente.

### 3. Escalabilidade e Assincronismo
* Qualquer tarefa que leve mais de 2 segundos (ex: scraping de vagas, envio de candidaturas, otimização de perfil via LLM) **deve** ser processada de forma assíncrona usando a fila de tarefas (Celery + Redis).
* O backend (FastAPI) deve apenas enfileirar a tarefa e retornar imediatamente um identificador de status para o cliente.
* O banco de dados deve utilizar conexões assíncronas (`asyncpg`) para evitar bloqueios de E/S.
