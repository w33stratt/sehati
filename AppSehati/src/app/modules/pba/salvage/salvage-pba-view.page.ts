import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { DocumentUploadConfiguration } from '@app/configs/document-upload-configuration';
import { Salvage } from '@app/core/models/gen/salvage';
import { SalvageDocument } from '@app/core/models/gen/salvageDocument';
import { SalvageDocumentType } from '@app/core/models/gen/salvageDocumentType';
import { Upload } from '@app/core/models/gen/upload';
import { SalvageService } from '@app/core/services/sehati/salvage.service';
import { forkJoin, map, mergeMap, of } from 'rxjs';

interface IDataDocument {
  documentKapalKerja: SalvageDocument[];
  documentPersyaratan: SalvageDocument[];
  documentRencanaKerja: SalvageDocument[];
  generated: SalvageDocument[];
}

interface IDataDocumentConfig {
  documentKapalKerja: DocumentUploadConfiguration<SalvageDocumentType>[];
  documentPersyaratan: DocumentUploadConfiguration<SalvageDocumentType>[];
  documentRencanaKerja: DocumentUploadConfiguration<SalvageDocumentType>[];
  generated: DocumentUploadConfiguration<SalvageDocumentType>[];
}

interface IDataDocumentType {
  documentKapalKerja: SalvageDocumentType[];
  documentPersyaratan: SalvageDocumentType[];
  documentRencanaKerja: SalvageDocumentType[];
  generated: SalvageDocumentType[];
}

@Component({
  selector: 'app-salvage-pba-view',
  templateUrl: './salvage-pba-view.page.html',
  styleUrls: ['./salvage-pba-view.page.scss'],
})
export class SalvagePbaViewPage implements OnInit {

  detailData: Salvage;

  documentConfigs: IDataDocumentConfig = {
    documentKapalKerja: [],
    documentPersyaratan: [],
    documentRencanaKerja: [],
    generated: [],
  };

  constructor(
    private route: ActivatedRoute,
    private salvageService: SalvageService,
  ) { }

  ngOnInit() {
    let permitId = this.route.snapshot.paramMap.get('Id');
    this.fetch(parseInt(permitId));
  }

  fetch(id: number): void {
    let fetchEntity$ = this.salvageService.getAsync(id, { queryType: 'view' });    
    let fetchTuks$ = (id: number) => id? this.salvageService.getAsync(id, { queryType: 'full' }) : of(null);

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
