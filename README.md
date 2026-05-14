# AML DataPlatform

> Plataforma governada de pipelines de dados para Prevenção à Lavagem de Dinheiro (PLD/AML)

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-6-3178C6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)
![Dexie](https://img.shields.io/badge/Dexie.js-4-FF6B6B)

---

## Visão Geral

O **AML DataPlatform** é um produto interno para equipes de dados que constroem e operam pipelines Spark voltados à detecção de lavagem de dinheiro. Ele centraliza em uma única interface:

- a **criação e organização** de projetos de pipeline com seus jobs PySpark;
- a **seleção de datasets** do catálogo de dados corporativo;
- a **aplicação de regras AML** referenciadas por regulamentações como BACEN, FATF e OFAC;
- a **visibilidade operacional** de eventos, métricas e processos pendentes de aprovação.

A plataforma parte do princípio de que pipelines de AML exigem rastreabilidade e governança em cada etapa do ciclo de vida — do estudo exploratório até a promoção para produção.

---

## Propósito

Equipes de dados que trabalham com AML enfrentam três problemas recorrentes:

1. **Fragmentação**: código em repositórios isolados, regras em planilhas, datasets mal documentados.
2. **Falta de governança**: quem aprovou a promoção para produção? Quais regras regulatórias estão cobertas?
3. **Dificuldade de colaboração**: cientistas, engenheiros e governadores operam em silos, sem visão compartilhada do estado dos pipelines.

O AML DataPlatform resolve isso fornecendo uma interface unificada onde cada papel da equipe enxerga o que precisa, com um fluxo de trabalho que impõe rastreabilidade sem adicionar burocracia desnecessária.

---

## Funcionalidades

### Implementadas

| Funcionalidade | Descrição |
|---|---|
| **Dashboard** | Visão consolidada com métricas de pipelines, eventos recentes, processos pendentes de aprovação e atalhos para as principais ações |
| **Filtro por conta AWS** | Seletor global no topo da aplicação que filtra todos os painéis para uma conta AWS específica |
| **Listagem de Projetos** | Tabela com busca por nome/descrição, filtro de status, ordenação por data de criação, exibindo conta AWS e taxa de sucesso |
| **Criação de Projeto** | Formulário simples: nome, descrição e conta AWS consumidora. Persiste no banco de dados local |
| **Criação de Jobs** | Interface dividida com grafo de fluxo ao vivo à esquerda e formulário à direita. Campos: nome, descrição, código PySpark, datasets de entrada e regras de negócio AML |
| **Grafo do Pipeline** | Visualização em tempo real dos jobs inseridos em um projeto, com nós de datasets, jobs e placeholder do próximo job |
| **Catálogo de Datasets** | 6 datasets de referência (transações, clientes, contas, contrapartes, sanções, PEPs) com esquema de colunas, domínio, formato e rowcount |
| **Inventário de Regras AML** | 12 regras cobrindo monitoramento de transações, triagem de clientes, sanções (OFAC/BACEN), PEPs, análise de redes e geração de relatórios regulatórios |
| **Autenticação SSO** | Suporte a AWS IAM Identity Center, Microsoft Azure AD e Okta via OIDC/PKCE (stub em desenvolvimento) |
| **Troca de Personas (Dev)** | Seletor de personas mock na tela de login para simular diferentes papéis sem autenticação real |
| **Persistência local** | Banco de dados IndexedDB via Dexie.js. Dados persistem entre recarregamentos de página. Seed automático na primeira inicialização |

### Planejadas (roadmap)

| Funcionalidade | Status |
|---|---|
| Catálogo de Dados (página dedicada) | Em breve |
| Inventário de Regras (página dedicada) | Em breve |
| Promoção de Pipelines (workflow de aprovação) | Em breve |
| Monitoramento avançado | Em breve |
| Administração (usuários, grupos, contas) | Em breve |
| Integração com API real (substituição do mock) | Planejado |

---

## Arquitetura

```
data-plataform/
├── frontend/                    # SPA React 18 + TypeScript + Vite
│   └── src/
│       ├── schemas/             # Zod schemas — fonte de verdade dos tipos (SDD)
│       ├── services/
│       │   ├── db.ts            # Definição do banco Dexie (IndexedDB)
│       │   ├── db-seed.ts       # Seed automático na primeira inicialização
│       │   ├── auth.service.ts  # Serviço de autenticação SSO (stub + mock)
│       │   └── mock/            # Dados mock para desenvolvimento
│       ├── hooks/               # useAuth, useAccountFilter
│       ├── components/
│       │   ├── ui/              # Badge, AccountSelector
│       │   ├── layout/          # AppLayout, sidebar
│       │   ├── dashboard/       # GlobalEvents, PipelineEvents, MetricsPanel, PendingProcesses, FeatureTree
│       │   └── jobs/            # PipelineGraph
│       ├── pages/               # LandingPage, LoginPage, DashboardPage, ProjectsListPage,
│       │                        # ProjectCreatePage, JobCreatePage
│       └── router/              # AppRouter, ProtectedRoute
└── README.md
```

**Banco de Dados — Dexie.js (IndexedDB)**

Todas as tabelas vivem no browser. Na primeira inicialização, o seed popula os dados de referência a partir dos mocks.

| Tabela | Tipo de dado | Descrição |
|---|---|---|
| `projects` | Leitura/Escrita | Projetos criados pelos usuários |
| `jobs` | Leitura/Escrita | Jobs PySpark dentro de cada projeto |
| `awsAccounts` | Referência | Contas AWS disponíveis |
| `datasets` | Referência | Catálogo de datasets |
| `businessRules` | Referência | Inventário de regras AML |
| `pipelineMetrics` | Telemetria | Métricas de execução de pipelines |
| `pipelineEvents` | Telemetria | Eventos de execução |
| `globalEvents` | Telemetria | Eventos da plataforma |
| `pendingProcesses` | Telemetria | Fila de aprovações |

---

## Personas e Matriz de Capacidades

O produto é projetado para sete papéis distintos. Cada persona tem acesso diferenciado às funcionalidades da plataforma.

### Descrição das Personas

| Persona | Papel | Departamento | Responsabilidade |
|---|---|---|---|
| **Data Engineer** | Construção e operação de pipelines | Data & Analytics | Escreve código PySpark, define transformações, cria e mantém projetos e jobs em produção |
| **Data Analyst** | Análise e consumo de dados | Financial Intelligence | Explora datasets e métricas para gerar insights de AML, sem responsabilidade sobre infraestrutura |
| **Data Scientist** | Modelagem e experimentação | Data & Analytics | Desenvolve modelos de detecção em ambientes de estudo, escreve código experimental |
| **Data Architect** | Design de soluções de dados | Enterprise Architecture | Define padrões de datasets, revisa esquemas, aprova promoções arquiteturais |
| **Data Governor** | Governança e conformidade | Data Governance Office | Valida cobertura de regras regulatórias, aprova promoções, audita pipelines |
| **Data Curator** | Qualidade e catalogação | Data Governance Office | Mantém o catálogo de dados atualizado, define contratos de dados, garante qualidade |
| **Platform Admin** | Gestão da plataforma | Platform Engineering | Gerencia contas AWS, usuários, permissões e configurações globais da plataforma |

### Matriz de Capacidades

> **✅ Disponível** · **🔜 Planejado** · **—** Sem acesso

| Capacidade | Data Engineer | Data Analyst | Data Scientist | Data Architect | Data Governor | Data Curator | Platform Admin |
|---|:---:|:---:|:---:|:---:|:---:|:---:|:---:|
| Acessar Dashboard | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| Filtrar por conta AWS | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| Listar Projetos | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| Criar Projeto | ✅ | — | ✅ | ✅ | — | — | ✅ |
| Adicionar Jobs (PySpark) | ✅ | — | ✅ | ✅ | — | — | ✅ |
| Selecionar Datasets e Regras | ✅ | — | ✅ | ✅ | — | — | ✅ |
| Catálogo de Dados | 🔜 | 🔜 | 🔜 | 🔜 | 🔜 | 🔜 | 🔜 |
| Inventário de Regras AML | 🔜 | 🔜 | — | 🔜 | 🔜 | 🔜 | 🔜 |
| Promoção de Pipelines | 🔜 | — | — | 🔜 | 🔜 | — | 🔜 |
| Monitoramento Avançado | 🔜 | 🔜 | 🔜 | 🔜 | 🔜 | — | 🔜 |
| Administração | — | — | — | — | — | — | 🔜 |

---

## Uso Local

### Pré-requisitos

- **Node.js** ≥ 18
- **pnpm** (gerenciador de pacotes do projeto)

```bash
# Instalar pnpm globalmente (caso não tenha)
npm install -g pnpm

# Alternativa: executar via npx sem instalação global
npx pnpm <comando>
```

### Instalação

```bash
# Clonar o repositório
git clone <repo-url>
cd data-plataform/frontend

# Instalar dependências
pnpm install
```

### Servidor de desenvolvimento

```bash
cd frontend
pnpm dev
```

A aplicação estará disponível em [http://localhost:5173](http://localhost:5173).

Na primeira execução, o banco de dados local (IndexedDB) é populado automaticamente com dados de demonstração — projetos, datasets, regras AML, métricas e eventos.

### Build para produção

```bash
cd frontend
pnpm build
```

O artefato estático é gerado em `frontend/dist/`. Para inspecionar localmente:

```bash
pnpm preview
```

### Verificação de tipos

```bash
cd frontend
pnpm exec tsc --noEmit
```

---

## Autenticação em Desenvolvimento

O sistema de autenticação SSO está implementado como stub. Na tela de login há duas formas de acesso:

### 1. Via SSO (stub)

Clique em qualquer provedor (AWS, Azure AD, Okta). Após ~1 segundo, a sessão é criada com o usuário padrão **Ana Silva** (Data Engineer + Data Architect) e o navegador redireciona para o Dashboard.

### 2. Via Mock Personas *(recomendado para desenvolvimento)*

Na tela de login, clique em **"Development — Mock Personas"** para expandir o painel e selecione a persona desejada. O login é instantâneo — sem credenciais.

| Persona | E-mail | Papel(is) |
|---|---|---|
| Ana Silva | ana.silva@company.com | Data Engineer, Data Architect |
| Carlos Mendes | carlos.mendes@company.com | Data Analyst |
| Beatriz Costa | beatriz.costa@company.com | Data Scientist |
| Felipe Rocha | felipe.rocha@company.com | Data Governor |
| Juliana Lima | juliana.lima@company.com | Data Curator |
| Ricardo Oliveira | ricardo.oliveira@company.com | Data Architect |
| Sofia Martins | sofia.martins@company.com | Platform Admin |

Para **trocar de persona** sem fazer logout completo: clique no ícone ↺ na barra lateral (ao lado do botão de sign-out) para ir diretamente ao seletor de personas.

---

## Dados de Demonstração

O seed inicial carrega:

- **3 contas AWS**: `aml-consumer-lab`, `aml-consumer-staging` (consumer), `aml-producer-prod` (producer)
- **7 projetos**: cobrindo triagem de transações, risco KYC, análise de redes, monitoramento de PEPs e geração de relatórios CTR
- **6 datasets**: `transactions_raw`, `customers_master`, `accounts_positions`, `sanctions_list`, `pep_registry`, `counterparties_network`
- **12 regras AML**: categorias cobrindo monitoramento de transações, triagem de clientes, sanções (OFAC/BACEN), PEPs, análise de redes, detecção de fraude e relatórios regulatórios

Para **resetar o banco de dados** (remover todos os dados e reiniciar o seed):

1. Abra o DevTools do navegador (`F12`)
2. Vá em **Application → Storage → IndexedDB → AMLDataPlatform**
3. Clique em **"Delete database"**
4. Recarregue a página

---

## Stack Tecnológica

| Camada | Tecnologia |
|---|---|
| UI | React 19 + TypeScript 6 |
| Build | Vite 8 |
| Estilização | Tailwind CSS 4 |
| Schemas / Validação | Zod 4 |
| Banco de Dados | Dexie.js 4 (IndexedDB) |
| Roteamento | React Router 7 |
| Data Fetching | TanStack Query 5 |
| Ícones | Lucide React |
| Datas | date-fns |

---

## Metodologia de Desenvolvimento

O projeto segue **Schema-Driven Development (SDD)**: todo novo domínio começa com um schema Zod em `src/schemas/`, do qual os tipos TypeScript são inferidos. Isso garante que validação, tipos e dados mock se mantenham sincronizados por definição.

```
Schema Zod  →  Tipo TypeScript (z.infer)  →  Tabela Dexie  →  Componente React
```
