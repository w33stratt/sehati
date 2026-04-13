import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { LayananType } from '@app/core/models/gen/layananType';
import { PembangunanTersus } from '@app/core/models/gen/pembangunanTersus';
import { PerpanjanganPembangunanTersus } from '@app/core/models/gen/perpanjanganPembangunanTersus';
import { PerpanjanganPengembanganTersus } from '@app/core/models/gen/perpanjanganPengembanganTersus';
import { PerpanjanganPengoperasianTersus } from '@app/core/models/gen/perpanjanganPengoperasianTersus';
import { TersusKbli } from '@app/core/models/gen/tersusKbli';
import { PembangunanTersusService } from '@app/core/services/sehati/pembangunanTersus.service';
import { PerpanjanganPembangunanTersusService } from '@app/core/services/sehati/perpanjanganPembangunanTersus.service';
import { PerpanjanganPengembanganTersusService } from '@app/core/services/sehati/perpanjanganPengembanganTersus.service';
import { PerpanjanganPengoperasianTersusService } from '@app/core/services/sehati/perpanjanganPengoperasianTersus.service';
import { TersusService } from '@app/core/services/sehati/tersus.service';
import { forkJoin, map, mergeMap, of, switchMap } from 'rxjs';

@Component({
  selector: 'app-perpanjangan-pengoperasian-tersus-view',
  templateUrl: 'perpanjangan-pengoperasian-tersus-view.page.html',
  styleUrls: ['perpanjangan-pengoperasian-tersus-view.page.scss']
})
export class PerpanjanganPengoperasianTersusViewPage {

  selectedSegment: string = 'detail';
  permit: PerpanjanganPengoperasianTersus;
  layananType: LayananType = LayananType.PerpanjanganPengoperasianTersus;

  getAllChecklistsAsyncFn = this.perpanjanganPengoperasianTersusService.getAllChecklistsAsync.bind(this.perpanjanganPengoperasianTersusService);
  updateChecklistsAsyncFn = this.perpanjanganPengoperasianTersusService.updateChecklistsAsync.bind(this.perpanjanganPengoperasianTersusService);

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
    private tersusService: TersusService,
    private perpanjanganPengoperasianTersusService: PerpanjanganPengoperasianTersusService,
  ) {}

  ngOnInit(): void {
    this.fetch(this.permitId);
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
      });
  }
}
