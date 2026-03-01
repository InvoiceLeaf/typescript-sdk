import { ListParams } from './common';
import type { Space } from './space';

export interface InvoiceTemplate {
  id?: string;
  userId?: string;
  lastUpdate?: number;
  created?: number;
  deleted?: boolean;
  spaceId?: string;
  name?: string;
  description?: string;
  schema?: string;
  basePdf?: string;
  sampleData?: string;
  logoSource?: string;
  logoUrl?: string;
  isDefault?: boolean;
  options?: string;
  space?: Space;
}

export interface InvoiceTemplateCreateDto {
  spaceId?: string;
  name?: string;
  description?: string;
  schema?: string;
  basePdf?: string;
  sampleData?: string;
  isDefault?: boolean;
  options?: string;
}

export interface InvoiceTemplateUpdateDto {
  name?: string;
  description?: string;
  schema?: string;
  basePdf?: string;
  sampleData?: string;
  isDefault?: boolean;
  options?: string;
}

export interface InvoiceTemplatePopulatedDto {
  template?: InvoiceTemplate;
  inputs?: string;
}

export interface InvoiceTemplateListParams extends ListParams {
  spaceId?: string;
}

export interface InvoiceTemplateList {
  items?: InvoiceTemplate[];
  params?: ListParams;
}
