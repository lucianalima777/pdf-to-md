# 🎨 Guia Visual - PDF to Markdown Converter

## 📸 Interface do Usuário

### 1. Tela Inicial

```
┌─────────────────────────────────────────────────────────────┐
│                                                             │
│              📄 PDF to Markdown                             │
│       Converta seus PDFs para Markdown                      │
│              preservando a formatação                       │
│                                                             │
└─────────────────────────────────────────────────────────────┘

┌──────────────────────┐  ┌──────────────────────┐
│  📤 Upload do PDF    │  │  📝 Resultado        │
│                      │  │                      │
│  ┌────────────────┐  │  │  ┌────────────────┐  │
│  │                │  │  │  │                │  │
│  │   ☁️ Arraste   │  │  │  │  O resultado   │  │
│  │   e solte      │  │  │  │  aparecerá     │  │
│  │   seu PDF      │  │  │  │  aqui          │  │
│  │   aqui         │  │  │  │                │  │
│  │                │  │  │  │                │  │
│  │  [Selecionar]  │  │  │  │                │  │
│  │                │  │  │  │                │  │
│  └────────────────┘  │  │  └────────────────┘  │
│                      │  │                      │
│  Tamanho máx: 10MB   │  │                      │
└──────────────────────┘  └──────────────────────┘
```

### 2. Arquivo Selecionado

```
┌──────────────────────┐
│  📤 Upload do PDF    │
│                      │
│  ┌────────────────┐  │
│  │ 📄 documento.pdf│✖│
│  │ 2.5 MB         │  │
│  └────────────────┘  │
│                      │
│  ┌────────────────┐  │
│  │ ▶️ Converter   │  │
│  │ para Markdown  │  │
│  └────────────────┘  │
└──────────────────────┘
```

### 3. Convertendo

```
┌──────────────────────┐
│  📤 Upload do PDF    │
│                      │
│       ⏳             │
│   Convertendo PDF... │
│                      │
└──────────────────────┘
```

### 4. Resultado

```
┌──────────────────────────────────────────┐
│  📝 Resultado        [📋 Copiar] [💾 Download]
│                                          │
│  [👁️ Preview] [💻 Markdown]             │
│  ─────────────────────────────────────   │
│                                          │
│  # Título do Documento                   │
│                                          │
│  ## Introdução                           │
│                                          │
│  Este é o conteúdo do documento...       │
│                                          │
│  - Item 1                                │
│  - Item 2                                │
│  - Item 3                                │
│                                          │
│  ─────────────────────────────────────   │
│                                          │
│  ℹ️ Informações do Documento             │
│  Páginas: 5                              │
│  Título: Documento Exemplo               │
│  Autor: João Silva                       │
└──────────────────────────────────────────┘
```

---

## 🔄 Fluxo de Uso

```
┌─────────┐
│ Início  │
└────┬────┘
     │
     ▼
┌─────────────────┐
│ Selecionar PDF  │ ◄─── Drag & Drop ou Click
└────┬────────────┘
     │
     ▼
┌─────────────────┐
│ Validar Arquivo │ ◄─── Tipo: PDF, Tamanho: < 10MB
└────┬────────────┘
     │
     ├─── ❌ Inválido ──► [Mostrar Erro]
     │
     ▼ ✅ Válido
┌─────────────────┐
│ Clicar Converter│
└────┬────────────┘
     │
     ▼
┌─────────────────┐
│ Upload para API │ ◄─── POST /api/pdf/convert
└────┬────────────┘
     │
     ▼
┌─────────────────┐
│ Processar PDF   │ ◄─── Extrair texto e metadados
└────┬────────────┘
     │
     ▼
┌─────────────────┐
│ Converter MD    │ ◄─── Detectar estrutura e formatar
└────┬────────────┘
     │
     ▼
┌─────────────────┐
│ Mostrar Result. │ ◄─── Preview + Markdown + Metadados
└────┬────────────┘
     │
     ├──► [📋 Copiar] ──► Clipboard
     │
     └──► [💾 Download] ──► Arquivo .md
```

---

## 🏗️ Arquitetura do Sistema

```
┌──────────────────────────────────────────────────────────┐
│                        FRONTEND                          │
│  ┌────────────────────────────────────────────────────┐  │
│  │              index.html (Interface)                │  │
│  │  - Upload Area (Drag & Drop)                       │  │
│  │  - Preview Area                                    │  │
│  │  - Markdown View                                   │  │
│  │  - Actions (Copy, Download)                        │  │
│  └─────────────────────┬──────────────────────────────┘  │
│                        │                                 │
│  ┌─────────────────────▼──────────────────────────────┐  │
│  │              app.js (Lógica)                       │  │
│  │  - File Handling                                   │  │
│  │  - API Calls                                       │  │
│  │  - Markdown Rendering                              │  │
│  │  - UI Updates                                      │  │
│  └─────────────────────┬──────────────────────────────┘  │
└────────────────────────┼──────────────────────────────────┘
                         │
                         │ HTTP Request
                         │ (multipart/form-data)
                         │
┌────────────────────────▼──────────────────────────────────┐
│                        BACKEND                            │
│  ┌────────────────────────────────────────────────────┐  │
│  │           PdfController (API Layer)                │  │
│  │  - POST /api/pdf/convert                           │  │
│  │  - GET /api/pdf/test                               │  │
│  │  - File Validation                                 │  │
│  │  - Error Handling                                  │  │
│  └─────────────────────┬──────────────────────────────┘  │
│                        │                                 │
│  ┌─────────────────────▼──────────────────────────────┐  │
│  │           PdfService (Business Logic)              │  │
│  │  - Read PDF File                                   │  │
│  │  - Extract Text & Metadata                         │  │
│  │  - Coordinate Conversion                           │  │
│  │  - Cleanup Files                                   │  │
│  └─────────────────────┬──────────────────────────────┘  │
│                        │                                 │
│  ┌─────────────────────▼──────────────────────────────┐  │
│  │      MarkdownConverterService (Conversion)         │  │
│  │  - Detect Structure (Headings, Lists)              │  │
│  │  - Format Inline (Bold, Links)                     │  │
│  │  - Generate Frontmatter                            │  │
│  │  - Process Code Blocks                             │  │
│  └────────────────────────────────────────────────────┘  │
└───────────────────────────────────────────────────────────┘
```

---

## 📦 Estrutura de Módulos

```
┌─────────────────────────────────────────┐
│            AppModule (Root)             │
│  ┌───────────────────────────────────┐  │
│  │      ServeStaticModule            │  │
│  │      (Serve Frontend)             │  │
│  └───────────────────────────────────┘  │
│  ┌───────────────────────────────────┐  │
│  │         PdfModule                 │  │
│  │  ┌─────────────────────────────┐  │  │
│  │  │    PdfController            │  │  │
│  │  │    - Routes                 │  │  │
│  │  │    - Validation             │  │  │
│  │  └─────────────────────────────┘  │  │
│  │  ┌─────────────────────────────┐  │  │
│  │  │    PdfService               │  │  │
│  │  │    - PDF Processing         │  │  │
│  │  └─────────────────────────────┘  │  │
│  │  ┌─────────────────────────────┐  │  │
│  │  │ MarkdownConverterService    │  │  │
│  │  │    - MD Conversion          │  │  │
│  │  └─────────────────────────────┘  │  │
│  └───────────────────────────────────┘  │
└─────────────────────────────────────────┘
```

---

## 🔄 Fluxo de Dados Detalhado

```
1. UPLOAD
   Browser ──[PDF File]──► PdfController
                            │
                            ▼
                          Multer
                            │
                            ▼
                          Validate
                            │
                            ├─ ❌ Invalid ──► BadRequestException
                            │
                            ▼ ✅ Valid
                          Save to /uploads

2. PROCESSING
   PdfController ──[File Path]──► PdfService
                                    │
                                    ▼
                                  fs.readFile
                                    │
                                    ▼
                                  pdf-parse
                                    │
                                    ▼
                            ┌───────┴────────┐
                            │                │
                            ▼                ▼
                         Text           Metadata
                            │                │
                            └───────┬────────┘
                                    │
                                    ▼
                         MarkdownConverterService

3. CONVERSION
   Text ──► Process Lines ──► Detect Patterns ──► Format
                │                    │                │
                ▼                    ▼                ▼
            Split Lines        Headings           Markdown
            Trim/Clean         Lists              Syntax
            Normalize          Code Blocks
                               Bold/Links

4. RESPONSE
   Markdown ──► ConvertedPdfDto ──► JSON Response ──► Browser
      │              │                                    │
      ▼              ▼                                    ▼
   Content      Metadata                            Display
   FileName     PageCount                           Preview
                                                     Download

5. CLEANUP
   PdfService ──► fs.unlink ──► Delete Temp File
```

---

## 🎯 Detecção de Padrões

```
INPUT TEXT:
┌─────────────────────────────────────┐
│ INTRODUCTION                        │  ◄── Detecta: MAIÚSCULAS
│                                     │      Converte: # INTRODUCTION
│ This is a paragraph.                │  ◄── Detecta: Texto normal
│                                     │      Converte: Parágrafo
│ - Item 1                            │  ◄── Detecta: Lista (-)
│ - Item 2                            │      Converte: - Item
│                                     │
│ Visit https://example.com           │  ◄── Detecta: URL
│                                     │      Converte: [url](url)
│     code block                      │  ◄── Detecta: Indentação
│     more code                       │      Converte: ```code```
└─────────────────────────────────────┘

OUTPUT MARKDOWN:
┌─────────────────────────────────────┐
│ # INTRODUCTION                      │
│                                     │
│ This is a paragraph.                │
│                                     │
│ - Item 1                            │
│ - Item 2                            │
│                                     │
│ Visit [https://example.com](...) │
│                                     │
│ ```                                 │
│ code block                          │
│ more code                           │
│ ```                                 │
└─────────────────────────────────────┘
```

---

## 📊 Tipos de Formatação

```
┌──────────────┬─────────────────┬──────────────────┐
│   Elemento   │   Detecção      │   Conversão      │
├──────────────┼─────────────────┼──────────────────┤
│ Título H1    │ MAIÚSCULAS      │ # Título         │
│              │ Linha curta     │                  │
├──────────────┼─────────────────┼──────────────────┤
│ Título H2    │ Maioria CAPS    │ ## Título        │
│              │ < 40 chars      │                  │
├──────────────┼─────────────────┼──────────────────┤
│ Lista        │ ^[-*•] texto    │ - Item           │
│              │ ^\d+\. texto    │ 1. Item          │
├──────────────┼─────────────────┼──────────────────┤
│ Negrito      │ PALAVRA         │ **PALAVRA**      │
│              │ (2+ CAPS)       │                  │
├──────────────┼─────────────────┼──────────────────┤
│ Link         │ https?://...    │ [url](url)       │
├──────────────┼─────────────────┼──────────────────┤
│ Email        │ user@domain.com │ [email](mailto:) │
├──────────────┼─────────────────┼──────────────────┤
│ Código       │ 4+ espaços      │ ```code```       │
│              │ Caracteres {}[] │                  │
└──────────────┴─────────────────┴──────────────────┘
```

---

## 🎨 Estados da Interface

```
1. ESTADO INICIAL
   ┌─────────────┐
   │   Empty     │
   │   State     │
   │  ☁️ Upload  │
   └─────────────┘

2. ARQUIVO SELECIONADO
   ┌─────────────┐
   │ 📄 file.pdf │
   │   2.5 MB    │
   │ [Converter] │
   └─────────────┘

3. CONVERTENDO
   ┌─────────────┐
   │   ⏳ ...    │
   │ Convertendo │
   └─────────────┘

4. SUCESSO
   ┌─────────────┐
   │ ✅ Pronto!  │
   │  [Preview]  │
   │  [Download] │
   └─────────────┘

5. ERRO
   ┌─────────────┐
   │ ❌ Erro!    │
   │  Mensagem   │
   │  [Tentar +] │
   └─────────────┘
```

---

## 📱 Responsividade

```
DESKTOP (> 1024px)
┌────────────────────────────────────────┐
│           Header (Full Width)          │
├──────────────────┬─────────────────────┤
│   Upload Area    │   Result Area       │
│   (50% width)    │   (50% width)       │
│                  │                     │
│   [Drag & Drop]  │   [Preview/MD]      │
│                  │                     │
└──────────────────┴─────────────────────┘

TABLET (768px - 1024px)
┌────────────────────────────────────────┐
│           Header (Full Width)          │
├────────────────────────────────────────┤
│          Upload Area (100%)            │
├────────────────────────────────────────┤
│          Result Area (100%)            │
└────────────────────────────────────────┘

MOBILE (< 768px)
┌──────────────────┐
│     Header       │
├──────────────────┤
│   Upload Area    │
│   (Stacked)      │
├──────────────────┤
│   Result Area    │
│   (Stacked)      │
└──────────────────┘
```

---

## 🎯 Componentes Visuais

### Botões

```
┌──────────────────┐
│  ▶️ Converter    │  Primary (Green)
└──────────────────┘

┌──────────────────┐
│  📋 Copiar       │  Secondary (Gray)
└──────────────────┘

┌──────────────────┐
│  💾 Download     │  Primary (Blue)
└──────────────────┘

┌──────────────────┐
│  ✖ Fechar        │  Danger (Red)
└──────────────────┘
```

### Cards

```
┌─────────────────────────────┐
│  📄 Título do Card          │
│  ─────────────────────────  │
│                             │
│  Conteúdo do card aqui...   │
│                             │
│  [Ação 1]  [Ação 2]         │
└─────────────────────────────┘
```

### Abas

```
┌─────────┬─────────┐
│ Preview │ Markdown│  ◄── Aba ativa (azul)
└─────────┴─────────┘
     │
     ▼
┌─────────────────────┐
│   Conteúdo da aba   │
└─────────────────────┘
```

---

## 🎨 Paleta de Cores

```
┌──────────────────────────────────────┐
│  🔵 Azul (Primary)                   │
│  #4299e1 - Botões, Links, Destaque  │
├──────────────────────────────────────┤
│  🟢 Verde (Success)                  │
│  #48bb78 - Converter, Sucesso        │
├──────────────────────────────────────┤
│  🔴 Vermelho (Danger)                │
│  #f56565 - Erros, Deletar            │
├──────────────────────────────────────┤
│  ⚪ Cinza (Neutral)                  │
│  #718096 - Texto secundário          │
├──────────────────────────────────────┤
│  ⬜ Branco (Background)              │
│  #ffffff - Cards, Fundo              │
└──────────────────────────────────────┘
```

---

## 🎭 Ícones Utilizados

```
📄 PDF          - Arquivos PDF
📝 Markdown     - Resultado Markdown
☁️ Upload       - Área de upload
▶️ Converter    - Ação de converter
📋 Copiar       - Copiar texto
💾 Download     - Baixar arquivo
✖ Fechar        - Remover/Cancelar
✅ Sucesso      - Operação bem-sucedida
❌ Erro         - Operação falhou
⏳ Loading      - Processando
👁️ Preview      - Visualizar
💻 Code         - Código Markdown
ℹ️ Info         - Informações
🔍 Search       - Buscar
⚙️ Settings     - Configurações
```

---

## 🎬 Animações

```
1. SPINNER (Loading)
   ⏳ ──► 🔄 ──► ⏳  (Rotação contínua)

2. FADE IN (Mostrar resultado)
   Opacidade: 0 ──► 1  (0.3s)

3. SLIDE IN (Notificações)
   Posição: -100px ──► 0px  (0.3s)

4. HOVER (Botões)
   Background: lighter ──► darker  (0.2s)

5. DRAG OVER (Upload area)
   Border: dashed ──► solid
   Background: white ──► light-blue  (0.3s)
```

---

**Este guia visual ajuda a entender a interface e o fluxo do sistema!** 🎨

