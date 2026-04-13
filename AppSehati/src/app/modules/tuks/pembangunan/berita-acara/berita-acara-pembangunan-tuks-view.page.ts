import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { BeritaAcaraPembangunanTuks } from '@app/core/models/gen/beritaAcaraPembangunanTuks';
import { BeritaAcaraPembangunanTuksService } from '@app/core/services/sehati/beritaAcaraPembangunanTuks.service';
import { TuksService } from '@app/core/services/sehati/tuks.service';
import { forkJoin, map, mergeMap, of } from 'rxjs';

@Component({
  selector: 'app-berita-acara-pembangunan-tuks-view',
  templateUrl: './berita-acara-pembangunan-tuks-view.page.html',
  styleUrls: ['./berita-acara-pembangunan-tuks-view.page.scss'],
})
export class BeritaAcaraPembangunanTuksViewPage {

  ba: BeritaAcaraPembangunanTuks;

  constructor(
    private route: ActivatedRoute,
    private tuksService: TuksService,
    private beritaAcaraPembangunanTuksService: BeritaAcaraPembangunanTuksService,
  ) { }

  ngOnInit(): void {
    let baId = this.route.snapshot.paramMap.get('baId');
    this.fetch(parseInt(baId));
  }

  fetch(id: number): void {
    let fetchEntity$ = this.beritaAcaraPembangunanTuksService.getAsync(id, { queryType: 'view' });    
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
