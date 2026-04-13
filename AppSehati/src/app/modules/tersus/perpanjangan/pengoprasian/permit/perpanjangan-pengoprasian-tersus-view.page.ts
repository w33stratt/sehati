import { Component, Input, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ILayananOss } from '@app/core/models/gen/iLayananOss';
import { PerpanjanganPengoperasianTersus } from '@app/core/models/gen/perpanjanganPengoperasianTersus';
import { PerpanjanganPengoperasianTersusDocumentType } from '@app/core/models/gen/perpanjanganPengoperasianTersusDocumentType';
import { PerpanjanganPengoperasianTersusStatus } from '@app/core/models/gen/perpanjanganPengoperasianTersusStatus';
import { PerpanjanganPengoperasianTersusService } from '@app/core/services/sehati/perpanjanganPengoperasianTersus.service';
import { TersusService } from '@app/core/services/sehati/tersus.service';
import { map, of, switchMap } from 'rxjs';

@Component({
  selector: 'app-perpanjangan-pengoprasian-tersus-view',
  templateUrl: './perpanjangan-pengoprasian-tersus-view.page.html',
  styleUrls: ['./perpanjangan-pengoprasian-tersus-view.page.scss'],
})
export class PerpanjanganPengoprasianTersusViewPage implements OnInit {

  @Input() permitId = this.route.snapshot.paramMap.get('permitId');;

  permit: PerpanjanganPengoperasianTersus;
  // documents: Partial<DocumentUploadConfiguration<PerpanjanganPengoperasianTersusDocumentType>>[] = [];
  // tersusDocumentTypes: TersusDocumentType[] = getAllTersusDocumentTypesForPerpanjanganPengoperasian();
  layananOss: ILayananOss;

  PerpanjanganPengoperasianTersusDocumentType = PerpanjanganPengoperasianTersusDocumentType;
  PerpanjanganPengoperasianTersusStatus = PerpanjanganPengoperasianTersusStatus;


  
  
  constructor(
    private route: ActivatedRoute,
    private perpanjanganPengoperasianTersusService: PerpanjanganPengoperasianTersusService,
    private tersusService: TersusService,
  ) { }

  ngOnInit() {
    this.permitId && this.fetch(Number(this.permitId) );
  }

  fetch(id: number): void {
    let fetchEntity$ = this.perpanjanganPengoperasianTersusService.getAsync(id, { queryType: 'view' })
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
      //   this.documents = getPerpanjanganPengoperasianTersusDocumentConfigurations(
      //     this.perpanjanganPengoperasianTersusService,
      //     permit.documents,
      //     getAllPerpanjanganPengoperasianTersusDocumentTypes(),
      //   );
      });
  }


}
