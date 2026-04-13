import { Component, Input, OnChanges, OnDestroy, OnInit, SimpleChanges } from '@angular/core';
import { DockInfoConfig, getDockInfoDict } from '@app/configs/dock-info-config';
import { DocumentUploadConfiguration } from '@app/configs/document-upload-configuration';
import { getAllTuksDocumentTypes, getTuksDocumentConfigurations } from '@app/configs/tuks/tuks-document.config';
import { Tuks } from '@app/core/models/gen/tuks';
import { TuksDocumentType } from '@app/core/models/gen/tuksDocumentType';
import { Upload } from '@app/core/models/gen/upload';
import { TuksService } from '@app/core/services/sehati/tuks.service';

@Component({
  selector: 'app-dokumen-tuks',
  templateUrl: './dokumen-tuks.component.html',
  styleUrls: ['./dokumen-tuks.component.scss'],
})
export class DokumenTuksComponent implements OnInit, OnDestroy, OnChanges {
  @Input() tuks: Tuks;
  @Input() documentTypes: TuksDocumentType[] = getAllTuksDocumentTypes();

  documents: Partial<DocumentUploadConfiguration<TuksDocumentType>>[] = [];
  dockInfoDict: { [key: string]: DockInfoConfig } = getDockInfoDict();
  
  constructor(
    private tuksService: TuksService,
  ) { }

  ngOnInit(): void {
    this.updateData(this.tuks);
  }

  ngOnDestroy(): void {      
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes.tuks.currentValue) {
      let tuks = changes.tuks.currentValue;
      this.updateData(tuks);
    }
  }

  downloadFile(upload: Upload): void {
    let urlParts = upload.url.split('/');
    this.documents[0]
      .downloadFn(urlParts[0], urlParts[1], null)
      .subscribe({
        next: (res) => {
          // saveAs(res, upload.name);
        },
        error: (error) => {
          let message = error.error?.detail || 'Unduh gagal.';
          // this.notification.error(null, message);
        }
      });
  }

  updateData(tuks: Tuks): void {
    if (tuks.documents && tuks.documents.length > 0) {
      this.documents = getTuksDocumentConfigurations(this.tuksService, tuks.documents, this.documentTypes);
    }
  }
}
