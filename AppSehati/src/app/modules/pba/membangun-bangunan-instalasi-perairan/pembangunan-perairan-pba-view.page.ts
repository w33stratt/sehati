import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { DocumentUploadConfiguration } from '@app/configs/document-upload-configuration';
import { PembangunanInstalasiPerairan } from '@app/core/models/gen/pembangunanInstalasiPerairan';
import { PembangunanInstalasiPerairanDocument } from '@app/core/models/gen/pembangunanInstalasiPerairanDocument';
import { PembangunanInstalasiPerairanDocumentType } from '@app/core/models/gen/pembangunanInstalasiPerairanDocumentType';
import { Upload } from '@app/core/models/gen/upload';
import { PembangunanInstalasiPerairanService } from '@app/core/services/sehati/pembangunanInstalasiPerairan.service';
import { forkJoin, map, mergeMap, of } from 'rxjs';

interface IDataDocument {
  documentSuratPernyataan: PembangunanInstalasiPerairanDocument[];
  documentPersyaratan: PembangunanInstalasiPerairanDocument[];
  documentIzinMembangunInstalasi: PembangunanInstalasiPerairanDocument[];
  documentHasilSurvey: PembangunanInstalasiPerairanDocument[];
  documentTeknis: PembangunanInstalasiPerairanDocument[];
  documentHasilKajian: PembangunanInstalasiPerairanDocument[];
  documentDataPendukung: PembangunanInstalasiPerairanDocument[];
  generated: PembangunanInstalasiPerairanDocument[];
}

interface IDataDocumentConfig {
  documentSuratPernyataan: DocumentUploadConfiguration<PembangunanInstalasiPerairanDocumentType>[];
  documentPersyaratan: DocumentUploadConfiguration<PembangunanInstalasiPerairanDocumentType>[];
  documentIzinMembangunInstalasi: DocumentUploadConfiguration<PembangunanInstalasiPerairanDocumentType>[];
  documentHasilSurvey: DocumentUploadConfiguration<PembangunanInstalasiPerairanDocumentType>[];
  documentTeknis: DocumentUploadConfiguration<PembangunanInstalasiPerairanDocumentType>[];
  documentHasilKajian: DocumentUploadConfiguration<PembangunanInstalasiPerairanDocumentType>[];
  documentDataPendukung: DocumentUploadConfiguration<PembangunanInstalasiPerairanDocumentType>[];
  generated: DocumentUploadConfiguration<PembangunanInstalasiPerairanDocumentType>[];
}

interface IDataDocumentType {
  documentSuratPernyataan: PembangunanInstalasiPerairanDocumentType[];
  documentPersyaratan: PembangunanInstalasiPerairanDocumentType[];
  documentIzinMembangunInstalasi: PembangunanInstalasiPerairanDocumentType[];
  documentHasilSurvey: PembangunanInstalasiPerairanDocumentType[];
  documentTeknis: PembangunanInstalasiPerairanDocumentType[];
  documentHasilKajian: PembangunanInstalasiPerairanDocumentType[];
  documentDataPendukung: PembangunanInstalasiPerairanDocumentType[];
  generated: PembangunanInstalasiPerairanDocumentType[];
}

@Component({
  selector: 'app-pembangunan-perairan-pba-view',
  templateUrl: './pembangunan-perairan-pba-view.page.html',
  styleUrls: ['./pembangunan-perairan-pba-view.page.scss'],
})
export class PembangunanPerairanPbaViewPage implements OnInit {

  detailData: PembangunanInstalasiPerairan;

  documentConfigs: IDataDocumentConfig = {
    documentSuratPernyataan: [],
    documentPersyaratan: [],
    documentIzinMembangunInstalasi: [],
    documentHasilSurvey: [],
    documentTeknis: [],
    documentHasilKajian: [],
    documentDataPendukung: [],
    generated: [],
  };

  constructor(
    private route: ActivatedRoute,
    private permitService: PembangunanInstalasiPerairanService
  ) { }

  ngOnInit() {
    let permitId = this.route.snapshot.paramMap.get('Id');
    this.fetch(parseInt(permitId));
  }

  fetch(id: number): void {
    let fetchEntity$ = this.permitService.getAsync(id, { queryType: 'view' });    
    let fetchTuks$ = (id: number) => id? this.permitService.getAsync(id, { queryType: 'full' }) : of(null);

    fetchEntity$
      .pipe(
        mergeMap((entity) => {
          return forkJoin([fetchTuks$(entity.id)]).pipe(
            map(([tuks]) => {
              return {
                entity: entity,
                tuks: tuks,
              };
            })
          );
        })
      )
      .subscribe(({ entity, }) => {
        let permit = entity;
      
        this.detailData = permit;
      });
  }

  downloadFile(upload: Upload, key: keyof IDataDocumentConfig): void {
    let urlParts = upload.url.split('/');
    this.documentConfigs[key][0]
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


}
