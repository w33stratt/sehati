import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { LayananType } from '@app/core/models/gen/layananType';
import { PengoperasianTersus } from '@app/core/models/gen/pengoperasianTersus';
import { PengoperasianTersusService } from '@app/core/services/sehati/pengoperasianTersus.service';
import { TersusService } from '@app/core/services/sehati/tersus.service';
import { forkJoin, map, mergeMap, of } from 'rxjs';

@Component({
  selector: 'app-pengoperasian-tersus-view',
  templateUrl: 'pengoperasian-tersus-view.page.html',
  styleUrls: ['pengoperasian-tersus-view.page.scss']
})
export class PengoperasianTersusViewPage {

  selectedSegment: string = 'detail';
  permit: PengoperasianTersus;
  layananType: LayananType = LayananType.PengoperasianTersus;

  getAllChecklistsAsyncFn = this.pengoperasianTersusService.getAllChecklistsAsync.bind(this.pengoperasianTersusService);
  updateChecklistsAsyncFn = this.pengoperasianTersusService.updateChecklistsAsync.bind(this.pengoperasianTersusService);
  
  permitId = Number(this.route.snapshot.paramMap.get('permitId'));

  constructor(
    private route: ActivatedRoute,
    private tersusService: TersusService,
    private pengoperasianTersusService: PengoperasianTersusService,
  ) {}

  ngOnInit(): void {
    this.fetch(this.permitId);
  }

  fetch(id: number): void {
    let fetchEntity$ = this.pengoperasianTersusService.getAsync(id, { queryType: 'view' });    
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
