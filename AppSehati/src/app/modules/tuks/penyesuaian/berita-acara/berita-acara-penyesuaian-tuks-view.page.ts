import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { BeritaAcaraPenyesuaianTuks } from '@app/core/models/gen/beritaAcaraPenyesuaianTuks';
import { BeritaAcaraPenyesuaianTuksService } from '@app/core/services/sehati/beritaAcaraPenyesuaianTuks.service';
import { TuksService } from '@app/core/services/sehati/tuks.service';
import { forkJoin, map, mergeMap, of } from 'rxjs';

@Component({
  selector: 'app-berita-acara-penyesuaian-tuks-view',
  templateUrl: 'berita-acara-penyesuaian-tuks-view.page.html',
  styleUrls: ['berita-acara-penyesuaian-tuks-view.page.scss']
})
export class BeritaAcaraPenyesuaianTuksViewPage {

  ba: BeritaAcaraPenyesuaianTuks;
  
  constructor(
    private route: ActivatedRoute,
    private tuksService: TuksService,
    private beritaAcaraPenyesuaianTuksService: BeritaAcaraPenyesuaianTuksService,
  ) {}

  ngOnInit(): void {
    let permitId = this.route.snapshot.paramMap.get('baId');
    this.fetch(parseInt(permitId));
  }

  fetch(id: number): void {
    let fetchEntity$ = this.beritaAcaraPenyesuaianTuksService.getAsync(id, { queryType: 'view' });    
    let fetchTuks$ = (tuksId: number) => tuksId? this.tuksService.getAsync(tuksId, { queryType: 'full' }) : of(null);

    fetchEntity$
      .pipe(
        mergeMap((entity) => {
          return forkJoin([fetchTuks$(entity.fkTuksId)]).pipe(
            map(([tuks]) => {
              return {
                entity: entity,
                tersus: tuks,
              };
            })
          );
        })
      )
      .subscribe(({ entity, tersus }) => {
        let ba = entity;
        ba.tuks = tersus;

        this.ba = ba;
      });
  }
}
