import { Component, Input, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { forkJoin, map, mergeMap, of } from 'rxjs';
import { TuksTemporary } from '@app/core/models/gen/tuksTemporary';
import { TuksTemporaryService } from '@app/core/services/sehati/tuksTemporary.service';
import { TuksService } from '@app/core/services/sehati/tuks.service';
import { Tuks } from "@app/core/models/gen/tuks";

@Component({
  selector: 'app-tuks-temporary-view',
  templateUrl: './tuks-temporary-view.page.html',
  styleUrls: ['./tuks-temporary-view.page.scss'],
})

export class TuksTemporaryViewPage implements OnInit {

  @Input() permitId = Number(this.route.snapshot.paramMap.get('permitId'));
  @Input() tuksId = this.route.snapshot.paramMap.get('tuksId');

  selectedSegment: string = 'detail';
  permit: TuksTemporary;
  tuksData: Tuks;

  getAllChecklistsAsyncFn = this.tuksTemporaryService.getAllAsync.bind(this.tuksTemporaryService);
  updateChecklistsAsyncFn = this.tuksTemporaryService.updateAsync.bind(this.tuksTemporaryService);

  constructor(
    private route: ActivatedRoute,
    private tuksService: TuksService,
    private tuksTemporaryService: TuksTemporaryService,
  ) {

  }

  ngOnInit() {
    this.fetch(this.permitId);
  }

  fetch(id: number): void {
    let fetchEntity$ = this.tuksTemporaryService.getAsync(id, { queryType: 'view' });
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

        let data = JSON.parse(permit.data);
        this.tuksData = data;
        this.permit = permit;
      });
  }
}
