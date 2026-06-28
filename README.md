# AutoApply Project - Assistente Pessoal de Carreira com IA

O **AutoApply Project** é um assistente pessoal de carreira com IA projetado para automatizar e otimizar candidaturas de emprego. O sistema otimiza perfis de carreira, monitora múltiplas plataformas de emprego nacionais (Brasil) e internacionais, e realiza candidaturas automatizadas e personalizadas usando modelos de linguagem de ponta (Claude/GPT) e automação robusta de navegador.

---

## 🚀 Arquitetura e Stack Tecnológica

O projeto adota uma arquitetura de microsserviços/monorepo dividida da seguinte forma:

* **Backend:** Python + FastAPI (API assíncrona, JWT auth, integração com LLMs).
* **Workers:** Celery + Redis para processamento de tarefas de longa duração em segundo plano (como execução de scrapers e processamento de PDFs com IA).
* **Banco de Dados:** PostgreSQL para dados relacionais (usuários, perfis, candidaturas, histórico).
* **Automação (Scrapers):** Playwright com `playwright-stealth` para interações seguras e sem detecção em portais de emprego.
* **Frontend Web:** React + Vite (Vanilla CSS moderno com variáveis e design premium).
* **Frontend Mobile:** React Native + Expo (aplicativo mobile multiplataforma).

---

## 📂 Estrutura do Projeto

```
autoapply/
├── backend/                  # API FastAPI e Celery Workers
├── scrapers/                 # Módulos de automação de navegadores (Playwright)
├── frontend-web/             # Interface de usuário Web (React + Vite)
├── frontend-mobile/          # Aplicativo móvel (React Native + Expo)
└── docker-compose.yml        # Orquestração local de infraestrutura
```

---

## 🛠️ Como Iniciar o Projeto

### 1. Pré-requisitos
* **Docker e Docker Compose** instalados na sua máquina.
* **Node.js** (v18+) e **Python** (3.10+).

### 2. Rodando a Infraestrutura Local (PostgreSQL & Redis)
Para iniciar o banco de dados e o cache/fila de mensagens:
```bash
docker-compose up -d postgres redis
```

### 3. Rodando o Backend FastAPI
Navegue até a pasta `backend/`:
```bash
cd backend
# Crie e ative o ambiente virtual
python -m venv venv
source venv/bin/activate  # No Windows: venv\Scripts\activate

# Instale as dependências
pip install -r requirements.txt

# Execute o servidor de desenvolvimento
uvicorn app.main:app --reload --port 8000
```
A documentação da API estará disponível em `http://localhost:8000/docs`.

### 4. Rodando o Frontend Web
Navegue até a pasta `frontend-web/`:
```bash
cd frontend-web
npm install
npm run dev
```
O painel web estará disponível no endereço impresso no terminal (geralmente `http://localhost:5173`).

### 5. Rodando o Frontend Mobile
Navegue até a pasta `frontend-mobile/`:
```bash
cd frontend-mobile
npm install
npx expo start
```
Use o aplicativo **Expo Go** no celular ou um emulador para testar.

---

## 🤖 Módulo de Scrapers
Os scrapers utilizam **Playwright** com **Stealth**. Para rodar um teste local de busca de vagas:
```bash
cd scrapers
python -m venv venv
source venv/bin/activate
pip install -r requirements.txt
playwright install
python src/linkedin.py
```
