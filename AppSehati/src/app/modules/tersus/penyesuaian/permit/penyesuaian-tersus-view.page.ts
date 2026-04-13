import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { LayananType } from '@app/core/models/gen/layananType';
import { PenyesuaianTersus } from '@app/core/models/gen/penyesuaianTersus';
import { PenyesuaianTersusService } from '@app/core/services/sehati/penyesuaianTersus.service';
import { TersusService } from '@app/core/services/sehati/tersus.service';
import { forkJoin, map, mergeMap, of } from 'rxjs';

@Component({
  selector: 'app-penyesuaian-tersus-view',
  templateUrl: 'penyesuaian-tersus-view.page.html',
  styleUrls: ['penyesuaian-tersus-view.page.scss']
})
export class PenyesuaianTersusViewPage {

  selectedSegment: string = 'detail';
  permit: PenyesuaianTersus;
  layananType: LayananType = LayananType.PenyesuaianTersus;

  getAllChecklistsAsyncFn = this.penyesuaianTersusService.getAllChecklistsAsync.bind(this.penyesuaianTersusService);
  updateChecklistsAsyncFn = this.penyesuaianTersusService.updateChecklistsAsync.bind(this.penyesuaianTersusService);
  
  permitId = Number(this.route.snapshot.paramMap.get('permitId'));
  
  constructor(
    private route: ActivatedRoute,
    private tersusService: TersusService,
    private penyesuaianTersusService: PenyesuaianTersusService,
  ) {}

  ngOnInit(): void {
    this.fetch(this.permitId);
  }

  fetch(id: number): void {
    let fetchEntity$ = this.penyesuaianTersusService.getAsync(id, { queryType: 'view' });    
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
