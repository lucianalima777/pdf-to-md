export interface ConvertedPdfDto {
  markdown: string;
  fileName: string;
  pageCount: number;
  metadata: PdfMetadata;
}

export interface PdfMetadata {
  title?: string;
  author?: string;
  subject?: string;
  creator?: string;
  producer?: string;
  creationDate?: string;
  modificationDate?: string;
}

