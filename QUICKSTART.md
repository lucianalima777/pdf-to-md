# 🚀 Guia Rápido de Início

## Instalação e Execução em 3 Passos

### 1️⃣ Instalar Dependências

```bash
npm install
```

### 2️⃣ Criar Pasta de Uploads

```bash
mkdir uploads
```

### 3️⃣ Iniciar o Servidor

```bash
npm run start:dev
```

Ou use o script de inicialização automática:

```bash
./start.sh
```

## ✅ Pronto!

Abra seu navegador em: **http://localhost:3001**

---

## 📝 Uso Básico

1. **Arraste e solte** um arquivo PDF na área de upload
2. Clique em **"Converter para Markdown"**
3. Visualize o resultado nas abas **Preview** ou **Markdown**
4. **Copie** ou **faça download** do arquivo .md

---

## 🔧 Comandos Úteis

| Comando | Descrição |
|---------|-----------|
| `npm run start:dev` | Inicia em modo desenvolvimento (com hot-reload) |
| `npm run build` | Compila o projeto |
| `npm run start:prod` | Inicia em modo produção |
| `npm test` | Executa os testes |
| `npm run lint` | Verifica o código |

---

## 🐛 Problemas Comuns

### Porta 3001 já está em uso?

Altere a porta no arquivo `src/main.ts` ou defina a variável de ambiente:

```bash
PORT=3000 npm run start:dev
```

### Erro ao instalar dependências?

Certifique-se de ter Node.js 18+ instalado:

```bash
node --version
```

### Pasta uploads não existe?

Crie manualmente:

```bash
mkdir uploads
```

---

## 📚 Mais Informações

Consulte o [README.md](README.md) completo para documentação detalhada.

