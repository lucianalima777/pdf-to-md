import { Test, TestingModule } from '@nestjs/testing';
import { MarkdownConverterService } from './markdown-converter.service';

describe('MarkdownConverterService', () => {
  let service: MarkdownConverterService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [MarkdownConverterService],
    }).compile();

    service = module.get<MarkdownConverterService>(MarkdownConverterService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('convertTextToMarkdown', () => {
    it('should convert simple text to markdown', () => {
      const text = 'Hello World';
      const metadata = {};
      const result = service.convertTextToMarkdown(text, metadata);
      
      expect(result).toContain('Hello World');
    });

    it('should add frontmatter when metadata is provided', () => {
      const text = 'Content';
      const metadata = {
        title: 'Test Document',
        author: 'Test Author',
      };
      
      const result = service.convertTextToMarkdown(text, metadata);
      
      expect(result).toContain('---');
      expect(result).toContain('title: "Test Document"');
      expect(result).toContain('author: "Test Author"');
    });

    it('should detect and format headings', () => {
      const text = 'INTRODUCTION\n\nThis is content.';
      const metadata = {};
      
      const result = service.convertTextToMarkdown(text, metadata);
      
      expect(result).toContain('# INTRODUCTION');
    });

    it('should detect and format lists', () => {
      const text = '- Item 1\n- Item 2\n- Item 3';
      const metadata = {};
      
      const result = service.convertTextToMarkdown(text, metadata);
      
      expect(result).toContain('- Item 1');
      expect(result).toContain('- Item 2');
    });

    it('should format URLs as links', () => {
      const text = 'Visit https://example.com for more info';
      const metadata = {};
      
      const result = service.convertTextToMarkdown(text, metadata);
      
      expect(result).toContain('[https://example.com](https://example.com)');
    });

    it('should format emails as mailto links', () => {
      const text = 'Contact us at test@example.com';
      const metadata = {};
      
      const result = service.convertTextToMarkdown(text, metadata);
      
      expect(result).toContain('[test@example.com](mailto:test@example.com)');
    });
  });
});

