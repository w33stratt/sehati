
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { DockInfoConfig, getDockInfoDict } from '@app/configs/dock-info-config';
import { DocumentUploadConfiguration } from '@app/configs/document-upload-configuration';
import { PemanfaatanGarisPantai } from '@app/core/models/gen/pemanfaatanGarisPantai';
import { PemanfaatanGarisPantaiDocumentType } from '@app/core/models/gen/pemanfaatanGarisPantaiDocumentType';
import { Upload } from '@app/core/models/gen/upload';
import { PemanfaatanGarisPantaiService } from '@app/core/services/sehati/pemanfaatanGarisPantai.service';
import { forkJoin, map, mergeMap, of } from 'rxjs';
import { getPemanfaatanGarisPantaiConfigurations } from '../config/pemanfaatan-garis-pantai.config';
import { PemanfaatanGarisPantaiCategories } from '@app/core/models/gen/pemanfaatanGarisPantaiCategories';

@Component({
  selector: 'app-pemanfaatan-garis-pantai-view',
  templateUrl: './pemanfaatan-garis-pantai-view.page.html',
  styleUrls: ['./pemanfaatan-garis-pantai-view.page.scss'],
})
export class PemanfaatanGarisPantaiViewPage implements OnInit {

  permit: PemanfaatanGarisPantai;

  dockInfoDict: { [key: string]: DockInfoConfig } = getDockInfoDict();
  documents: Partial<
    DocumentUploadConfiguration<PemanfaatanGarisPantaiDocumentType>
  >[] = [];
  documentsInfos: Partial<
    DocumentUploadConfiguration<PemanfaatanGarisPantaiDocumentType>
  >[] = [];
  commonDocuments: number[] = [
    PemanfaatanGarisPantaiDocumentType.SuratPermohonanPenyelenggaraPelabuhan,
    PemanfaatanGarisPantaiDocumentType.DataAdministrasiBadanUsaha,
    PemanfaatanGarisPantaiDocumentType.AktaPendirianPerusahaan,
    PemanfaatanGarisPantaiDocumentType.GambarTataLetakFasilitas,
    PemanfaatanGarisPantaiDocumentType.DokumenLingkunganHidup,
    PemanfaatanGarisPantaiDocumentType.RekomendasiKeselamatanPelayaran,
  ];

  documentsWithInfos: number[] = [
    PemanfaatanGarisPantaiDocumentType.IzinUsahaPokok,
  ];
  tpkDocuments: number[] = [PemanfaatanGarisPantaiDocumentType.PenetapanTPK];
  nonTpkDocuments: number[] = [
    PemanfaatanGarisPantaiDocumentType.DokumenProyekMemanfaatkanGarisPantai,
    PemanfaatanGarisPantaiDocumentType.IzinPersetujuanBangunanGedung,
  ];

  constructor(
    private route: ActivatedRoute,
    private pemanfaatanGarisPantaiService: PemanfaatanGarisPantaiService,
  ) { }

  ngOnInit() {
    let permitId = this.route.snapshot.paramMap.get('Id');
    this.fetch(parseInt(permitId));
  }

  getDocumentByCategory(category: PemanfaatanGarisPantaiCategories) {
    return [
      ...this.commonDocuments,
      ...(category === PemanfaatanGarisPantaiCategories.Tpk
        ? this.tpkDocuments
        : this.nonTpkDocuments),
    ];
  }
  

  fetch(id: number): void {
    let fetchEntity$ = this.pemanfaatanGarisPantaiService.getAsync(id, { queryType: 'view' });    
    let fetchTuks$ = (tuksId: number) => tuksId? this.pemanfaatanGarisPantaiService.getAsync(tuksId, { queryType: 'full' }) : of(null);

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
      
        this.permit = permit;
        // this.ossData = JSON.parse(entity.ossData);

        this.documents = getPemanfaatanGarisPantaiConfigurations(
          this.pemanfaatanGarisPantaiService,
          entity.documents,
          this.getDocumentByCategory(entity.category)
        );
        this.documentsInfos = getPemanfaatanGarisPantaiConfigurations(
          this.pemanfaatanGarisPantaiService,
          entity.documents,
          this.documentsWithInfos
        );
      });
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
}
