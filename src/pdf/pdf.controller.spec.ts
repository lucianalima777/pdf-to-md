import { Test, TestingModule } from '@nestjs/testing';
import { PdfController } from './pdf.controller';
import { PdfService } from './services/pdf.service';
import { BadRequestException } from '@nestjs/common';

describe('PdfController', () => {
  let controller: PdfController;
  let service: PdfService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [PdfController],
      providers: [
        {
          provide: PdfService,
          useValue: {
            convertToMarkdown: jest.fn(),
          },
        },
      ],
    }).compile();

    controller = module.get<PdfController>(PdfController);
    service = module.get<PdfService>(PdfService);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  describe('testEndpoint', () => {
    it('should return status ok', () => {
      const result = controller.testEndpoint();
      expect(result.status).toBe('ok');
      expect(result.message).toContain('funcionando');
    });
  });

  describe('convertPdfToMarkdown', () => {
    it('should throw BadRequestException when no file is provided', async () => {
      await expect(
        controller.convertPdfToMarkdown(undefined as any),
      ).rejects.toThrow(BadRequestException);
    });

    it('should convert PDF successfully', async () => {
      const mockFile = {
        originalname: 'test.pdf',
        path: '/tmp/test.pdf',
        mimetype: 'application/pdf',
      } as Express.Multer.File;

      const mockResult = {
        markdown: '# Test',
        fileName: 'test.md',
        pageCount: 1,
        metadata: {},
      };

      jest.spyOn(service, 'convertToMarkdown').mockResolvedValue(mockResult);

      const result = await controller.convertPdfToMarkdown(mockFile);
      expect(result).toEqual(mockResult);
      expect(service.convertToMarkdown).toHaveBeenCalledWith(mockFile);
    });
  });
});

