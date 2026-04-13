import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { DocumentUploadConfiguration } from '@app/configs/document-upload-configuration';
import { InquiryNibLegalResponseDto } from '@app/core/models/gen/inquiryNibLegalResponseDto';
import { Siukak } from '@app/core/models/gen/siukak';
import { SiukakDocumentType } from '@app/core/models/gen/siukakDocumentType';
import { Upload } from '@app/core/models/gen/upload';
import { SiukakService } from '@app/core/services/sehati/siukak.service';
import { forkJoin, map, mergeMap, of } from 'rxjs';
import { getAllSiukakDocumentTypes, getSiukakDocumentConfigurations } from '../config/siukak-document.config';

@Component({
  selector: 'app-siukak-view',
  templateUrl: './siukak-view.page.html',
  styleUrls: ['./siukak-view.page.scss'],
})
export class SiukakViewPage implements OnInit {

  permit: Siukak;
  documents: Partial<DocumentUploadConfiguration<SiukakDocumentType>>[] = [];
  documentsInfos: Partial<DocumentUploadConfiguration<SiukakDocumentType>>[] =
    [];
  ossData: InquiryNibLegalResponseDto = {
    personsInCharge: [],
    shareholders: [],
  };

  documentTypes: SiukakDocumentType[] = getAllSiukakDocumentTypes();
  documentWithInfos: SiukakDocumentType[] = [
    SiukakDocumentType.AktaPendirian,
    SiukakDocumentType.AktaPengesahan,
  ];
  documentWithoutInfos: number[] = [
    ...this.documentTypes.filter((x) => !this.documentWithInfos.includes(x)),
  ];

  constructor(
    private route: ActivatedRoute,
    private siukakService: SiukakService,
  ) { }

  ngOnInit() {
    let permitId = this.route.snapshot.paramMap.get('permitId');
    this.fetch(parseInt(permitId));
  }


  fetch(id: number): void {
    let fetchEntity$ = this.siukakService.getAsync(id, { queryType: 'view' });    
    let fetchTuks$ = (tuksId: number) => tuksId? this.siukakService.getAsync(tuksId, { queryType: 'full' }) : of(null);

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
        this.ossData = JSON.parse(entity.ossData);
        
        this.documents = getSiukakDocumentConfigurations(
          this.siukakService,
          entity.documents,
          this.documentWithoutInfos
        );
        this.documentsInfos = getSiukakDocumentConfigurations(
          this.siukakService,
          entity.documents,
          this.documentWithInfos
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
