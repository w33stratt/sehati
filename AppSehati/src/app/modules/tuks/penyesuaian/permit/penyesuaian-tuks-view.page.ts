import { Component, Input, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { forkJoin, map, mergeMap, of } from 'rxjs';
import { LayananType } from '@app/core/models/gen/layananType';
import { PenyesuaianTuks } from '@app/core/models/gen/penyesuaianTuks';
import { PenyesuaianTuksService } from '@app/core/services/sehati/penyesuaianTuks.service';
import { TuksService } from '@app/core/services/sehati/tuks.service';

@Component({
  selector: 'app-penyesuaian-tuks-view',
  templateUrl: './penyesuaian-tuks-view.page.html',
  styleUrls: ['./penyesuaian-tuks-view.page.scss'],
})

export class PenyesuaianTuksViewPage implements OnInit {

  @Input() permitId = Number(this.route.snapshot.paramMap.get('permitId'));
  @Input() tuksId = this.route.snapshot.paramMap.get('tuksId');

  selectedSegment: string = 'detail';
  permit: PenyesuaianTuks;
  layananType: LayananType = LayananType.PenyesuaianTuks;

  getAllChecklistsAsyncFn = this.PenyesuaianTuksService.getAllChecklistsAsync.bind(this.PenyesuaianTuksService);
  updateChecklistsAsyncFn = this.PenyesuaianTuksService.updateChecklistsAsync.bind(this.PenyesuaianTuksService);

  constructor(
    private route: ActivatedRoute,
    private tuksService: TuksService,
    private PenyesuaianTuksService: PenyesuaianTuksService,
  ) {

  }

  ngOnInit() {
    this.fetch(this.permitId);
  }

  fetch(id: number): void {
    let fetchEntity$ = this.PenyesuaianTuksService.getAsync(id, { queryType: 'view' });
    let fetchTuks$ = (tuksId: number) => tuksId ? this.tuksService.getAsync(tuksId, { queryType: 'full' }) : of(null);

    fetchEntity$
      .pipe(
        mergeMap((entity) => {
          return forkJoin([fetchTuks$(entity.fkTuksId)]).pipe(
            map(([tuks]) => {
              return {
                entity: entity,
                tuks: tuks,
              };
            })
          );
        })
      )
      .subscribe(({ entity, tuks }) => {
        let permit = entity;
        permit.tuks = tuks;

        this.permit = permit;
      });
  }
}
