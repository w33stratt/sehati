import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { PengoperasianTuks } from '@app/core/models/gen/pengoperasianTuks';
import { PengoperasianTuksService } from '@app/core/services/sehati/pengoperasianTuks.service';
import { TuksService } from '@app/core/services/sehati/tuks.service';
import { forkJoin, map, mergeMap, of } from 'rxjs';

@Component({
  selector: 'app-pengoperasian-tuks-view',
  templateUrl: './pengoperasian-tuks-view.page.html',
  styleUrls: ['./pengoperasian-tuks-view.page.scss'],
})
export class PengoperasianTuksViewPage implements OnInit {

  permit: PengoperasianTuks;

  constructor(
    private route: ActivatedRoute,
    private tuksService: TuksService,
    private pengoperasianTuksService: PengoperasianTuksService,
  ) { }

  ngOnInit() {
    let permitId = this.route.snapshot.paramMap.get('permitId');
    this.fetch(parseInt(permitId));
  }

  fetch(id: number): void {
    let fetchEntity$ = this.pengoperasianTuksService.getAsync(id, { queryType: 'view' });    
    let fetchTuks$ = (tuksId: number) => tuksId? this.tuksService.getAsync(tuksId, { queryType: 'full' }) : of(null);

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
