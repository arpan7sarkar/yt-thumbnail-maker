export type AspectRatio = '16:9' | '9:16';

export interface UploadedFile {
  base64: string;
  preview: string;
  mimeType: string;
  name: string;
}
