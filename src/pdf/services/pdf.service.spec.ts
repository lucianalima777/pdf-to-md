import { Test, TestingModule } from '@nestjs/testing';
import { PdfService } from './pdf.service';
import { MarkdownConverterService } from './markdown-converter.service';
import { InternalServerErrorException } from '@nestjs/common';

describe('PdfService', () => {
  let service: PdfService;
  let markdownConverter: MarkdownConverterService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        PdfService,
        {
          provide: MarkdownConverterService,
          useValue: {
            convertTextToMarkdown: jest.fn(),
          },
        },
      ],
    }).compile();

    service = module.get<PdfService>(PdfService);
    markdownConverter = module.get<MarkdownConverterService>(
      MarkdownConverterService,
    );
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('convertToMarkdown', () => {
    it('should throw InternalServerErrorException on error', async () => {
      const mockFile = {
        originalname: 'test.pdf',
        path: '/invalid/path.pdf',
        mimetype: 'application/pdf',
      } as Express.Multer.File;

      await expect(service.convertToMarkdown(mockFile)).rejects.toThrow(
        InternalServerErrorException,
      );
    });
  });
});

