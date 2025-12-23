# 🏗️ Estrutura do Projeto

## 📁 Visão Geral

```
pdf-to-md/
├── 📄 Arquivos de Configuração
│   ├── package.json              # Dependências e scripts
│   ├── tsconfig.json             # Configuração TypeScript
│   ├── nest-cli.json             # Configuração NestJS
│   ├── .eslintrc.js              # Regras de lint
│   ├── .prettierrc               # Formatação de código
│   ├── .editorconfig             # Configuração do editor
│   └── .gitignore                # Arquivos ignorados pelo Git
│
├── 📚 Documentação
│   ├── README.md                 # Documentação principal
│   ├── QUICKSTART.md             # Guia rápido de início
│   ├── EXAMPLES.md               # Exemplos de uso
│   ├── CONTRIBUTING.md           # Guia de contribuição
│   └── PROJECT_STRUCTURE.md      # Este arquivo
│
├── 🚀 Scripts
│   └── start.sh                  # Script de inicialização rápida
│
├── 🎨 Frontend (public/)
│   ├── index.html                # Interface web
│   └── app.js                    # Lógica do frontend
│
└── 🔧 Backend (src/)
    ├── main.ts                   # Ponto de entrada
    ├── app.module.ts             # Módulo principal
    └── pdf/                      # Módulo de PDF
        ├── pdf.module.ts         # Configuração do módulo
        ├── pdf.controller.ts     # Rotas da API
        ├── pdf.controller.spec.ts
        ├── models/
        │   └── converted-pdf.dto.ts    # Tipos e interfaces
        └── services/
            ├── pdf.service.ts                    # Processamento de PDF
            ├── pdf.service.spec.ts
            ├── markdown-converter.service.ts     # Conversão Markdown
            └── markdown-converter.service.spec.ts
```

## 🎯 Responsabilidades dos Arquivos

### 📄 Configuração

#### `package.json`
- Define dependências do projeto
- Scripts de build, start, test
- Metadados do projeto

#### `tsconfig.json`
- Configurações do compilador TypeScript
- Opções de tipo e módulos
- Diretórios de saída

#### `nest-cli.json`
- Configurações específicas do NestJS
- Opções de build e geração

### 🎨 Frontend

#### `public/index.html`
- Interface do usuário
- Estrutura HTML
- Estilos TailwindCSS
- Área de upload drag & drop
- Visualização de resultados

#### `public/app.js`
- Lógica de interação
- Upload de arquivos
- Chamadas à API
- Renderização de Markdown
- Gerenciamento de estado

### 🔧 Backend

#### `src/main.ts`
```typescript
// Inicialização da aplicação
// Configuração de CORS
// Definição de porta
```

#### `src/app.module.ts`
```typescript
// Módulo raiz
// Importação de módulos
// Configuração de arquivos estáticos
```

#### `src/pdf/pdf.module.ts`
```typescript
// Módulo de PDF
// Registro de controllers
// Registro de services
```

#### `src/pdf/pdf.controller.ts`
```typescript
// Rotas da API
// GET /api/pdf/test - Health check
// POST /api/pdf/convert - Conversão de PDF
// Validação de arquivos
// Upload com Multer
```

#### `src/pdf/services/pdf.service.ts`
```typescript
// Leitura de arquivos PDF
// Extração de texto e metadados
// Coordenação da conversão
// Limpeza de arquivos temporários
```

#### `src/pdf/services/markdown-converter.service.ts`
```typescript
// Conversão de texto para Markdown
// Detecção de estrutura (títulos, listas)
// Formatação inline (negrito, links)
// Geração de frontmatter
// Processamento de código
```

#### `src/pdf/models/converted-pdf.dto.ts`
```typescript
// Interfaces e tipos
// ConvertedPdfDto
// PdfMetadata
```

## 🔄 Fluxo de Dados

```
┌─────────────┐
│   Browser   │
│  (Frontend) │
└──────┬──────┘
       │ 1. Upload PDF
       ▼
┌─────────────────┐
│  PdfController  │
│   (API Layer)   │
└────────┬────────┘
         │ 2. Valida arquivo
         ▼
┌─────────────────┐
│   PdfService    │
│ (Business Logic)│
└────────┬────────┘
         │ 3. Extrai texto
         ▼
┌──────────────────────┐
│ MarkdownConverter    │
│ (Conversion Logic)   │
└──────────┬───────────┘
           │ 4. Converte para MD
           ▼
┌─────────────────┐
│  Response JSON  │
│   - markdown    │
│   - metadata    │
│   - pageCount   │
└────────┬────────┘
         │ 5. Retorna resultado
         ▼
┌─────────────┐
│   Browser   │
│  (Preview)  │
└─────────────┘
```

## 🧩 Módulos e Dependências

### Dependências Principais

```
NestJS Core
    ├── @nestjs/common
    ├── @nestjs/core
    └── @nestjs/platform-express

PDF Processing
    └── pdf-parse

Markdown Conversion
    ├── turndown
    └── turndown-plugin-gfm

File Upload
    └── multer

Utilities
    ├── reflect-metadata
    └── rxjs
```

### Dependências de Desenvolvimento

```
TypeScript
    ├── typescript
    ├── ts-node
    └── ts-loader

Testing
    ├── jest
    ├── ts-jest
    └── @nestjs/testing

Linting
    ├── eslint
    ├── @typescript-eslint/parser
    └── @typescript-eslint/eslint-plugin

Types
    ├── @types/node
    ├── @types/express
    ├── @types/multer
    ├── @types/pdf-parse
    └── @types/turndown
```

## 🎨 Padrões de Design Utilizados

### 1. **Module Pattern** (NestJS)
- Organização em módulos independentes
- Injeção de dependências
- Separação de responsabilidades

### 2. **Service Layer Pattern**
- Lógica de negócio nos services
- Controllers apenas para roteamento
- Testabilidade facilitada

### 3. **DTO Pattern**
- Objetos de transferência de dados
- Validação de entrada/saída
- Type safety

### 4. **Strategy Pattern**
- Diferentes estratégias de conversão
- Detecção de padrões no texto
- Formatação condicional

### 5. **Single Responsibility Principle**
- Cada classe/função tem um propósito único
- Fácil manutenção
- Código limpo

## 📊 Métricas do Projeto

### Tamanho do Código

```
Backend TypeScript:  ~500 linhas
Frontend JavaScript: ~300 linhas
Testes:             ~200 linhas
Documentação:       ~1500 linhas
Total:              ~2500 linhas
```

### Arquivos

```
Código fonte:     12 arquivos
Testes:           3 arquivos
Configuração:     7 arquivos
Documentação:     5 arquivos
Total:            27 arquivos
```

## 🔐 Segurança

### Validações Implementadas

1. **Tipo de arquivo**: Apenas PDFs são aceitos
2. **Tamanho**: Limite de 10MB
3. **CORS**: Configurado para aceitar requisições
4. **Upload**: Arquivos temporários são limpos após uso
5. **Erros**: Tratamento adequado de exceções

## 🚀 Performance

### Otimizações

1. **Streaming**: Leitura de arquivos em chunks
2. **Cleanup**: Remoção automática de arquivos temporários
3. **Async/Await**: Operações não bloqueantes
4. **Caching**: Possibilidade de adicionar cache no futuro

## 🧪 Testes

### Cobertura de Testes

```
Controllers:  ✅ Testados
Services:     ✅ Testados
Conversão:    ✅ Testada
Integração:   ⚠️  Parcial
E2E:          ❌ A implementar
```

### Tipos de Testes

1. **Unit Tests**: Testes de unidade para services
2. **Controller Tests**: Testes de rotas
3. **Integration Tests**: Testes de integração (futuro)
4. **E2E Tests**: Testes end-to-end (futuro)

## 📈 Roadmap

### Versão 1.0 (Atual)
- ✅ Conversão básica de PDF para Markdown
- ✅ Interface web
- ✅ API REST
- ✅ Documentação completa

### Versão 1.1 (Próxima)
- [ ] OCR para PDFs escaneados
- [ ] Extração de imagens
- [ ] Melhor suporte a tabelas
- [ ] Múltiplos arquivos

### Versão 2.0 (Futuro)
- [ ] Autenticação
- [ ] Histórico de conversões
- [ ] API completa
- [ ] Temas customizáveis

## 🛠️ Manutenção

### Tarefas Regulares

1. **Atualizar dependências**: `npm update`
2. **Executar testes**: `npm test`
3. **Verificar lint**: `npm run lint`
4. **Revisar segurança**: `npm audit`

### Monitoramento

- Logs de erro
- Performance de conversão
- Uso de memória
- Tamanho de arquivos processados

---

**Última atualização**: Dezembro 2024

