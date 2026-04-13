import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { PembangunanTuks } from '@app/core/models/gen/pembangunanTuks';
import { PembangunanTuksService } from '@app/core/services/sehati/pembangunanTuks.service';
import { TuksService } from '@app/core/services/sehati/tuks.service';
import { forkJoin, map, mergeMap, of } from 'rxjs';

@Component({
  selector: 'app-pembangunan-tuks-view',
  templateUrl: './pembangunan-tuks-view.page.html',
  styleUrls: ['./pembangunan-tuks-view.page.scss'],
})
export class PembangunanTuksViewPage implements OnInit {

  permit: PembangunanTuks;

  constructor(
    private route: ActivatedRoute,
    private tuksService: TuksService,
    private pembangunanTuksService: PembangunanTuksService,
  ) { }

  ngOnInit() {
    let permitId = this.route.snapshot.paramMap.get('permitId');
    this.fetch(parseInt(permitId));
  }

  fetch(id: number): void {
    let fetchEntity$ = this.pembangunanTuksService.getAsync(id, { queryType: 'view' });    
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
