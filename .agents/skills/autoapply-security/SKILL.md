---
name: autoapply-security
description: Ativa ao trabalhar com autenticação de usuários, criptografia, manipulação de senhas, armazenamento de credenciais de plataformas de vagas ou configurações de segurança.
---

# AutoApply Security Skill

Esta skill é ativada sempre que lidamos com autenticação, segurança de dados, armazenamento de chaves/senhas ou manipulação de informações confidenciais de usuários.

## Diretrizes de Segurança

### 1. Criptografia de Dados Sensíveis (Data-at-Rest)
* Senhas de acesso de terceiros (como a senha do LinkedIn ou da Catho do usuário) **devem** ser criptografadas antes de serem salvas no banco de dados.
* Utilize algoritmos de criptografia forte e bidirecional (ex: AES-256-GCM) com chaves de criptografia armazenadas de forma segura fora do banco de dados (variáveis de ambiente).
* Senhas de login do próprio aplicativo AutoApply devem ser armazenadas usando hash seguro e unidirecional (`bcrypt` ou `argon2`), nunca em texto claro ou criptografia reversível.

### 2. Zero Vazamento de Logs (Log Safety)
* **Nunca** registre em logs de sistema (stdout, stderr, arquivos de log) dados pessoais sensíveis, tais como: senhas, CPF, tokens de sessão ativos ou dados de cartão de crédito.
* Implemente filtros ou sanitizadores nos logs do FastAPI e do Celery para remover campos suspeitos antes de gravá-los.

### 3. Configuração via Variáveis de Ambiente
* Todas as portas, conexões de banco de dados, chaves secretas de criptografia, segredos de JWT (`SECRET_KEY`) e URLs de terceiros devem ser definidos exclusivamente via variáveis de ambiente.
* Utilize um arquivo `.env` para desenvolvimento local (que deve ser ignorado no Git) e configure as variáveis diretamente no provedor de nuvem em produção.
