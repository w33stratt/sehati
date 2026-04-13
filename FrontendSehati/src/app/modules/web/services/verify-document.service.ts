import { Injectable } from "@angular/core";
import { VerifyDocumentResponseDto } from "@app/core/models/gen/verifyDocumentResponseDto";
import { ReplaySubject } from "rxjs";

@Injectable({
  providedIn: 'root'
})
export class VerifyDocumentService {
  private verifyResponse$ = new ReplaySubject<VerifyDocumentResponseDto>(1);
  getVerifyResponse$ = this.verifyResponse$.asObservable();

  private fileBuffer$ = new ReplaySubject<string | ArrayBuffer>(1);
  getFileBuffer$ = this.fileBuffer$.asObservable();

  constructor() { }

  setVerifyResponse(verifyResponse: VerifyDocumentResponseDto) {
    this.verifyResponse$.next(verifyResponse);
  }

  setFileBuffer(fileBuffer: string | ArrayBuffer) {
    this.fileBuffer$.next(fileBuffer);
  }
}