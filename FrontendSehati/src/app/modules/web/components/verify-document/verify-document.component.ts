import { Component, OnDestroy, OnInit } from '@angular/core';
import { Router } from "@angular/router";
import { ServiceDocumentService } from "@app/core/services/portal/serviceDocument.service";
import { NzNotificationService } from "ng-zorro-antd/notification";
import { NzUploadFile } from 'ng-zorro-antd/upload';
import { VerifyDocumentService } from '../../services/verify-document.service';
import { SharedService } from '@app/core/services/shared.service';

@Component({
  selector: 'app-verify-document',
  templateUrl: './verify-document.component.html',
  styleUrls: ['./verify-document.component.less']
})
export class VerifyDocumentComponent implements OnInit, OnDestroy {
  isVerifying: boolean = false;

  constructor(
    private router: Router,
    private notification: NzNotificationService,
    private serviceDocument: ServiceDocumentService,        
    private verifyDocumentService: VerifyDocumentService,
    private sharedService: SharedService
  ) {
  }

  ngOnInit(): void {    
    this.sharedService.setTitle("Verifikasi Dokumen");
  }

  ngOnDestroy(): void {
    this.sharedService.setTitle(null);
  }

  verifyDocument(file: NzUploadFile, fileBuffer: string | ArrayBuffer) {
    let formData = new FormData();
    formData.append('file', file as any);
    formData.append('fileName', file.name);

    this.isVerifying = true;
    this.serviceDocument
      .verifyAsync(formData)
      .subscribe({
        next: (data) => {
          this.verifyDocumentService.setVerifyResponse(data);
          this.verifyDocumentService.setFileBuffer(fileBuffer);
          this.router.navigate(['/verify-document-detail']);
          this.isVerifying = false;
        },
        error: (error) => {
          let message = error.error?.detail || 'Verifikasi gagal.';
          this.notification.error(null, message);
          this.isVerifying = false;
        }
      });
  }

  handleBeforeUpload = (file: NzUploadFile) => {
    if (file.type !== 'application/pdf') {
      this.notification.error(null, "Harap hanya pilih dokumen pdf.");
      return false;
    }

    let fileBuffer: string | ArrayBuffer;
    if (typeof (FileReader) !== 'undefined') {
      let reader = new FileReader();
      reader.onload = (e: ProgressEvent<FileReader>) => {
        fileBuffer = e.target.result;
      };
      reader.readAsArrayBuffer(file as any);
    }

    file && this.verifyDocument(file, fileBuffer);
    return false;
  }

}
