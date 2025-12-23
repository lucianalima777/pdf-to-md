# ❓ Perguntas Frequentes (FAQ)

## 📋 Geral

### O que é o PDF to Markdown Converter?

É uma ferramenta que converte arquivos PDF para formato Markdown, preservando a formatação original do documento (títulos, listas, negrito, etc.).

### É gratuito?

Sim! Este é um projeto open source e completamente gratuito.

### Preciso instalar algo?

Sim, você precisa ter Node.js (versão 18 ou superior) instalado. Depois, basta instalar as dependências com `npm install`.

### Funciona offline?

Sim! Uma vez instalado, funciona completamente offline. Não envia dados para servidores externos.

---

## 🔧 Instalação e Configuração

### Como instalo o projeto?

```bash
# 1. Clone ou baixe o projeto
cd pdf-to-md

# 2. Instale as dependências
npm install

# 3. Crie a pasta de uploads
mkdir uploads

# 4. Inicie o servidor
npm run start:dev
```

### Qual versão do Node.js preciso?

Node.js versão 18 ou superior. Verifique com:

```bash
node --version
```

### A porta 3001 já está em uso, como mudar?

Edite `src/main.ts` ou defina a variável de ambiente:

```bash
PORT=3000 npm run start:dev
```

### Como faço deploy em produção?

```bash
# 1. Build do projeto
npm run build

# 2. Inicie em modo produção
npm run start:prod
```

---

## 📄 Uso

### Quais tipos de arquivo são suportados?

Apenas arquivos PDF (`.pdf`). O arquivo deve ter no máximo 10MB.

### Funciona com PDFs escaneados?

Parcialmente. PDFs escaneados (que são apenas imagens) têm suporte limitado, pois não implementamos OCR (reconhecimento óptico de caracteres) ainda.

### Como faço upload de um PDF?

Existem duas formas:
1. **Drag & Drop**: Arraste o arquivo para a área de upload
2. **Seleção**: Clique em "Selecionar Arquivo" e escolha o PDF

### Posso converter múltiplos arquivos de uma vez?

Não na versão atual. Você precisa converter um arquivo por vez.

### O que acontece com meu PDF após a conversão?

O arquivo é processado e então automaticamente deletado do servidor. Não armazenamos seus arquivos.

---

## 🎨 Formatação

### Quais elementos de formatação são preservados?

- ✅ Títulos (H1, H2, H3)
- ✅ Listas (numeradas e não numeradas)
- ✅ Texto em negrito
- ✅ Links e URLs
- ✅ Endereços de email
- ✅ Blocos de código
- ✅ Parágrafos
- ⚠️ Tabelas (suporte básico)
- ❌ Imagens (não extraídas ainda)

### Por que a formatação não ficou perfeita?

PDFs são formatos complexos e a conversão pode não ser 100% perfeita. Fatores que afetam:
- Estrutura do PDF original
- Fontes e formatações especiais
- Tabelas complexas
- Imagens e gráficos

### Como melhorar o resultado da conversão?

1. Use PDFs com texto selecionável (não escaneados)
2. PDFs com estrutura clara (títulos bem definidos)
3. Formatação consistente no documento original
4. Edite o Markdown gerado se necessário

### Posso editar o Markdown antes de baixar?

Atualmente não há editor embutido, mas você pode:
1. Copiar o Markdown
2. Colar em seu editor favorito
3. Fazer as edições necessárias

---

## 🐛 Problemas Comuns

### Erro: "Apenas arquivos PDF são permitidos"

**Causa**: O arquivo não é um PDF válido ou está corrompido.

**Solução**:
- Verifique se o arquivo tem extensão `.pdf`
- Tente abrir o PDF em um leitor para confirmar que não está corrompido
- Tente converter o PDF para um novo PDF

### Erro: "O arquivo é muito grande"

**Causa**: O arquivo excede o limite de 10MB.

**Solução**:
- Comprima o PDF usando ferramentas online
- Divida o PDF em partes menores
- Ou aumente o limite em `src/pdf/pdf.controller.ts`

### Erro: "Erro ao processar PDF"

**Causa**: Pode ser um PDF protegido, corrompido ou com formato não suportado.

**Solução**:
- Remova a proteção do PDF
- Tente salvar o PDF novamente
- Verifique se o PDF não está corrompido

### O resultado está vazio ou com pouco conteúdo

**Causa**: Provavelmente é um PDF escaneado (apenas imagens).

**Solução**:
- Use um software de OCR primeiro
- Ou aguarde a implementação de OCR no projeto

### A conversão está muito lenta

**Causa**: Arquivo muito grande ou complexo.

**Solução**:
- Divida o PDF em partes menores
- Feche outros programas para liberar memória
- Aguarde pacientemente (PDFs grandes podem demorar)

---

## 🔌 API

### Como uso a API programaticamente?

```bash
curl -X POST http://localhost:3001/api/pdf/convert \
  -F "file=@documento.pdf"
```

### Quais são os endpoints disponíveis?

1. **GET** `/api/pdf/test` - Health check
2. **POST** `/api/pdf/convert` - Conversão de PDF

### Qual o formato da resposta?

```json
{
  "markdown": "# Título\n\nConteúdo...",
  "fileName": "documento.md",
  "pageCount": 5,
  "metadata": {
    "title": "Título",
    "author": "Autor",
    "subject": "Assunto"
  }
}
```

### Posso usar em outro projeto?

Sim! A API é RESTful e pode ser consumida por qualquer cliente HTTP.

---

## 🔐 Segurança e Privacidade

### Meus arquivos são armazenados?

Não! Os arquivos são processados e imediatamente deletados. Não há armazenamento permanente.

### Os dados são enviados para algum servidor externo?

Não! Todo o processamento é feito localmente na sua máquina.

### É seguro usar com documentos confidenciais?

Sim, desde que você esteja rodando localmente. Os arquivos não saem da sua máquina.

### Posso usar em uma rede corporativa?

Sim! Você pode instalar e rodar em servidores internos.

---

## 🚀 Performance

### Quanto tempo demora a conversão?

Depende do tamanho e complexidade do PDF:
- PDFs pequenos (< 1MB): 1-3 segundos
- PDFs médios (1-5MB): 3-10 segundos
- PDFs grandes (5-10MB): 10-30 segundos

### Qual o tamanho máximo de arquivo?

Por padrão, 10MB. Você pode alterar em `src/pdf/pdf.controller.ts`.

### Quantos arquivos posso converter?

Ilimitado! Mas um por vez na interface web.

---

## 🛠️ Desenvolvimento

### Como contribuo com o projeto?

Veja o [CONTRIBUTING.md](CONTRIBUTING.md) para detalhes.

### Como reporto um bug?

Abra uma issue no repositório com:
- Descrição do problema
- Passos para reproduzir
- Ambiente (OS, Node.js version)
- Screenshots se possível

### Como sugiro uma nova feature?

Abra uma issue descrevendo:
- O que você gostaria de ver
- Por que seria útil
- Como você imagina que funcionaria

### Posso usar em projetos comerciais?

Sim! O projeto é open source sob licença MIT.

---

## 📚 Recursos Adicionais

### Onde encontro mais exemplos?

Veja [EXAMPLES.md](EXAMPLES.md) para exemplos detalhados.

### Há documentação da API?

Sim, veja o [README.md](README.md) seção "API Endpoints".

### Como funciona internamente?

Veja [PROJECT_STRUCTURE.md](PROJECT_STRUCTURE.md) para detalhes da arquitetura.

### Quais tecnologias são usadas?

- **Backend**: NestJS, TypeScript, pdf-parse, turndown
- **Frontend**: HTML, JavaScript, TailwindCSS
- **Testes**: Jest

---

## 🔮 Futuro

### Quais features estão planejadas?

- [ ] OCR para PDFs escaneados
- [ ] Extração de imagens
- [ ] Suporte a tabelas complexas
- [ ] Múltiplos arquivos
- [ ] Autenticação
- [ ] Histórico de conversões

### Quando terá OCR?

Está no roadmap, mas ainda não há data definida. Contribuições são bem-vindas!

### Vai ter versão mobile?

Não está nos planos imediatos, mas a interface web é responsiva.

### Vai ter versão desktop (Electron)?

Possível no futuro. Por enquanto, funciona no navegador.

---

## 💬 Suporte

### Onde posso pedir ajuda?

1. Consulte esta FAQ
2. Leia o [README.md](README.md)
3. Abra uma issue no repositório
4. Entre em contato com os mantenedores

### Encontrei um bug, e agora?

1. Verifique se já foi reportado
2. Se não, abra uma issue detalhada
3. Inclua passos para reproduzir
4. Adicione screenshots se possível

### Tenho uma dúvida não listada aqui

Abra uma issue com a tag "question" ou entre em contato.

---

## 📝 Notas

### Limitações Conhecidas

1. PDFs escaneados têm suporte limitado (sem OCR)
2. Tabelas complexas podem não converter perfeitamente
3. Imagens não são extraídas (apenas texto)
4. Algumas formatações específicas podem ser perdidas
5. Um arquivo por vez na interface web

### Melhores Práticas

1. Use PDFs com texto selecionável
2. Mantenha estrutura clara no PDF original
3. Revise o Markdown gerado
4. Faça ajustes manuais se necessário
5. Teste com PDFs pequenos primeiro

---

**Não encontrou sua resposta?** Abra uma issue ou entre em contato!

