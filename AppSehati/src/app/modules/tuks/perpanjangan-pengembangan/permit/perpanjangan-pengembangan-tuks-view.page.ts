import { Component, Input, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { forkJoin, map, mergeMap, of } from 'rxjs';
import { LayananType } from '@app/core/models/gen/layananType';
import { PerpanjanganPengembanganTuks } from '@app/core/models/gen/perpanjanganPengembanganTuks';
import { PerpanjanganPengembanganTuksService } from '@app/core/services/sehati/perpanjanganPengembanganTuks.service';
import { TuksService } from '@app/core/services/sehati/tuks.service';

@Component({
  selector: 'app-perpanjangan-pengembangan-tuks-view',
  templateUrl: './perpanjangan-pengembangan-tuks-view.page.html',
  styleUrls: ['./perpanjangan-pengembangan-tuks-view.page.scss'],
})

export class PerpanjanganPengembanganTuksViewPage implements OnInit {

  @Input() permitId = Number(this.route.snapshot.paramMap.get('permitId'));
  @Input() tuksId = this.route.snapshot.paramMap.get('tuksId');

  selectedSegment: string = 'detail';
  permit: PerpanjanganPengembanganTuks;
  layananType: LayananType = LayananType.PerpanjanganPengembanganTuks;

  getAllChecklistsAsyncFn = this.perpanjanganPengembanganTuksService.getAllChecklistsAsync.bind(this.perpanjanganPengembanganTuksService);
  updateChecklistsAsyncFn = this.perpanjanganPengembanganTuksService.updateChecklistsAsync.bind(this.perpanjanganPengembanganTuksService);

  constructor(
    private route: ActivatedRoute,
    private tuksService: TuksService,
    private perpanjanganPengembanganTuksService: PerpanjanganPengembanganTuksService,
  ) {

  }

  ngOnInit() {
    this.fetch(this.permitId);
  }

  fetch(id: number): void {
    let fetchEntity$ = this.perpanjanganPengembanganTuksService.getAsync(id, { queryType: 'view' });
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
