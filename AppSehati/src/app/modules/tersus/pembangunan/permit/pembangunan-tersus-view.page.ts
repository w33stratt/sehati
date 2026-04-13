import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { LayananType } from '@app/core/models/gen/layananType';
import { PembangunanTersus } from '@app/core/models/gen/pembangunanTersus';
import { TersusKbli } from '@app/core/models/gen/tersusKbli';
import { PembangunanTersusService } from '@app/core/services/sehati/pembangunanTersus.service';
import { TersusService } from '@app/core/services/sehati/tersus.service';
import { forkJoin, map, mergeMap, of } from 'rxjs';

@Component({
  selector: 'app-pembangunan-tersus-view',
  templateUrl: 'pembangunan-tersus-view.page.html',
  styleUrls: ['pembangunan-tersus-view.page.scss']
})
export class PembangunanTersusViewPage {

  selectedSegment: string = 'detail';
  permit: PembangunanTersus;
  layananType: LayananType = LayananType.PembangunanTersus;

  getAllChecklistsAsyncFn = this.pembangunanTersusService.getAllChecklistsAsync.bind(this.pembangunanTersusService);
  updateChecklistsAsyncFn = this.pembangunanTersusService.updateChecklistsAsync.bind(this.pembangunanTersusService);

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
    private pembangunanTersusService: PembangunanTersusService,
  ) {}

  ngOnInit(): void {
    this.fetch(this.permitId);
  }

  fetch(id: number): void {
    let fetchEntity$ = this.pembangunanTersusService.getAsync(id, { queryType: 'view' });    
    let fetchTersus$ = (tersusId: number) => tersusId? this.tersusService.getAsync(tersusId, { queryType: 'full' }) : of(null);

    fetchEntity$
      .pipe(
        mergeMap((entity) => {
          return forkJoin([fetchTersus$(entity.fkTersusId)]).pipe(
            map(([tersus]) => {
              return {
                entity: entity,
                tersus: tersus,
              };
            })
          );
        })
      )
      .subscribe(({ entity, tersus }) => {
        let permit = entity;
        permit.tersus = tersus;

        this.permit = permit;
      });
  }
}
