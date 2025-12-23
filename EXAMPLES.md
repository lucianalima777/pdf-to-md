# 📚 Exemplos de Uso

## Exemplos de Conversão

### Exemplo 1: Documento Simples

**PDF Original:**
```
RELATÓRIO ANUAL 2024

Introdução

Este relatório apresenta os resultados do ano de 2024.

Principais Resultados

- Aumento de 20% nas vendas
- Expansão para 5 novos mercados
- Lançamento de 3 produtos

Conclusão

O ano foi muito positivo para a empresa.
```

**Markdown Gerado:**
```markdown
---
title: "RELATÓRIO ANUAL 2024"
---

# RELATÓRIO ANUAL 2024

## Introdução

Este relatório apresenta os resultados do ano de 2024.

## Principais Resultados

- Aumento de 20% nas vendas
- Expansão para 5 novos mercados
- Lançamento de 3 produtos

## Conclusão

O ano foi muito positivo para a empresa.
```

---

### Exemplo 2: Documento com Links e Emails

**PDF Original:**
```
Contato

Para mais informações, visite https://example.com
ou envie email para contato@example.com

Redes Sociais

Siga-nos em https://twitter.com/example
```

**Markdown Gerado:**
```markdown
## Contato

Para mais informações, visite [https://example.com](https://example.com)
ou envie email para [contato@example.com](mailto:contato@example.com)

## Redes Sociais

Siga-nos em [https://twitter.com/example](https://twitter.com/example)
```

---

### Exemplo 3: Documento com Código

**PDF Original:**
```
Instalação

Para instalar, execute:

    npm install pdf-to-md
    npm start

O servidor iniciará na porta 3001.
```

**Markdown Gerado:**
```markdown
## Instalação

Para instalar, execute:

```
npm install pdf-to-md
npm start
```

O servidor iniciará na porta 3001.
```

---

### Exemplo 4: Documento Acadêmico

**PDF Original:**
```
ANÁLISE DE DADOS

Metodologia

A pesquisa foi conduzida com 100 participantes.

Resultados

Os dados indicam:
1. Melhoria de 30% na eficiência
2. Redução de 15% nos custos
3. Aumento de 25% na satisfação

Referências

Smith, J. (2023). Data Analysis. Journal of Research.
```

**Markdown Gerado:**
```markdown
# ANÁLISE DE DADOS

## Metodologia

A pesquisa foi conduzida com 100 participantes.

## Resultados

Os dados indicam:

- Melhoria de 30% na eficiência
- Redução de 15% nos custos
- Aumento de 25% na satisfação

## Referências

Smith, J. (2023). Data Analysis. Journal of Research.
```

---

## Casos de Uso

### 📄 Documentação Técnica
Converta manuais e documentação em PDF para Markdown editável.

### 📊 Relatórios
Transforme relatórios corporativos em formato Markdown para fácil edição.

### 📚 Artigos Acadêmicos
Converta papers e artigos para Markdown para publicação online.

### 📝 Ebooks
Transforme ebooks em PDF para formato Markdown editável.

### 📋 Apresentações
Converta slides em PDF para notas em Markdown.

---

## Dicas para Melhores Resultados

### ✅ Funciona Melhor Com:
- PDFs com texto selecionável
- Documentos bem estruturados
- Formatação consistente
- Títulos claros
- Listas bem definidas

### ⚠️ Limitações:
- PDFs escaneados (apenas imagens) - sem OCR
- Tabelas muito complexas
- Imagens incorporadas (não extraídas)
- Formatações muito específicas
- Fontes decorativas

---

## API - Exemplo de Uso Programático

### cURL

```bash
curl -X POST http://localhost:3001/api/pdf/convert \
  -F "file=@documento.pdf" \
  -H "Content-Type: multipart/form-data"
```

### JavaScript/Fetch

```javascript
const formData = new FormData();
formData.append('file', pdfFile);

const response = await fetch('http://localhost:3001/api/pdf/convert', {
  method: 'POST',
  body: formData,
});

const result = await response.json();
console.log(result.markdown);
```

### Python

```python
import requests

files = {'file': open('documento.pdf', 'rb')}
response = requests.post('http://localhost:3001/api/pdf/convert', files=files)

result = response.json()
print(result['markdown'])
```

### Node.js

```javascript
const FormData = require('form-data');
const fs = require('fs');
const axios = require('axios');

const form = new FormData();
form.append('file', fs.createReadStream('documento.pdf'));

const response = await axios.post(
  'http://localhost:3001/api/pdf/convert',
  form,
  { headers: form.getHeaders() }
);

console.log(response.data.markdown);
```

---

## Fluxo de Trabalho Recomendado

1. **Upload**: Faça upload do PDF
2. **Preview**: Verifique o resultado na aba Preview
3. **Ajustes**: Se necessário, edite o Markdown na aba Markdown
4. **Export**: Copie ou faça download do arquivo .md
5. **Edição**: Continue editando em seu editor Markdown favorito

---

## Integração com Outras Ferramentas

### Obsidian
Perfeito para criar notas a partir de PDFs.

### Notion
Importe o Markdown gerado diretamente no Notion.

### GitHub
Use para documentação de repositórios.

### Jekyll/Hugo
Converta PDFs para posts de blog.

### VS Code
Edite o Markdown com preview em tempo real.

