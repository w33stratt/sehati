import { Component, OnInit, OnDestroy } from '@angular/core';
import { VerifyDocumentResponseDto } from "@app/core/models/gen/verifyDocumentResponseDto";
import { pdfDefaultOptions } from 'ngx-extended-pdf-viewer';
import { forkJoin, Subject, take } from 'rxjs';
import { VerifyDocumentService } from '../../services/verify-document.service';

@Component({
  selector: 'app-verify-document-detail',
  templateUrl: './verify-document-detail.component.html',
  styleUrls: ['./verify-document-detail.component.less']
})
export class VerifyDocumentDetailComponent implements OnInit, OnDestroy {
  destroyed$: Subject<void> = new Subject();

  verifyDocumentResponse: VerifyDocumentResponseDto;
  pdfSrc: any;

  constructor(
    private verifyDocumentService: VerifyDocumentService
  ) {
    pdfDefaultOptions.assetsFolder = 'assets';
  }

  ngOnInit(): void {
    forkJoin([
        this.verifyDocumentService.getVerifyResponse$.pipe(take(1)), 
        this.verifyDocumentService.getFileBuffer$.pipe(take(1))
      ])
      .pipe(take(1))
      .subscribe(([response, fileBuffer]) => {
        this.verifyDocumentResponse = response;
        this.pdfSrc = fileBuffer;
      });
  }

  ngOnDestroy(): void {
    this.destroyed$.next();
    this.destroyed$.complete();
  }

  extractDn(key: string, text: string) {
    let regex = new RegExp(`(?<=${key}=)(.*?)(?=,|$)`, 'g')
    return regex.exec(text)?.[0] || '-';
  }
}
