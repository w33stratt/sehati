import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { BeritaAcaraPengoperasianTersus } from '@app/core/models/gen/beritaAcaraPengoperasianTersus';
import { BeritaAcaraPenyesuaianTersus } from '@app/core/models/gen/beritaAcaraPenyesuaianTersus';
import { BeritaAcaraPerpanjanganPembangunanTersus } from '@app/core/models/gen/beritaAcaraPerpanjanganPembangunanTersus';
import { BeritaAcaraPerpanjanganPembangunanTuks } from '@app/core/models/gen/beritaAcaraPerpanjanganPembangunanTuks';
import { BeritaAcaraPengoperasianTersusService } from '@app/core/services/sehati/beritaAcaraPengoperasianTersus.service';
import { BeritaAcaraPenyesuaianTersusService } from '@app/core/services/sehati/beritaAcaraPenyesuaianTersus.service';
import { BeritaAcaraPerpanjanganPembangunanTersusService } from '@app/core/services/sehati/beritaAcaraPerpanjanganPembangunanTersus.service';
import { BeritaAcaraPerpanjanganPembangunanTuksService } from '@app/core/services/sehati/beritaAcaraPerpanjanganPembangunanTuks.service';
import { TersusService } from '@app/core/services/sehati/tersus.service';
import { TuksService } from '@app/core/services/sehati/tuks.service';
import { forkJoin, map, mergeMap, of } from 'rxjs';

@Component({
  selector: 'app-berita-acara-perpanjangan-pembangunan-tuks-view',
  templateUrl: 'berita-acara-perpanjangan-pembangunan-tuks-view.page.html',
  styleUrls: ['berita-acara-perpanjangan-pembangunan-tuks-view.page.scss']
})
export class BeritaAcaraPerpanjanganPembangunanTuksViewPage {

  ba: BeritaAcaraPerpanjanganPembangunanTuks;
  
  constructor(
    private route: ActivatedRoute,
    private tuksService: TuksService,
    private beritaAcaraPerpanjanganPembangunanTuksService: BeritaAcaraPerpanjanganPembangunanTuksService,
  ) {}

  ngOnInit(): void {
    let permitId = this.route.snapshot.paramMap.get('baId');
    this.fetch(parseInt(permitId));
  }

  fetch(id: number): void {
    let fetchEntity$ = this.beritaAcaraPerpanjanganPembangunanTuksService.getAsync(id, { queryType: 'view' });    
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
