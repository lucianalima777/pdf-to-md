# 🧪 Guia de Testes - PDF to Markdown Converter

## 📋 Índice

1. [Testes Manuais](#testes-manuais)
2. [Testes Automatizados](#testes-automatizados)
3. [Testes de Integração](#testes-de-integração)
4. [Cenários de Teste](#cenários-de-teste)
5. [Checklist de Qualidade](#checklist-de-qualidade)

---

## 🖱️ Testes Manuais

### 1. Teste de Instalação

```bash
# Passo 1: Instalar dependências
npm install

# Verificar: Deve instalar sem erros
# ✅ Sucesso: node_modules/ criado
# ❌ Erro: Verificar Node.js version (>= 18)
```

### 2. Teste de Inicialização

```bash
# Passo 1: Criar pasta uploads
mkdir uploads

# Passo 2: Iniciar servidor
npm run start:dev

# Verificar:
# ✅ Servidor iniciado na porta 3001
# ✅ Mensagem: "🚀 Servidor rodando em http://localhost:3001"
# ✅ Sem erros no console
```

### 3. Teste da Interface Web

#### 3.1 Acessar Interface

```
1. Abrir navegador
2. Acessar: http://localhost:3001
3. Verificar:
   ✅ Página carrega corretamente
   ✅ Título "PDF to Markdown" visível
   ✅ Área de upload presente
   ✅ Área de resultado presente
```

#### 3.2 Upload de Arquivo

**Teste A: Drag & Drop**
```
1. Arrastar um arquivo PDF
2. Soltar na área de upload
3. Verificar:
   ✅ Arquivo é aceito
   ✅ Nome do arquivo aparece
   ✅ Tamanho do arquivo aparece
   ✅ Botão "Converter" aparece
```

**Teste B: Seleção de Arquivo**
```
1. Clicar em "Selecionar Arquivo"
2. Escolher um PDF
3. Verificar:
   ✅ Arquivo é aceito
   ✅ Informações aparecem
   ✅ Botão "Converter" aparece
```

#### 3.3 Validação de Arquivo

**Teste A: Arquivo Não-PDF**
```
1. Tentar fazer upload de .txt ou .docx
2. Verificar:
   ✅ Erro: "Apenas arquivos PDF são permitidos"
   ❌ Arquivo não é aceito
```

**Teste B: Arquivo Muito Grande**
```
1. Tentar upload de PDF > 10MB
2. Verificar:
   ✅ Erro: "O arquivo é muito grande"
   ❌ Arquivo não é aceito
```

#### 3.4 Conversão

```
1. Fazer upload de PDF válido
2. Clicar em "Converter para Markdown"
3. Verificar:
   ✅ Loading aparece
   ✅ Conversão completa em segundos
   ✅ Resultado aparece
   ✅ Abas "Preview" e "Markdown" visíveis
   ✅ Metadados aparecem
```

#### 3.5 Visualização

**Teste A: Preview**
```
1. Clicar na aba "Preview"
2. Verificar:
   ✅ Markdown renderizado
   ✅ Títulos formatados
   ✅ Listas formatadas
   ✅ Links clicáveis
```

**Teste B: Markdown**
```
1. Clicar na aba "Markdown"
2. Verificar:
   ✅ Código Markdown bruto
   ✅ Sintaxe correta
   ✅ Formatação preservada
```

#### 3.6 Ações

**Teste A: Copiar**
```
1. Clicar em "Copiar"
2. Colar em editor de texto
3. Verificar:
   ✅ Markdown copiado corretamente
   ✅ Feedback visual "Copiado!"
```

**Teste B: Download**
```
1. Clicar em "Download"
2. Verificar:
   ✅ Arquivo .md baixado
   ✅ Nome correto (original.md)
   ✅ Conteúdo correto
```

---

## 🤖 Testes Automatizados

### Executar Todos os Testes

```bash
# Executar testes unitários
npm test

# Verificar:
# ✅ Todos os testes passam
# ✅ Cobertura adequada
```

### Executar Testes com Cobertura

```bash
# Executar com coverage
npm run test:cov

# Verificar:
# ✅ Coverage > 70%
# ✅ Relatório gerado em /coverage
```

### Executar Testes em Watch Mode

```bash
# Modo watch (desenvolvimento)
npm run test:watch

# Verificar:
# ✅ Testes re-executam ao salvar
# ✅ Feedback imediato
```

### Testes Específicos

```bash
# Testar apenas Controller
npm test -- pdf.controller.spec.ts

# Testar apenas Services
npm test -- pdf.service.spec.ts
npm test -- markdown-converter.service.spec.ts
```

---

## 🔗 Testes de Integração

### 1. Teste da API com cURL

#### Health Check

```bash
curl http://localhost:3001/api/pdf/test

# Resposta esperada:
# {
#   "status": "ok",
#   "message": "PDF Converter API está funcionando!"
# }
```

#### Conversão de PDF

```bash
curl -X POST http://localhost:3001/api/pdf/convert \
  -F "file=@documento.pdf" \
  -H "Content-Type: multipart/form-data"

# Resposta esperada:
# {
#   "markdown": "# Título...",
#   "fileName": "documento.md",
#   "pageCount": 5,
#   "metadata": {...}
# }
```

### 2. Teste com Postman

```
1. Criar nova requisição POST
2. URL: http://localhost:3001/api/pdf/convert
3. Body: form-data
4. Key: file (type: File)
5. Value: Selecionar PDF
6. Send

Verificar:
✅ Status: 200 OK
✅ Response JSON correto
✅ Markdown gerado
```

### 3. Teste com JavaScript/Fetch

```javascript
// Testar API com código
const formData = new FormData();
formData.append('file', pdfFile);

fetch('http://localhost:3001/api/pdf/convert', {
  method: 'POST',
  body: formData,
})
  .then(res => res.json())
  .then(data => {
    console.log('✅ Conversão bem-sucedida');
    console.log('Markdown:', data.markdown);
    console.log('Páginas:', data.pageCount);
  })
  .catch(err => {
    console.error('❌ Erro:', err);
  });
```

---

## 📝 Cenários de Teste

### Cenário 1: PDF Simples

**Arquivo**: Documento de 1 página, texto simples

**Passos**:
1. Upload do PDF
2. Converter
3. Verificar resultado

**Resultado Esperado**:
- ✅ Conversão rápida (< 3s)
- ✅ Texto preservado
- ✅ Parágrafos corretos

### Cenário 2: PDF com Títulos

**Arquivo**: Documento com títulos hierárquicos

**Passos**:
1. Upload do PDF
2. Converter
3. Verificar títulos

**Resultado Esperado**:
- ✅ Títulos detectados
- ✅ Hierarquia correta (H1, H2, H3)
- ✅ Formatação Markdown correta

### Cenário 3: PDF com Listas

**Arquivo**: Documento com listas numeradas e não numeradas

**Passos**:
1. Upload do PDF
2. Converter
3. Verificar listas

**Resultado Esperado**:
- ✅ Listas detectadas
- ✅ Marcadores corretos (-, 1.)
- ✅ Indentação preservada

### Cenário 4: PDF com Links

**Arquivo**: Documento com URLs e emails

**Passos**:
1. Upload do PDF
2. Converter
3. Verificar links

**Resultado Esperado**:
- ✅ URLs convertidos para links Markdown
- ✅ Emails convertidos para mailto:
- ✅ Links clicáveis no preview

### Cenário 5: PDF Complexo

**Arquivo**: Documento grande (5-10MB) com múltiplos elementos

**Passos**:
1. Upload do PDF
2. Converter
3. Verificar todos os elementos

**Resultado Esperado**:
- ✅ Conversão completa (< 30s)
- ✅ Todos os elementos detectados
- ✅ Estrutura preservada

### Cenário 6: PDF com Metadados

**Arquivo**: PDF com título, autor, etc.

**Passos**:
1. Upload do PDF
2. Converter
3. Verificar metadados

**Resultado Esperado**:
- ✅ Metadados extraídos
- ✅ Frontmatter gerado
- ✅ Informações exibidas

### Cenário 7: Múltiplas Conversões

**Arquivo**: Vários PDFs diferentes

**Passos**:
1. Converter PDF 1
2. Converter PDF 2
3. Converter PDF 3

**Resultado Esperado**:
- ✅ Cada conversão independente
- ✅ Sem interferência entre conversões
- ✅ Arquivos temporários limpos

---

## ✅ Checklist de Qualidade

### Funcionalidade

- [ ] Upload de PDF funciona (drag & drop)
- [ ] Upload de PDF funciona (seleção)
- [ ] Validação de tipo de arquivo
- [ ] Validação de tamanho
- [ ] Conversão gera Markdown correto
- [ ] Preview renderiza corretamente
- [ ] Código Markdown está correto
- [ ] Metadados são extraídos
- [ ] Copiar para clipboard funciona
- [ ] Download de arquivo funciona

### Formatação

- [ ] Títulos são detectados
- [ ] Listas são detectadas
- [ ] Negrito é aplicado
- [ ] Links são convertidos
- [ ] Emails são convertidos
- [ ] Código é detectado
- [ ] Parágrafos são preservados

### Performance

- [ ] PDFs pequenos (< 1MB): < 3s
- [ ] PDFs médios (1-5MB): < 10s
- [ ] PDFs grandes (5-10MB): < 30s
- [ ] Interface responsiva
- [ ] Sem travamentos

### Usabilidade

- [ ] Interface intuitiva
- [ ] Feedback visual claro
- [ ] Mensagens de erro úteis
- [ ] Loading indicators
- [ ] Responsivo (mobile/tablet/desktop)

### Segurança

- [ ] Apenas PDFs aceitos
- [ ] Limite de tamanho respeitado
- [ ] Arquivos temporários deletados
- [ ] Sem vazamento de memória
- [ ] CORS configurado

### Código

- [ ] Sem erros de lint
- [ ] Testes passam
- [ ] Cobertura adequada
- [ ] Código documentado
- [ ] Boas práticas seguidas

### Documentação

- [ ] README completo
- [ ] Exemplos claros
- [ ] FAQ útil
- [ ] Guias disponíveis
- [ ] Comentários no código

---

## 🐛 Testes de Erro

### Erro 1: Arquivo Inválido

```
Entrada: Arquivo .txt
Resultado Esperado: ❌ "Apenas arquivos PDF são permitidos"
```

### Erro 2: Arquivo Grande

```
Entrada: PDF > 10MB
Resultado Esperado: ❌ "O arquivo é muito grande"
```

### Erro 3: PDF Corrompido

```
Entrada: PDF corrompido
Resultado Esperado: ❌ "Erro ao processar PDF"
```

### Erro 4: Sem Arquivo

```
Entrada: Converter sem arquivo
Resultado Esperado: ❌ "Nenhum arquivo foi enviado"
```

### Erro 5: Servidor Offline

```
Entrada: API não disponível
Resultado Esperado: ❌ "Erro ao converter PDF"
```

---

## 📊 Métricas de Sucesso

### Performance
- ✅ 95% das conversões em < 10s
- ✅ 0% de falhas em PDFs válidos
- ✅ < 100MB uso de memória

### Qualidade
- ✅ 90% de precisão na formatação
- ✅ 100% de PDFs com texto processados
- ✅ 0 erros críticos

### Usabilidade
- ✅ 3 cliques para converter
- ✅ < 5s para entender interface
- ✅ 100% responsivo

---

## 🔄 Testes de Regressão

Após cada mudança, executar:

```bash
# 1. Testes automatizados
npm test

# 2. Lint
npm run lint

# 3. Build
npm run build

# 4. Teste manual básico
# - Upload PDF
# - Converter
# - Download
```

---

## 📝 Relatório de Teste

### Template

```markdown
## Teste: [Nome do Teste]
**Data**: [DD/MM/YYYY]
**Testador**: [Nome]
**Ambiente**: [Dev/Prod]

### Cenário
[Descrição do cenário testado]

### Passos
1. [Passo 1]
2. [Passo 2]
3. [Passo 3]

### Resultado Esperado
[O que deveria acontecer]

### Resultado Obtido
[O que aconteceu]

### Status
- [ ] ✅ Passou
- [ ] ❌ Falhou
- [ ] ⚠️ Parcial

### Observações
[Notas adicionais]

### Screenshots
[Se aplicável]
```

---

## 🎯 Próximos Testes

### Testes Futuros
- [ ] Testes E2E com Cypress
- [ ] Testes de carga (stress test)
- [ ] Testes de segurança
- [ ] Testes de acessibilidade
- [ ] Testes cross-browser

### Melhorias
- [ ] Aumentar cobertura de testes
- [ ] Adicionar testes de integração
- [ ] Automatizar testes de UI
- [ ] CI/CD com testes automáticos

---

**Lembre-se**: Testes são essenciais para garantir qualidade! 🧪

