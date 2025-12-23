import {
  Controller,
  Post,
  UploadedFile,
  UploadedFiles,
  UseInterceptors,
  BadRequestException,
  Get,
} from '@nestjs/common';
import { FileInterceptor, FilesInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import { extname } from 'path';
import { PdfService } from './services/pdf.service';
import { ConvertedPdfDto } from './models/converted-pdf.dto';

@Controller('api/pdf')
export class PdfController {
  constructor(private readonly pdfService: PdfService) {}

  @Get('test')
  testEndpoint(): { status: string; message: string } {
    return {
      status: 'ok',
      message: 'PDF Converter API está funcionando!',
    };
  }

  @Post('convert')
  @UseInterceptors(
    FileInterceptor('file', {
      storage: diskStorage({
        destination: './uploads',
        filename: (req, file, callback) => {
          const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
          const ext = extname(file.originalname);
          callback(null, `${file.fieldname}-${uniqueSuffix}${ext}`);
        },
      }),
      fileFilter: (req, file, callback) => {
        if (file.mimetype !== 'application/pdf') {
          return callback(
            new BadRequestException('Apenas arquivos PDF são permitidos'),
            false,
          );
        }
        callback(null, true);
      },
      limits: {
        fileSize: 10 * 1024 * 1024, // 10MB
      },
    }),
  )
  async convertPdfToMarkdown(
    @UploadedFile() file: Express.Multer.File,
  ): Promise<ConvertedPdfDto> {
    if (!file) {
      throw new BadRequestException('Nenhum arquivo foi enviado');
    }

    return await this.pdfService.convertToMarkdown(file);
  }

  @Post('convert-multiple')
  @UseInterceptors(
    FilesInterceptor('files', 10, {
      storage: diskStorage({
        destination: './uploads',
        filename: (req, file, callback) => {
          const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
          const ext = extname(file.originalname);
          callback(null, `${file.fieldname}-${uniqueSuffix}${ext}`);
        },
      }),
      fileFilter: (req, file, callback) => {
        if (file.mimetype !== 'application/pdf') {
          return callback(
            new BadRequestException('Apenas arquivos PDF são permitidos'),
            false,
          );
        }
        callback(null, true);
      },
      limits: {
        fileSize: 10 * 1024 * 1024, // 10MB por arquivo
      },
    }),
  )
  async convertMultiplePdfs(
    @UploadedFiles() files: Express.Multer.File[],
  ): Promise<ConvertedPdfDto[]> {
    if (!files || files.length === 0) {
      throw new BadRequestException('Nenhum arquivo foi enviado');
    }

    return await this.pdfService.convertMultipleToMarkdown(files);
  }
}

