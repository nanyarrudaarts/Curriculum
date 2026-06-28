---
name: autoapply-agent-builder
description: Ativa ao criar ou modificar agentes de automação baseados em Playwright para novas plataformas de vagas (LinkedIn, Gupy, Catho, etc.).
---

# AutoApply Agent Builder Skill

Esta skill é ativada sempre que criamos, editamos ou otimizamos robôs de automação de navegador (scrapers/agentes) para interagir com portais de vagas.

## Diretrizes de Automação

### 1. Uso Obrigatório de Stealth
* Todo scraper de navegador deve herdar da classe base `BaseScraper` e utilizar a biblioteca `playwright-stealth` para mascarar o uso de automação.
* Parâmetros como `navigator.webdriver` devem ser forçados para `undefined`.
* Evite utilizar navegadores em modo headless puro se a plataforma possuir sistemas avançados de detecção (ex: Cloudflare, Akamai). Se necessário, utilize configurações adicionais de User-Agent e Viewport realistas.

### 2. Simulação de Comportamento Humano
* Introduza atrasos aleatórios (`random delays`) entre ações de clique, digitação e navegação (ex: entre 500ms e 2000ms).
* Simule a velocidade de digitação humana em campos de texto em vez de inserir o texto instantaneamente.
* Realize rolagens de página suaves (`scroll`) para imitar a leitura do usuário antes de clicar em botões.

### 3. Modo de Revisão Misto (Human-in-the-Loop)
* Antes de enviar qualquer candidatura final (clicar no botão "Enviar Candidatura" ou similar), o agente deve verificar se a candidatura requer revisão humana.
* Se a vaga contiver perguntas discursivas ou testes complexos, salve o estado da candidatura no banco de dados e notifique o usuário para revisão em vez de aplicar automaticamente com respostas genéricas.
