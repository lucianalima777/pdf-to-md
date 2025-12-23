import { Injectable } from '@nestjs/common';
import TurndownService from 'turndown';
import { PdfMetadata } from '../models/converted-pdf.dto';

@Injectable()
export class MarkdownConverterService {
  private readonly turndownService: TurndownService;

  constructor() {
    this.turndownService = new TurndownService({
      headingStyle: 'atx',
      codeBlockStyle: 'fenced',
      bulletListMarker: '-',
      emDelimiter: '_',
      strongDelimiter: '**',
      linkStyle: 'inlined',
    });
  }

  convertTextToMarkdown(text: string, metadata: PdfMetadata): string {
    let markdown = '';

    // Adicionar metadados como frontmatter
    if (metadata.title || metadata.author) {
      markdown += '---\n';
      if (metadata.title) {
        markdown += `title: "${metadata.title}"\n`;
      }
      if (metadata.author) {
        markdown += `author: "${metadata.author}"\n`;
      }
      if (metadata.subject) {
        markdown += `subject: "${metadata.subject}"\n`;
      }
      if (metadata.creationDate) {
        markdown += `date: "${metadata.creationDate}"\n`;
      }
      markdown += '---\n\n';
    }

    // Processar o texto
    const processedText = this.processText(text);
    markdown += processedText;

    return markdown;
  }

  private processText(text: string): string {
    // Dividir em linhas
    const lines = text.split('\n');
    const processedLines: string[] = [];
    
    let inCodeBlock = false;
    let inList = false;

    for (let i = 0; i < lines.length; i++) {
      const line = lines[i].trim();
      
      if (!line) {
        processedLines.push('');
        inList = false;
        continue;
      }

      // Detectar blocos de código (linhas com muito espaçamento ou caracteres especiais)
      if (this.isCodeLine(line)) {
        if (!inCodeBlock) {
          processedLines.push('```');
          inCodeBlock = true;
        }
        processedLines.push(line);
        continue;
      } else if (inCodeBlock) {
        processedLines.push('```');
        inCodeBlock = false;
      }

      // Detectar títulos (linhas em MAIÚSCULAS ou que parecem títulos)
      if (this.isHeading(line, i > 0 ? lines[i - 1] : '')) {
        const level = this.getHeadingLevel(line);
        processedLines.push(`${'#'.repeat(level)} ${line}`);
        inList = false;
        continue;
      }

      // Detectar listas
      if (this.isListItem(line)) {
        const indent = this.getListIndent(line);
        const cleanLine = line.replace(/^[\s\-\*\•\◦\▪\▫]+/, '').trim();
        processedLines.push(`${'  '.repeat(indent)}- ${cleanLine}`);
        inList = true;
        continue;
      }

      // Detectar texto em negrito (MAIÚSCULAS no meio do texto)
      const formattedLine = this.formatInlineStyles(line);
      
      // Linha normal
      if (inList && !this.isListItem(line)) {
        processedLines.push(`  ${formattedLine}`);
      } else {
        processedLines.push(formattedLine);
      }
    }

    // Fechar bloco de código se ainda estiver aberto
    if (inCodeBlock) {
      processedLines.push('```');
    }

    return processedLines.join('\n');
  }

  private isCodeLine(line: string): boolean {
    // Detectar linhas que parecem código
    const codePatterns = [
      /^[\s]{4,}/, // Linhas com muita indentação
      /[{}[\]();].*[{}[\]();]/, // Múltiplos caracteres de código
      /^\s*[\w]+\s*[=:]\s*/, // Atribuições
      /^[\s]*[<>\/]/, // Tags HTML/XML
    ];

    return codePatterns.some(pattern => pattern.test(line));
  }

  private isHeading(line: string, previousLine: string): boolean {
    // Linha muito curta (provável título)
    if (line.length < 60 && line.length > 3) {
      // Maioria em maiúsculas
      const upperCount = (line.match(/[A-Z]/g) || []).length;
      const letterCount = (line.match(/[a-zA-Z]/g) || []).length;
      
      if (letterCount > 0 && upperCount / letterCount > 0.6) {
        return true;
      }

      // Linha anterior vazia e linha atual não termina com pontuação comum
      if (!previousLine.trim() && !/[,;]$/.test(line)) {
        return true;
      }
    }

    return false;
  }

  private getHeadingLevel(line: string): number {
    // Determinar nível do título baseado em características
    if (line.length < 20) return 1;
    if (line.length < 40) return 2;
    return 3;
  }

  private isListItem(line: string): boolean {
    // Detectar itens de lista
    const listPatterns = [
      /^[\s]*[-\*\•\◦\▪\▫]\s+/, // Marcadores comuns
      /^[\s]*\d+[\.\)]\s+/, // Listas numeradas
      /^[\s]*[a-z][\.\)]\s+/i, // Listas alfabéticas
    ];

    return listPatterns.some(pattern => pattern.test(line));
  }

  private getListIndent(line: string): number {
    const leadingSpaces = line.match(/^[\s]*/)?.[0].length || 0;
    return Math.floor(leadingSpaces / 2);
  }

  private formatInlineStyles(line: string): string {
    let formatted = line;

    // Detectar palavras em MAIÚSCULAS (possível negrito)
    formatted = formatted.replace(
      /\b([A-Z]{2,})\b/g,
      (match) => `**${match}**`,
    );

    // Detectar URLs
    formatted = formatted.replace(
      /(https?:\/\/[^\s]+)/g,
      (match) => `[${match}](${match})`,
    );

    // Detectar emails
    formatted = formatted.replace(
      /\b([a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,})\b/g,
      (match) => `[${match}](mailto:${match})`,
    );

    return formatted;
  }
}

