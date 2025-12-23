import { Module } from '@nestjs/common';
import { PdfController } from './pdf.controller';
import { PdfService } from './services/pdf.service';
import { MarkdownConverterService } from './services/markdown-converter.service';

@Module({
  controllers: [PdfController],
  providers: [PdfService, MarkdownConverterService],
})
export class PdfModule {}

