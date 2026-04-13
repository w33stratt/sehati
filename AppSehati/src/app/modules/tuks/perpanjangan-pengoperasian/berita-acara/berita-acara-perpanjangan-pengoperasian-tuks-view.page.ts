import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { BeritaAcaraPerpanjanganPengoperasianTuks } from '@app/core/models/gen/beritaAcaraPerpanjanganPengoperasianTuks';
import { BeritaAcaraPerpanjanganPengoperasianTuksService } from '@app/core/services/sehati/beritaAcaraPerpanjanganPengoperasianTuks.service';
import { TuksService } from '@app/core/services/sehati/tuks.service';
import { forkJoin, map, mergeMap, of } from 'rxjs';

@Component({
  selector: 'app-berita-acara-perpanjangan-pengoperasian-tuks-view',
  templateUrl: 'berita-acara-perpanjangan-pengoperasian-tuks-view.page.html',
  styleUrls: ['berita-acara-perpanjangan-pengoperasian-tuks-view.page.scss']
})
export class BeritaAcaraPerpanjanganPengoperasianTuksViewPage {

  ba: BeritaAcaraPerpanjanganPengoperasianTuks;
  
  constructor(
    private route: ActivatedRoute,
    private tuksService: TuksService,
    private beritaAcaraPerpanjanganPengoperasianTuksService: BeritaAcaraPerpanjanganPengoperasianTuksService,
  ) {}

  ngOnInit(): void {
    let permitId = this.route.snapshot.paramMap.get('baId');
    this.fetch(parseInt(permitId));
  }

  fetch(id: number): void {
    let fetchEntity$ = this.beritaAcaraPerpanjanganPengoperasianTuksService.getAsync(id, { queryType: 'view' });    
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
