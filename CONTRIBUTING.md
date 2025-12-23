# 🤝 Guia de Contribuição

Obrigado por considerar contribuir com o PDF to Markdown Converter! Este documento fornece diretrizes para contribuir com o projeto.

## 📋 Índice

- [Código de Conduta](#código-de-conduta)
- [Como Contribuir](#como-contribuir)
- [Padrões de Código](#padrões-de-código)
- [Processo de Pull Request](#processo-de-pull-request)
- [Reportar Bugs](#reportar-bugs)
- [Sugerir Melhorias](#sugerir-melhorias)

## 🤝 Código de Conduta

Este projeto adere a um código de conduta. Ao participar, espera-se que você mantenha esse código.

- Seja respeitoso e inclusivo
- Aceite críticas construtivas
- Foque no que é melhor para a comunidade
- Mostre empatia com outros membros

## 🚀 Como Contribuir

### 1. Fork o Projeto

```bash
# Clone seu fork
git clone https://github.com/seu-usuario/pdf-to-md.git
cd pdf-to-md
```

### 2. Crie uma Branch

```bash
git checkout -b feature/minha-feature
# ou
git checkout -b fix/meu-bugfix
```

### 3. Faça suas Alterações

Siga os [Padrões de Código](#padrões-de-código) descritos abaixo.

### 4. Teste suas Alterações

```bash
# Execute os testes
npm test

# Verifique o lint
npm run lint

# Teste manualmente
npm run start:dev
```

### 5. Commit suas Alterações

Use mensagens de commit claras e descritivas:

```bash
git commit -m "feat: adiciona suporte para tabelas complexas"
git commit -m "fix: corrige conversão de listas aninhadas"
git commit -m "docs: atualiza README com novos exemplos"
```

### 6. Push para o GitHub

```bash
git push origin feature/minha-feature
```

### 7. Abra um Pull Request

Vá para o repositório original e clique em "New Pull Request".

## 📝 Padrões de Código

### TypeScript

Seguimos as diretrizes do projeto:

#### Princípios Básicos

- Use inglês para código e documentação técnica
- Sempre declare tipos (evite `any`)
- Use JSDoc para classes e métodos públicos
- Não deixe linhas em branco dentro de funções
- Um export por arquivo

#### Nomenclatura

```typescript
// Classes: PascalCase
class PdfConverter {}

// Variáveis e funções: camelCase
const fileName = 'document.pdf';
function convertPdf() {}

// Constantes: UPPERCASE
const MAX_FILE_SIZE = 10485760;

// Arquivos: kebab-case
// pdf-converter.service.ts
```

#### Funções

```typescript
// Funções curtas com propósito único
// Menos de 20 instruções
const calculateFileSize = (bytes: number): string => {
  const kb = bytes / 1024;
  return `${kb.toFixed(2)} KB`;
};

// Use early returns
const validateFile = (file: File): boolean => {
  if (!file) return false;
  if (file.size > MAX_FILE_SIZE) return false;
  return true;
};
```

#### Classes

```typescript
// Siga SOLID
// Prefira composição sobre herança
// Declare interfaces para contratos
interface IConverter {
  convert(input: string): string;
}

class MarkdownConverter implements IConverter {
  convert(input: string): string {
    // Implementação
    return '';
  }
}
```

### Testes

```typescript
// Siga Arrange-Act-Assert
describe('PdfService', () => {
  it('should convert PDF to markdown', async () => {
    // Arrange
    const mockFile = createMockFile();
    const expectedResult = { markdown: '# Test' };

    // Act
    const actualResult = await service.convert(mockFile);

    // Assert
    expect(actualResult).toEqual(expectedResult);
  });
});
```

### HTML/CSS

```html
<!-- Use TailwindCSS para estilização -->
<div class="bg-white rounded-lg shadow-lg p-8">
  <h2 class="text-2xl font-bold text-gray-800 mb-6">Título</h2>
</div>

<!-- Evite CSS inline -->
<!-- ❌ Não faça -->
<div style="background: white; padding: 20px;">

<!-- ✅ Faça -->
<div class="bg-white p-5">
```

### JavaScript

```javascript
// Use const/let, nunca var
const API_URL = '/api/pdf/convert';
let isLoading = false;

// Use arrow functions
const handleClick = () => {
  console.log('Clicked');
};

// Use async/await em vez de .then()
const fetchData = async () => {
  try {
    const response = await fetch(API_URL);
    const data = await response.json();
    return data;
  } catch (error) {
    console.error(error);
  }
};
```

## 🔄 Processo de Pull Request

### Checklist

Antes de submeter um PR, verifique:

- [ ] O código segue os padrões do projeto
- [ ] Todos os testes passam (`npm test`)
- [ ] Não há erros de lint (`npm run lint`)
- [ ] A documentação foi atualizada (se necessário)
- [ ] Novos testes foram adicionados (se necessário)
- [ ] O commit message é claro e descritivo
- [ ] O PR tem uma descrição clara do que foi alterado

### Template de PR

```markdown
## Descrição
Breve descrição das alterações.

## Tipo de Mudança
- [ ] Bug fix
- [ ] Nova feature
- [ ] Breaking change
- [ ] Documentação

## Como Testar
1. Passo 1
2. Passo 2
3. Resultado esperado

## Screenshots (se aplicável)
Cole screenshots aqui

## Checklist
- [ ] Testes passam
- [ ] Lint passa
- [ ] Documentação atualizada
```

## 🐛 Reportar Bugs

### Antes de Reportar

1. Verifique se o bug já foi reportado
2. Teste na versão mais recente
3. Colete informações sobre o ambiente

### Template de Bug Report

```markdown
## Descrição do Bug
Descrição clara e concisa do bug.

## Como Reproduzir
1. Vá para '...'
2. Clique em '...'
3. Role até '...'
4. Veja o erro

## Comportamento Esperado
O que deveria acontecer.

## Comportamento Atual
O que está acontecendo.

## Screenshots
Se aplicável, adicione screenshots.

## Ambiente
- OS: [e.g. Ubuntu 22.04]
- Node.js: [e.g. 18.0.0]
- Browser: [e.g. Chrome 120]

## Informações Adicionais
Qualquer outra informação relevante.
```

## 💡 Sugerir Melhorias

### Template de Feature Request

```markdown
## Descrição da Feature
Descrição clara da feature sugerida.

## Problema que Resolve
Qual problema esta feature resolve?

## Solução Proposta
Como você imagina que funcione?

## Alternativas Consideradas
Outras soluções que você considerou?

## Informações Adicionais
Contexto adicional, mockups, etc.
```

## 🎯 Áreas que Precisam de Ajuda

### Alta Prioridade
- [ ] Implementar OCR para PDFs escaneados
- [ ] Melhorar conversão de tabelas
- [ ] Adicionar extração de imagens
- [ ] Suporte a múltiplos arquivos

### Média Prioridade
- [ ] Melhorar detecção de títulos
- [ ] Adicionar mais testes
- [ ] Otimizar performance
- [ ] Internacionalização (i18n)

### Baixa Prioridade
- [ ] Temas customizáveis
- [ ] Histórico de conversões
- [ ] Autenticação de usuários
- [ ] API REST completa

## 📚 Recursos Úteis

### Documentação
- [NestJS Docs](https://docs.nestjs.com/)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [TailwindCSS Docs](https://tailwindcss.com/docs)

### Ferramentas
- [pdf-parse](https://www.npmjs.com/package/pdf-parse)
- [turndown](https://github.com/mixmark-io/turndown)
- [Jest](https://jestjs.io/)

## 🙏 Agradecimentos

Obrigado por contribuir! Cada contribuição, grande ou pequena, é valiosa.

## ❓ Dúvidas?

Se tiver dúvidas, sinta-se à vontade para:
- Abrir uma issue
- Entrar em contato com os mantenedores
- Consultar a documentação

---

**Lembre-se**: Contribuições não são apenas código! Documentação, testes, design, e feedback também são muito valiosos.

