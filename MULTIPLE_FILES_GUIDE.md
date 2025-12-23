# 📚 Guia de Upload Múltiplo

## 🎉 Nova Funcionalidade!

Agora você pode converter **múltiplos PDFs de uma vez**! Até 10 arquivos simultaneamente! 🚀

---

## 🚀 Como Usar

### Opção 1: Drag & Drop Múltiplo

1. Selecione múltiplos PDFs no seu computador
2. Arraste todos de uma vez para a área de upload
3. Solte os arquivos
4. Clique em "Converter para Markdown"

### Opção 2: Seleção Múltipla

1. Clique em "Selecionar Arquivos"
2. Segure `Ctrl` (Windows/Linux) ou `Cmd` (Mac)
3. Clique em múltiplos PDFs
4. Clique "Abrir"
5. Clique em "Converter para Markdown"

---

## ✨ Recursos

### 📋 Lista de Arquivos

Após selecionar, você verá:
- Nome de cada arquivo
- Tamanho de cada arquivo
- Botão para remover arquivos individuais
- Contador total de arquivos

### 🔄 Conversão em Lote

- Todos os arquivos são processados simultaneamente
- Barra de progresso durante conversão
- Feedback individual de cada arquivo

### 📊 Visualização de Resultados

Após a conversão:
- **Seletor de arquivos**: Dropdown para navegar entre resultados
- **Preview individual**: Veja cada Markdown renderizado
- **Código individual**: Veja o código Markdown de cada arquivo
- **Metadados individuais**: Informações de cada PDF

### 💾 Download

**Download Individual:**
- Navegue até o arquivo desejado
- Clique em "Download"

**Download em Lote:**
- Clique em "Baixar Todos"
- Todos os arquivos .md são baixados automaticamente

---

## 📝 Exemplo de Uso

### Cenário: Converter 5 Relatórios

```
1. Selecione os arquivos:
   - relatorio-janeiro.pdf
   - relatorio-fevereiro.pdf
   - relatorio-marco.pdf
   - relatorio-abril.pdf
   - relatorio-maio.pdf

2. Arraste todos para a área de upload

3. Clique "Converter para Markdown"

4. Aguarde a conversão (10-30 segundos)

5. Navegue pelos resultados usando o dropdown

6. Clique "Baixar Todos" para obter todos os .md
```

---

## ⚙️ Limites e Restrições

### Limites

- **Máximo de arquivos**: 10 por vez
- **Tamanho máximo**: 10MB por arquivo
- **Tipo de arquivo**: Apenas PDFs
- **Total máximo**: 100MB por requisição

### Validações

✅ **Aceito:**
- Múltiplos PDFs válidos
- Arquivos até 10MB cada
- Até 10 arquivos

❌ **Rejeitado:**
- Mais de 10 arquivos
- Arquivos > 10MB
- Arquivos não-PDF
- PDFs corrompidos

---

## 🎯 Casos de Uso

### 1. Relatórios Mensais

Converta todos os relatórios do ano de uma vez:
```
jan-2024.pdf → jan-2024.md
fev-2024.pdf → fev-2024.md
mar-2024.pdf → mar-2024.md
...
```

### 2. Documentação Técnica

Converta múltiplos manuais:
```
manual-instalacao.pdf → manual-instalacao.md
manual-usuario.pdf → manual-usuario.md
manual-admin.pdf → manual-admin.md
```

### 3. Artigos Acadêmicos

Converta vários papers:
```
paper-1.pdf → paper-1.md
paper-2.pdf → paper-2.md
paper-3.pdf → paper-3.md
```

### 4. Apresentações

Converta slides de um evento:
```
palestra-1.pdf → palestra-1.md
palestra-2.pdf → palestra-2.md
palestra-3.pdf → palestra-3.md
```

---

## 🔌 API - Upload Múltiplo

### Endpoint

```
POST /api/pdf/convert-multiple
```

### Request (cURL)

```bash
curl -X POST http://localhost:3001/api/pdf/convert-multiple \
  -F "files=@arquivo1.pdf" \
  -F "files=@arquivo2.pdf" \
  -F "files=@arquivo3.pdf"
```

### Request (JavaScript)

```javascript
const formData = new FormData();
formData.append('files', file1);
formData.append('files', file2);
formData.append('files', file3);

const response = await fetch('/api/pdf/convert-multiple', {
  method: 'POST',
  body: formData,
});

const results = await response.json();
// results é um array de ConvertedPdfDto
```

### Response

```json
[
  {
    "markdown": "# Documento 1\n\n...",
    "fileName": "arquivo1.md",
    "pageCount": 5,
    "metadata": { ... }
  },
  {
    "markdown": "# Documento 2\n\n...",
    "fileName": "arquivo2.md",
    "pageCount": 3,
    "metadata": { ... }
  },
  {
    "markdown": "# Documento 3\n\n...",
    "fileName": "arquivo3.md",
    "pageCount": 7,
    "metadata": { ... }
  }
]
```

---

## 💡 Dicas

### Performance

- **Arquivos pequenos**: Conversão mais rápida
- **Arquivos grandes**: Pode demorar mais
- **Múltiplos arquivos**: Processados em paralelo

### Organização

1. **Nomeie bem seus PDFs**: O nome será usado no .md
2. **Agrupe por tema**: Converta arquivos relacionados juntos
3. **Verifique tamanhos**: Arquivos menores = mais rápido

### Fluxo de Trabalho

```
1. Organize seus PDFs em uma pasta
2. Selecione todos (Ctrl+A ou Cmd+A)
3. Arraste para o conversor
4. Aguarde conversão
5. Baixe todos de uma vez
6. Organize os .md em sua estrutura
```

---

## 🐛 Solução de Problemas

### Erro: "Máximo de 10 arquivos"

**Problema**: Tentou enviar mais de 10 arquivos

**Solução**: Divida em lotes de até 10 arquivos

### Erro: "Arquivo muito grande"

**Problema**: Um ou mais arquivos > 10MB

**Solução**: 
- Comprima os PDFs
- Ou converta em lotes menores

### Alguns arquivos falharam

**Problema**: Alguns PDFs não foram convertidos

**Solução**:
- Verifique se são PDFs válidos
- Tente converter individualmente
- Verifique se não estão corrompidos

### Conversão muito lenta

**Problema**: Demora muito para converter

**Solução**:
- Reduza o número de arquivos
- Use arquivos menores
- Verifique sua conexão/recursos

---

## 📊 Comparação

### Upload Único vs Múltiplo

| Característica | Único | Múltiplo |
|----------------|-------|----------|
| Arquivos por vez | 1 | Até 10 |
| Tempo total | N × tempo | ~tempo |
| Cliques necessários | N × 3 | 3 |
| Download | Individual | Lote |
| Navegação | N/A | Dropdown |

### Quando Usar Cada Um

**Upload Único:**
- 1 arquivo apenas
- Arquivo muito grande
- Teste rápido

**Upload Múltiplo:**
- Vários arquivos relacionados
- Conversão em lote
- Economizar tempo

---

## 🎓 Exemplos Práticos

### Exemplo 1: Converter Capítulos de um Livro

```bash
# Arquivos:
capitulo-01.pdf
capitulo-02.pdf
capitulo-03.pdf
capitulo-04.pdf
capitulo-05.pdf

# Resultado:
capitulo-01.md
capitulo-02.md
capitulo-03.md
capitulo-04.md
capitulo-05.md
```

### Exemplo 2: Documentação de Projeto

```bash
# Arquivos:
README.pdf
INSTALL.pdf
CONFIG.pdf
API.pdf

# Resultado:
README.md
INSTALL.md
CONFIG.md
API.md
```

### Exemplo 3: Relatórios Trimestrais

```bash
# Arquivos:
Q1-2024.pdf
Q2-2024.pdf
Q3-2024.pdf
Q4-2024.pdf

# Resultado:
Q1-2024.md
Q2-2024.md
Q3-2024.md
Q4-2024.md
```

---

## 🚀 Melhorias Futuras

### Em Desenvolvimento

- [ ] Download em formato ZIP
- [ ] Conversão assíncrona com fila
- [ ] Progress bar individual por arquivo
- [ ] Pré-visualização antes da conversão
- [ ] Edição em lote de metadados

### Planejado

- [ ] Suporte a mais de 10 arquivos
- [ ] Upload via URL
- [ ] Integração com cloud storage
- [ ] Histórico de conversões

---

## 📞 Feedback

Gostou da funcionalidade? Tem sugestões?

- Abra uma issue no repositório
- Contribua com melhorias
- Compartilhe casos de uso

---

**Aproveite a conversão em lote! 📚➡️📝**

**Última atualização**: Dezembro 2024

