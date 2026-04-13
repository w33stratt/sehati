import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { BeritaAcaraPengoperasianTersus } from '@app/core/models/gen/beritaAcaraPengoperasianTersus';
import { BeritaAcaraPenyesuaianTersus } from '@app/core/models/gen/beritaAcaraPenyesuaianTersus';
import { BeritaAcaraPengoperasianTersusService } from '@app/core/services/sehati/beritaAcaraPengoperasianTersus.service';
import { BeritaAcaraPenyesuaianTersusService } from '@app/core/services/sehati/beritaAcaraPenyesuaianTersus.service';
import { TersusService } from '@app/core/services/sehati/tersus.service';
import { forkJoin, map, mergeMap, of } from 'rxjs';

@Component({
  selector: 'app-berita-acara-penyesuaian-tersus-view',
  templateUrl: 'berita-acara-penyesuaian-tersus-view.page.html',
  styleUrls: ['berita-acara-penyesuaian-tersus-view.page.scss']
})
export class BeritaAcaraPenyesuaianTersusViewPage {

  ba: BeritaAcaraPenyesuaianTersus;
  
  constructor(
    private route: ActivatedRoute,
    private tersusService: TersusService,
    private beritaAcaraPenyesuaianTersusService: BeritaAcaraPenyesuaianTersusService,
  ) {}

  ngOnInit(): void {
    let permitId = this.route.snapshot.paramMap.get('baId');
    this.fetch(parseInt(permitId));
  }

  fetch(id: number): void {
    let fetchEntity$ = this.beritaAcaraPenyesuaianTersusService.getAsync(id, { queryType: 'view' });    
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
        let ba = entity;
        ba.tersus = tersus;

        this.ba = ba;
      });
  }
}
