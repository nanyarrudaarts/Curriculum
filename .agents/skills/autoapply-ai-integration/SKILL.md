---
name: autoapply-ai-integration
description: Ativa ao desenvolver integrações com LLMs (Claude, GPT, etc.), rotinas de análise de currículos ou geração de textos de apresentação personalizados.
---

# AutoApply AI Integration Skill

Esta skill é ativada sempre que o projeto interage com modelos de inteligência artificial para otimização de perfil, extração de dados de currículos ou geração de conteúdo.

## Diretrizes de Integração de IA

### 1. Otimização para ATS (Applicant Tracking Systems)
* As sugestões de otimização de currículo e perfil do LinkedIn devem focar em superar filtros de sistemas ATS (como Gupy, Workday, Taleo).
* Identifique palavras-chave essenciais na descrição da vaga e recomende a inclusão natural dessas palavras nas seções de resumo, competências e experiências do candidato.
* Evite gerar textos excessivamente floreados ou artificiais; priorize clareza, impacto e resultados quantificáveis.

### 2. Personalização Extrema por Vaga
* Cartas de apresentação, e-mails de acompanhamento e respostas a perguntas de candidatura devem ser gerados sob medida para a vaga específica.
* O prompt enviado à IA deve conter: o currículo do usuário, a descrição completa da vaga e o tom de voz desejado.
* Nunca use templates estáticos de resposta gerados por IA; cada candidatura deve ter um toque de escrita único.

### 3. Segurança de Credenciais e Chaves de API
* **Nunca** escreva chaves de API (`API Keys`) diretamente no código (hardcoded).
* Todas as chaves devem ser carregadas estritamente de variáveis de ambiente (`process.env` ou `settings.OPENAI_API_KEY`).
* Monitore o consumo de tokens e implemente limites (rate limiting) para evitar custos excessivos inesperados nas APIs de LLM.
