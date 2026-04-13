import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { LayananType } from '@app/core/models/gen/layananType';
import { PerpanjanganPengoperasianTuks } from '@app/core/models/gen/perpanjanganPengoperasianTuks';
import { TersusKbli } from '@app/core/models/gen/tersusKbli';
import { PerpanjanganPengoperasianTuksService } from '@app/core/services/sehati/perpanjanganPengoperasianTuks.service';
import { TuksService } from '@app/core/services/sehati/tuks.service';
import { forkJoin, map, mergeMap, of, switchMap } from 'rxjs';

@Component({
  selector: 'app-perpanjangan-pengoperasian-tuks-view',
  templateUrl: 'perpanjangan-pengoperasian-tuks-view.page.html',
  styleUrls: ['perpanjangan-pengoperasian-tuks-view.page.scss']
})
export class PerpanjanganPengoperasianTuksViewPage {

  selectedSegment: string = 'detail';
  permit: PerpanjanganPengoperasianTuks;
  layananType: LayananType = LayananType.PerpanjanganPengoperasianTuks;

  getAllChecklistsAsyncFn = this.perpanjanganPengoperasianTuksService.getAllChecklistsAsync.bind(this.perpanjanganPengoperasianTuksService);
  updateChecklistsAsyncFn = this.perpanjanganPengoperasianTuksService.updateChecklistsAsync.bind(this.perpanjanganPengoperasianTuksService);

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
    private perpanjanganPengoperasianTuksService: PerpanjanganPengoperasianTuksService,
  ) {}

  ngOnInit(): void {
    this.fetch(this.permitId);
  }

  fetch(id: number): void {
    let fetchEntity$ = this.perpanjanganPengoperasianTuksService.getAsync(id, { queryType: 'view' })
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
