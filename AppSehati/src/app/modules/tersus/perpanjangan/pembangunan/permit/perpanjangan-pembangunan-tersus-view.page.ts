import { Component, Input, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ILayananOss } from '@app/core/models/gen/iLayananOss';
import { PerpanjanganPembangunanTersus } from '@app/core/models/gen/perpanjanganPembangunanTersus';
import { PerpanjanganPembangunanTersusDocumentType } from '@app/core/models/gen/perpanjanganPembangunanTersusDocumentType';
import { PerpanjanganPembangunanTersusStatus } from '@app/core/models/gen/perpanjanganPembangunanTersusStatus';
import { PerpanjanganPembangunanTersusService } from '@app/core/services/sehati/perpanjanganPembangunanTersus.service';
import { TersusService } from '@app/core/services/sehati/tersus.service';
import { map, of, switchMap } from 'rxjs';

@Component({
  selector: 'app-perpanjangan-pembangunan-tersus-view',
  templateUrl: './perpanjangan-pembangunan-tersus-view.page.html',
  styleUrls: ['./perpanjangan-pembangunan-tersus-view.page.scss'],
})
export class PerpanjanganPembangunanTersusViewPage implements OnInit {

  @Input() permitId = this.route.snapshot.paramMap.get('permitId');;

  permit: PerpanjanganPembangunanTersus;
  // documents: Partial<DocumentUploadConfiguration<PerpanjanganPengoperasianTersusDocumentType>>[] = [];
  // tersusDocumentTypes: TersusDocumentType[] = getAllTersusDocumentTypesForPerpanjanganPengoperasian();
  layananOss: ILayananOss;

  PerpanjanganPembangunanTersusDocumentType = PerpanjanganPembangunanTersusDocumentType;
  PerpanjanganPembangunanTersusStatus = PerpanjanganPembangunanTersusStatus;


  constructor(
    private route: ActivatedRoute,
    private tersusService: TersusService,
    private perpanjanganPembangunanTersusService: PerpanjanganPembangunanTersusService,
    
  ) { }

  ngOnInit() {
    this.permitId && this.fetch(Number(this.permitId));
  }
  
  fetch(id: number): void {
    let fetchEntity$ = this.perpanjanganPembangunanTersusService.getAsync(id, { queryType: 'view' })
    let fetchTersus$ = (tersusId: number) => tersusId ? this.tersusService.getAsync(tersusId, { queryType: 'full' }) : of(null);

    fetchEntity$
      .pipe(switchMap((entity) => {
        return fetchTersus$(entity.fkTersusId)
          .pipe(
            map(tersus => {
              return {
                entity: entity,
                tersus: tersus
              }
            })
          );
      }))
      .subscribe(({ entity, tersus }) => {
        let permit = entity;
        permit.tersus = tersus;

        this.permit = permit;
        // this.documents = getPerpanjanganPembangunanTersusDocumentConfigurations(
        //   this.perpanjanganPembangunanTersusService,
        //   permit.documents,
        //   getAllPerpanjanganPembangunanTersusDocumentTypes(),
        // );
      });
  }

}
