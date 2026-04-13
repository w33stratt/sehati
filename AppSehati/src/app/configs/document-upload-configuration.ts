import { ILayananDocument } from "@app/core/models/gen/iLayananDocument";
import { Upload } from "@app/core/models/gen/upload";
import { UploadType } from "@app/core/models/gen/uploadType";
import { Query } from "@app/core/models/query";
import { Observable } from "rxjs";

export enum DocumentInfoType {
  None = 0,
  Number = 1,
  Date = 2,
  Issuer = 4,
  Description = 8,
  ExpiredDate = 16
}

export interface DocumentUploadConfiguration<T> {
  id?: string;
  title: string;
  data: ILayananDocument;
  accept: string;
  fileType: string;
  size: number;
  uploadType: UploadType;
  documentType: T;
  infoType: number; // PAKAI FLAG BITWISE
  isRequired: boolean;
  multiple?: boolean;
  canAdd?: boolean;
  canRemove?: boolean;
  uploadFn: (model: FormData) => Observable<Upload>;
  downloadFn?: (folder: string, file: string, query?: Query) => Observable<any>;
}