import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { BeritaAcaraPengoperasianTuks } from '@app/core/models/gen/beritaAcaraPengoperasianTuks';
import { BeritaAcaraPengoperasianTuksService } from '@app/core/services/sehati/beritaAcaraPengoperasianTuks.service';
import { TuksService } from '@app/core/services/sehati/tuks.service';
import { forkJoin, map, mergeMap, of } from 'rxjs';

@Component({
  selector: 'app-berita-acara-pengoperasian-tuks-view',
  templateUrl: './berita-acara-pengoperasian-tuks-view.page.html',
  styleUrls: ['./berita-acara-pengoperasian-tuks-view.page.scss'],
})
export class BeritaAcaraPengoperasianTuksViewPage implements OnInit {

  ba: BeritaAcaraPengoperasianTuks;

  constructor(
    private route: ActivatedRoute,
    private tuksService: TuksService,
    private beritaAcaraPengoperasianTuksService: BeritaAcaraPengoperasianTuksService,
  ) { }

  ngOnInit() {
    let baId = this.route.snapshot.paramMap.get('baId');
    this.fetch(parseInt(baId));
  }

  fetch(id: number): void {
    let fetchEntity$ = this.beritaAcaraPengoperasianTuksService.getAsync(id, { queryType: 'view' });    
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
        let ba = entity;
        ba.tuks = tuks;

        this.ba = ba;
      });
  }

}
