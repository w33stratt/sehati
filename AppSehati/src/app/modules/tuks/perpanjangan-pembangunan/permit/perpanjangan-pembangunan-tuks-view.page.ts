import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { LayananType } from '@app/core/models/gen/layananType';
import { PembangunanTersus } from '@app/core/models/gen/pembangunanTersus';
import { PerpanjanganPembangunanTersus } from '@app/core/models/gen/perpanjanganPembangunanTersus';
import { PerpanjanganPembangunanTuks } from '@app/core/models/gen/perpanjanganPembangunanTuks';
import { TersusKbli } from '@app/core/models/gen/tersusKbli';
import { PembangunanTersusService } from '@app/core/services/sehati/pembangunanTersus.service';
import { PerpanjanganPembangunanTersusService } from '@app/core/services/sehati/perpanjanganPembangunanTersus.service';
import { PerpanjanganPembangunanTuksService } from '@app/core/services/sehati/perpanjanganPembangunanTuks.service';
import { TersusService } from '@app/core/services/sehati/tersus.service';
import { TuksService } from '@app/core/services/sehati/tuks.service';
import { forkJoin, map, mergeMap, of, switchMap } from 'rxjs';

@Component({
  selector: 'app-perpanjangan-pembangunan-tuks-view',
  templateUrl: 'perpanjangan-pembangunan-tuks-view.page.html',
  styleUrls: ['perpanjangan-pembangunan-tuks-view.page.scss']
})
export class PerpanjanganPembangunanTuksViewPage {

  selectedSegment: string = 'detail';
  permit: PerpanjanganPembangunanTuks;
  layananType: LayananType = LayananType.PerpanjanganPembangunanTuks;

  getAllChecklistsAsyncFn = this.perpanjanganPembangunanTuksService.getAllChecklistsAsync.bind(this.perpanjanganPembangunanTuksService);
  updateChecklistsAsyncFn = this.perpanjanganPembangunanTuksService.updateChecklistsAsync.bind(this.perpanjanganPembangunanTuksService);

  permitId = Number(this.route.snapshot.paramMap.get('permitId'));
  
  tersusKBLIData: TersusKbli[] = [
    {
        "fkTersusId": 91,
        "kbli": {
            "id": "10413",
            "category": "C",
            "title": "Industri Minyak Mentah Dan Lemak Hewani Selain Ikan",
            "description": "Kelompok ini mencakup usaha pengolahan bahan-bahan dari hewani selain ikan menjadi minyak mentah dan lemak hewani, seperti minyak/lemak babi, lemak sapi dan lemak unggas.",
            "year": 2020,
            "status": 1
        },
        "fkKbliId": "10413",
        "id": 223,
        "updatedAt": null,
        "createdBy": "bdc8b405-686c-4126-abd5-48e30f697c27",
        "updatedBy": null
    },
];
  
  constructor(
    private route: ActivatedRoute,
    private tuksService: TuksService,
    private perpanjanganPembangunanTuksService: PerpanjanganPembangunanTuksService,
  ) {}

  ngOnInit(): void {
    
    this.fetch(this.permitId);
  }

  fetch(id: number): void {
    let fetchEntity$ = this.perpanjanganPembangunanTuksService.getAsync(id, { queryType: 'view' })
    let fetchTuks$ = (tuksId: number) => tuksId ? this.tuksService.getAsync(tuksId, { queryType: 'full' }) : of(null);

    fetchEntity$
      .pipe(switchMap((entity) => {
        return fetchTuks$(entity.fkTuksId)
          .pipe(
            map(tuks => {
              return {
                entity: entity,
                tuks: tuks
              }
            })
          );
      }))
      .subscribe(({ entity, tuks }) => {
        let permit = entity;
        permit.tuks = tuks;

        this.permit = permit;
      });
  }
}
