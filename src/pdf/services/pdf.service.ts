import { Injectable, InternalServerErrorException } from '@nestjs/common';
import * as fs from 'fs/promises';
import pdfParse from 'pdf-parse';
import { ConvertedPdfDto, PdfMetadata } from '../models/converted-pdf.dto';
import { MarkdownConverterService } from './markdown-converter.service';

@Injectable()
export class PdfService {
  constructor(
    private readonly markdownConverter: MarkdownConverterService,
  ) {}

  async convertToMarkdown(file: Express.Multer.File): Promise<ConvertedPdfDto> {
    try {
      const dataBuffer = await fs.readFile(file.path);
      const pdfData = await pdfParse(dataBuffer);

      // Extrair metadados
      const metadata: PdfMetadata = {
        title: pdfData.info?.Title,
        author: pdfData.info?.Author,
        subject: pdfData.info?.Subject,
        creator: pdfData.info?.Creator,
        producer: pdfData.info?.Producer,
        creationDate: pdfData.info?.CreationDate,
        modificationDate: pdfData.info?.ModDate,
      };

      // Converter o texto para Markdown
      const markdown = this.markdownConverter.convertTextToMarkdown(
        pdfData.text,
        metadata,
      );

      // Limpar arquivo temporário
      await fs.unlink(file.path).catch(() => {
        // Ignorar erro se arquivo não existir
      });

      return {
        markdown,
        fileName: file.originalname.replace('.pdf', '.md'),
        pageCount: pdfData.numpages,
        metadata,
      };
    } catch (error) {
      // Tentar limpar arquivo em caso de erro
      await fs.unlink(file.path).catch(() => {
        // Ignorar erro
      });

      throw new InternalServerErrorException(
        `Erro ao processar PDF: ${error.message}`,
      );
    }
  }

  async convertMultipleToMarkdown(
    files: Express.Multer.File[],
  ): Promise<ConvertedPdfDto[]> {
    const results: ConvertedPdfDto[] = [];
    const errors: string[] = [];

    for (const file of files) {
      try {
        const result = await this.convertToMarkdown(file);
        results.push(result);
      } catch (error) {
        errors.push(`${file.originalname}: ${error.message}`);
        // Continuar processando os outros arquivos
      }
    }

    if (errors.length > 0 && results.length === 0) {
      throw new InternalServerErrorException(
        `Erro ao processar todos os PDFs: ${errors.join(', ')}`,
      );
    }

    return results;
  }
}

