# SIGEE – Sistema Integrado de Gestão da Educação Especial

Este é um projeto de um Sistema Integrado de Gestão para a Educação Especial, desenvolvido com Next.js e Firebase.

## Funcionalidades Implementadas

### 1. Dashboard Principal
- **Visão Geral:** Apresenta KPIs (Key Performance Indicators) como total de estudantes atendidos, profissionais ativos, planos em andamento e relatórios gerados.
- **Acessos Rápidos:** Links diretos para as principais funcionalidades do sistema.
- **Proposição de Caso com IA:** Atalho para iniciar um novo processo de estudo de caso assistido por Inteligência Artificial.

### 2. Proposição de Caso (Assistido por IA)
- **Coleta de Informações:** Formulário estruturado com perguntas guiadas para coletar dados sobre o estudante, a escola e a família.
- **Geração por IA:** Utiliza um modelo de linguagem para analisar as informações e gerar sugestões de "Ações Sugeridas" e "Partes Relevantes" para o caso.
- **Resultado Imediato:** Exibe a proposta gerada pela IA diretamente na tela após o preenchimento.

### 3. Gestão de Cadastros
- **Estudantes:**
  - Listagem completa de estudantes com status (Ativo/Inativo).
  - Formulário para cadastro de novos estudantes, incluindo dados pessoais, filiação, endereço, diagnóstico, necessidades, histórico e upload de laudo médico.
- **Profissionais:**
  - Listagem de profissionais com cargo e status.
  - Formulário para cadastro de novos profissionais com opção de upload de foto ou captura via webcam.

### 4. Gestão de Planos Pedagógicos
- **Listagem Centralizada:** Visualização de todos os planos (PAEE, PEI, Plano Inclusivo) com status (Em Andamento, Concluído, Em Revisão).
- **Criação de Planos:** Formulários detalhados e organizados em abas para a criação de:
  - Plano de Atendimento Educacional Especializado (PAEE).
  - Plano de Ensino Individualizado (PEI).
  - Plano Inclusivo baseado no Desenho Universal para a Aprendizagem (DUA).

### 5. Rotina e Registro de Atividades
- **Agenda de Atendimentos:**
  - Calendário interativo para visualizar e agendar atendimentos.
  - Modal para criação de novos agendamentos com seleção de estudante, horário e tipo de atendimento.
  - Exibição dos atendimentos do dia selecionado.
- **Outras Seções:** Estrutura criada para Frequência, Relatórios Individuais, Visitas Técnicas e Acompanhamento.

### 6. Comunicação e Colaboração
- **Mural de Avisos (Estilo Yammer):**
  - Feed de publicações para comunicados e informes.
  - Criação de publicações em formato de texto, mídia (upload de imagem) ou enquete.
  - Interação com posts através de "Curtir" e "Comentários".
- **Chat Interno (Estilo Discord/Slack):**
  - Layout com lista de canais e mensagens diretas.
  - Área de visualização de mensagens por conversa selecionada.
  - Campo para envio de novas mensagens.
- **Materiais Pedagógicos:**
  - Repositório centralizado dividido em "Biblioteca Digital", "Repositório de Relatórios" e "Formulários Digitais".
  - Suporte para upload de arquivos (para download) e cadastro de links externos.
  - Modal para cadastro de novos materiais pela equipe.
- **Notificações:**
  - Sistema de alertas em pop-up (toasts) para ações importantes como novas publicações, cadastro de materiais e agendamentos.

### 7. Relatórios e Indicadores
- **Dashboard de Dados:** Página com gráficos e indicadores visuais sobre:
  - Quantitativo de apoios por escola.
  - Evolução de objetivos de planos AEE ao longo do tempo.

### 8. Configurações e Acessos
- **Gestão de Usuários:**
  - Listagem de todos os usuários do sistema com seus perfis e status.
  - Formulário para criação de novos usuários com atribuição de nome, email, senha e perfil de acesso.
  - Sistema de permissões baseado em contexto (React Context) para futuras validações.
