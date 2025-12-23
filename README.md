# PDF to Markdown Converter 📄➡️📝

Conversor de PDF para Markdown que preserva a formatação original do documento.

## 🚀 Características

- ✅ Conversão de PDF para Markdown
- ✅ **Upload múltiplo** - Converta até 10 PDFs de uma vez! 🆕
- ✅ Preservação de formatação (títulos, listas, negrito, etc.)
- ✅ Extração de metadados do PDF
- ✅ Interface web moderna e intuitiva
- ✅ Drag & Drop para upload de arquivos
- ✅ Preview do Markdown gerado
- ✅ Download individual ou em lote 🆕
- ✅ Navegação entre múltiplos resultados 🆕
- ✅ Cópia para área de transferência
- ✅ Suporte a arquivos de até 10MB cada

## 🛠️ Tecnologias Utilizadas

### Backend
- **NestJS** - Framework Node.js
- **TypeScript** - Linguagem de programação
- **pdf-parse** - Extração de conteúdo de PDFs
- **turndown** - Conversão HTML para Markdown
- **multer** - Upload de arquivos

### Frontend
- **HTML5** - Estrutura
- **TailwindCSS** - Estilização
- **Vanilla JavaScript** - Interatividade
- **Font Awesome** - Ícones

## 📋 Pré-requisitos

- Node.js (versão 18 ou superior)
- npm ou yarn

## 🔧 Instalação

1. Clone o repositório ou navegue até a pasta do projeto:

```bash
cd pdf-to-md
```

2. Instale as dependências:

```bash
npm install
```

3. Crie a pasta de uploads:

```bash
mkdir uploads
```

## ▶️ Como Usar

### Modo Desenvolvimento

```bash
npm run start:dev
```

O servidor estará disponível em `http://localhost:3001`

### Modo Produção

1. Build do projeto:

```bash
npm run build
```

2. Inicie o servidor:

```bash
npm run start:prod
```

## 📖 Como Funciona

1. **Upload**: Faça upload de um ou múltiplos PDFs através da interface web (drag & drop ou seleção de arquivos)

2. **Conversão**: O backend processa os PDFs e extrai:
   - Texto completo
   - Metadados (título, autor, data, etc.)
   - Estrutura do documento

3. **Formatação**: O conversor identifica e preserva:
   - Títulos (H1, H2, H3)
   - Listas (numeradas e não numeradas)
   - Texto em negrito
   - Blocos de código
   - Links e emails
   - Parágrafos

4. **Resultado**: Visualize o Markdown gerado em dois modos:
   - **Preview**: Visualização renderizada
   - **Markdown**: Código Markdown bruto

5. **Export**: Copie para área de transferência, faça download individual ou baixe todos os arquivos de uma vez

## 🎯 Estrutura do Projeto

```
pdf-to-md/
├── src/
│   ├── main.ts                 # Ponto de entrada da aplicação
│   ├── app.module.ts           # Módulo principal
│   └── pdf/
│       ├── pdf.module.ts       # Módulo de PDF
│       ├── pdf.controller.ts   # Controller de rotas
│       ├── models/
│       │   └── converted-pdf.dto.ts  # DTOs
│       └── services/
│           ├── pdf.service.ts              # Serviço de processamento
│           └── markdown-converter.service.ts  # Conversor Markdown
├── public/
│   ├── index.html              # Interface web
│   └── app.js                  # Lógica do frontend
├── uploads/                    # Pasta temporária para uploads
├── package.json
├── tsconfig.json
└── README.md
```

## 🔌 API Endpoints

### GET `/api/pdf/test`
Verifica se a API está funcionando.

**Resposta:**
```json
{
  "status": "ok",
  "message": "PDF Converter API está funcionando!"
}
```

### POST `/api/pdf/convert`
Converte um arquivo PDF para Markdown.

**Request:**
- Content-Type: `multipart/form-data`
- Body: `file` (arquivo PDF)

**Resposta:**
```json
{
  "markdown": "# Título\n\nConteúdo...",
  "fileName": "documento.md",
  "pageCount": 5,
  "metadata": {
    "title": "Título do Documento",
    "author": "Autor",
    "subject": "Assunto",
    "creator": "Criador",
    "producer": "Produtor",
    "creationDate": "2024-01-01",
    "modificationDate": "2024-01-02"
  }
}
```

### POST `/api/pdf/convert-multiple` 🆕
Converte múltiplos arquivos PDF para Markdown de uma vez.

**Request:**
- Content-Type: `multipart/form-data`
- Body: `files` (múltiplos arquivos PDF, máximo 10)

**Resposta:**
```json
[
  {
    "markdown": "# Título 1\n\nConteúdo...",
    "fileName": "documento1.md",
    "pageCount": 5,
    "metadata": { ... }
  },
  {
    "markdown": "# Título 2\n\nConteúdo...",
    "fileName": "documento2.md",
    "pageCount": 3,
    "metadata": { ... }
  }
]
```

## 🎨 Recursos de Formatação

O conversor detecta e converte automaticamente:

- **Títulos**: Linhas em maiúsculas ou com características de título
- **Listas**: Marcadores (-, *, •) e listas numeradas
- **Negrito**: Palavras em MAIÚSCULAS
- **Código**: Blocos com indentação ou caracteres especiais
- **Links**: URLs são convertidos para formato Markdown
- **Emails**: Endereços de email são convertidos para links mailto

## ⚙️ Configurações

### Tamanho Máximo de Arquivo

Por padrão, o limite é 10MB. Para alterar, edite `src/pdf/pdf.controller.ts`:

```typescript
limits: {
  fileSize: 10 * 1024 * 1024, // 10MB
}
```

### Porta do Servidor

Por padrão, o servidor roda na porta 3001. Para alterar, defina a variável de ambiente `PORT`:

```bash
PORT=3000 npm run start:dev
```

## 🧪 Testes

Execute os testes:

```bash
npm test
```

Com coverage:

```bash
npm run test:cov
```

## 🐛 Solução de Problemas

### Erro: "Apenas arquivos PDF são permitidos"
- Certifique-se de que o arquivo tem extensão .pdf
- Verifique se o arquivo não está corrompido

### Erro: "O arquivo é muito grande"
- O tamanho máximo é 10MB
- Tente comprimir o PDF antes do upload

### Erro na conversão
- Alguns PDFs com proteção ou criptografia podem não ser suportados
- PDFs escaneados (imagens) podem ter resultado limitado

## 📝 Limitações Conhecidas

- PDFs escaneados (apenas imagens) têm suporte limitado (não há OCR)
- Tabelas complexas podem não ser convertidas perfeitamente
- Imagens incorporadas não são extraídas (apenas referências)
- Formatações muito específicas podem ser simplificadas

## 🤝 Contribuindo

Contribuições são bem-vindas! Sinta-se à vontade para:

1. Fazer fork do projeto
2. Criar uma branch para sua feature (`git checkout -b feature/MinhaFeature`)
3. Commit suas mudanças (`git commit -m 'Adiciona MinhaFeature'`)
4. Push para a branch (`git push origin feature/MinhaFeature`)
5. Abrir um Pull Request

## 📄 Licença

Este projeto é de código aberto e está disponível sob a licença MIT.

## 👨‍💻 Autor

Desenvolvido com ❤️ para facilitar a conversão de PDFs para Markdown.

## 🔮 Próximas Features

- [x] ~~Suporte a múltiplos arquivos~~ ✅ **Implementado!**
- [ ] Suporte a OCR para PDFs escaneados
- [ ] Extração de imagens
- [ ] Conversão de tabelas complexas
- [ ] Download em formato ZIP
- [ ] API REST completa
- [ ] Autenticação e histórico de conversões
- [ ] Temas customizáveis na interface

---

**Nota**: Este conversor funciona melhor com PDFs que contêm texto selecionável. PDFs escaneados (apenas imagens) podem ter resultados limitados.

