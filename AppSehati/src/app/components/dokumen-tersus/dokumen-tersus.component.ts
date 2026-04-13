import { Component, Input, OnChanges, OnDestroy, OnInit, SimpleChanges } from '@angular/core';
import { DockInfoConfig, getDockInfoDict } from '@app/configs/dock-info-config';
import { DocumentUploadConfiguration } from '@app/configs/document-upload-configuration';
import { getAllTersusDocumentTypes, getTersusDocumentConfigurations } from '@app/configs/tersus-document.config';
import { Tersus } from '@app/core/models/gen/tersus';
import { TersusDocumentType } from '@app/core/models/gen/tersusDocumentType';
import { Upload } from '@app/core/models/gen/upload';
import { TersusService } from '@app/core/services/sehati/tersus.service';

@Component({
  selector: 'app-dokumen-tersus',
  templateUrl: './dokumen-tersus.component.html',
  styleUrls: ['./dokumen-tersus.component.scss'],
})
export class DokumenTersusComponent implements OnInit, OnDestroy, OnChanges {
  @Input() tersus: Tersus;
  @Input() documentTypes: TersusDocumentType[] = getAllTersusDocumentTypes();

  documents: Partial<DocumentUploadConfiguration<TersusDocumentType>>[] = [];
  dockInfoDict: { [key: string]: DockInfoConfig } = getDockInfoDict();
  
  constructor(
    private tersusService: TersusService,
  ) { }

  ngOnInit(): void {
    this.updateData(this.tersus);
  }

  ngOnDestroy(): void {      
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes.tersus.currentValue) {
      let tersus = changes.tersus.currentValue;
      this.updateData(tersus);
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

  updateData(tersus: Tersus): void {
    if (tersus.documents && tersus.documents.length > 0) {
      this.documents = getTersusDocumentConfigurations(this.tersusService, tersus.documents, this.documentTypes);
    }
  }
}
