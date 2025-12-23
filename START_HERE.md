# 🚀 COMECE AQUI!

## Olá! Bem-vindo ao PDF to Markdown Converter! 👋

Este arquivo vai te guiar nos **primeiros passos** para usar o conversor.

---

## ⚡ Início Ultra-Rápido (2 minutos)

### Opção 1: Script Automático (Recomendado)

```bash
./start.sh
```

Pronto! O script vai:
1. ✅ Instalar dependências
2. ✅ Criar pasta uploads
3. ✅ Iniciar servidor

### Opção 2: Manual

```bash
# 1. Instalar
npm install

# 2. Criar pasta
mkdir uploads

# 3. Iniciar
npm run start:dev
```

### Acesse

Abra seu navegador em: **http://localhost:3001**

---

## 📖 O que Fazer Agora?

### 1️⃣ Teste o Conversor (5 minutos)

1. Arraste um PDF para a área de upload
2. Clique em "Converter para Markdown"
3. Veja o resultado!
4. Baixe ou copie o Markdown

### 2️⃣ Explore a Documentação (15 minutos)

**Documentação Essencial:**

- 📄 **[README.md](README.md)** - Documentação completa
- 🚀 **[QUICKSTART.md](QUICKSTART.md)** - Guia rápido
- ❓ **[FAQ.md](FAQ.md)** - Perguntas frequentes

**Quer ver exemplos?**

- 📝 **[EXAMPLES.md](EXAMPLES.md)** - Exemplos práticos

**Quer entender o projeto?**

- 📊 **[SUMMARY.md](SUMMARY.md)** - Resumo executivo
- 📚 **[INDEX.md](INDEX.md)** - Índice completo

### 3️⃣ Desenvolva ou Contribua (opcional)

**Para Desenvolvedores:**

- 🏗️ **[PROJECT_STRUCTURE.md](PROJECT_STRUCTURE.md)** - Arquitetura
- 🤝 **[CONTRIBUTING.md](CONTRIBUTING.md)** - Como contribuir
- 🧪 **[TESTING_GUIDE.md](TESTING_GUIDE.md)** - Testes
- 🎨 **[VISUAL_GUIDE.md](VISUAL_GUIDE.md)** - Guia visual

---

## 🎯 Casos de Uso Comuns

### Converter um PDF Simples

```
1. Abra http://localhost:3001
2. Arraste seu PDF
3. Clique "Converter"
4. Baixe o .md
```

### Usar a API Programaticamente

```bash
curl -X POST http://localhost:3001/api/pdf/convert \
  -F "file=@documento.pdf"
```

### Integrar com Seu Projeto

```javascript
const formData = new FormData();
formData.append('file', pdfFile);

const response = await fetch('http://localhost:3001/api/pdf/convert', {
  method: 'POST',
  body: formData,
});

const data = await response.json();
console.log(data.markdown);
```

---

## ❓ Perguntas Rápidas

### Não funciona?

1. Verifique se Node.js >= 18 está instalado: `node --version`
2. Verifique se a porta 3001 está livre
3. Veja erros no console
4. Consulte [FAQ.md](FAQ.md)

### Qual PDF usar para testar?

- ✅ PDFs com texto selecionável
- ✅ Documentos simples primeiro
- ❌ Evite PDFs escaneados (sem OCR ainda)
- ❌ Evite PDFs muito complexos no início

### Como funciona?

1. Você faz upload do PDF
2. Backend extrai o texto
3. Conversor detecta estrutura
4. Gera Markdown formatado
5. Você baixa o resultado

---

## 🎓 Próximos Passos

### Depois de Testar

1. **Leia o README**: [README.md](README.md)
2. **Veja exemplos**: [EXAMPLES.md](EXAMPLES.md)
3. **Consulte FAQ**: [FAQ.md](FAQ.md)

### Se Quiser Contribuir

1. **Entenda o projeto**: [SUMMARY.md](SUMMARY.md)
2. **Veja a arquitetura**: [PROJECT_STRUCTURE.md](PROJECT_STRUCTURE.md)
3. **Leia guia de contribuição**: [CONTRIBUTING.md](CONTRIBUTING.md)

---

## 📊 Estrutura do Projeto (Resumo)

```
pdf-to-md/
├── 📚 Documentação (11 arquivos .md)
│   └── Leia INDEX.md para navegar
│
├── 🎨 Frontend (public/)
│   ├── index.html - Interface
│   └── app.js - Lógica
│
├── 🔧 Backend (src/)
│   ├── main.ts - Entry point
│   ├── app.module.ts - Módulo raiz
│   └── pdf/ - Módulo de conversão
│
└── ⚙️ Configuração
    ├── package.json
    ├── tsconfig.json
    └── outros...
```

---

## 🎨 Interface Visual

```
┌─────────────────────────────────────────┐
│     📄 PDF to Markdown Converter        │
│   Converta PDFs para Markdown           │
└─────────────────────────────────────────┘

┌──────────────────┐  ┌──────────────────┐
│  Upload do PDF   │  │    Resultado     │
│                  │  │                  │
│  ☁️ Arraste aqui │  │  [Preview] [MD]  │
│                  │  │                  │
│  [Selecionar]    │  │  # Título        │
│                  │  │  Conteúdo...     │
│  [Converter]     │  │                  │
│                  │  │  [Copiar] [⬇️]   │
└──────────────────┘  └──────────────────┘
```

---

## 💡 Dicas Importantes

### ✅ Faça

- Use PDFs com texto selecionável
- Teste com arquivos pequenos primeiro
- Revise o Markdown gerado
- Consulte a documentação

### ❌ Evite

- PDFs escaneados (sem OCR)
- Arquivos muito grandes (> 10MB)
- PDFs protegidos/criptografados
- Esperar perfeição em PDFs complexos

---

## 🎯 Comandos Úteis

```bash
# Iniciar servidor (desenvolvimento)
npm run start:dev

# Iniciar servidor (produção)
npm run start:prod

# Executar testes
npm test

# Verificar código
npm run lint

# Build do projeto
npm run build

# Script automático
./start.sh
```

---

## 📞 Precisa de Ajuda?

### Recursos Disponíveis

1. **[FAQ.md](FAQ.md)** - Perguntas frequentes
2. **[README.md](README.md)** - Documentação completa
3. **[EXAMPLES.md](EXAMPLES.md)** - Exemplos práticos
4. **Issues** - Reporte bugs ou peça ajuda

### Problemas Comuns

**Porta em uso?**
```bash
PORT=3000 npm run start:dev
```

**Dependências?**
```bash
rm -rf node_modules
npm install
```

**Pasta uploads?**
```bash
mkdir uploads
```

---

## 🎉 Pronto para Começar!

### Checklist Rápido

- [ ] Node.js 18+ instalado
- [ ] Dependências instaladas (`npm install`)
- [ ] Pasta uploads criada (`mkdir uploads`)
- [ ] Servidor rodando (`npm run start:dev`)
- [ ] Navegador aberto (http://localhost:3001)

### Agora é Só Usar! 🚀

1. Arraste um PDF
2. Clique em "Converter"
3. Baixe o Markdown
4. Pronto! 🎉

---

## 📚 Documentação Completa

Para ver **toda a documentação disponível**, acesse:

**[INDEX.md](INDEX.md)** - Índice completo com todos os documentos

---

## 🌟 Características Principais

- ✅ Conversão de PDF para Markdown
- ✅ Preservação de formatação
- ✅ Interface moderna e intuitiva
- ✅ API REST
- ✅ 100% offline
- ✅ Open source
- ✅ Bem documentado

---

## 🎯 Objetivo

Converter PDFs para Markdown **preservando a formatação** de forma simples e rápida!

---

**Desenvolvido com ❤️ usando NestJS, TypeScript e boas práticas!**

**Última atualização**: Dezembro 2024

---

## 🚀 Comece Agora!

```bash
./start.sh
```

**Ou leia mais em [README.md](README.md)**

---

**Boa conversão! 📄➡️📝**

