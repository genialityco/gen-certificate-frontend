export interface Template {
  _id: string;
  name: string;
  description?: string;
  backgroundUrl: string;
  width: number;
  height: number;
  status: 'ACTIVE' | 'INACTIVE';
  createdAt: Date;
  updatedAt: Date;
}

export interface TemplateField {
  _id?: string;
  name: string;
  label: string;
  type: 'text' | 'email' | 'date' | 'number';
  placeholder?: string;
  required: boolean;
  xPosition: number;
  yPosition: number;
  fontSize: number;
  color: string;
}

export interface Certificate {
  _id: string;
  templateId: string;
  data?: Record<string, unknown>;
  format?: 'PNG' | 'PDF';
  filePath?: string;
  fileUrl?: string;
  status: 'PENDING' | 'COMPLETED' | 'FAILED';
  errorMessage?: string;
  generatedAt?: Date;
  createdAt?: string | Date;
  updatedAt?: Date;
}

export interface CertificateField {
  id: string;
  name: string;
  value: string;
  x: number;
  y: number;
  fontSize: number;
  fontFamily: string;
  color: string;
}

export interface CreateCertificatePayload {
  templateId: string;
  format: 'PNG' | 'PDF';
  data: Record<string, unknown>;
}
