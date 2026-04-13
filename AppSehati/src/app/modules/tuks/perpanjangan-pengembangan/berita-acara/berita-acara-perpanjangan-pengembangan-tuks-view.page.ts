import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { BeritaAcaraPerpanjanganPengembanganTuks } from '@app/core/models/gen/beritaAcaraPerpanjanganPengembanganTuks';
import { BeritaAcaraPerpanjanganPengembanganTuksService } from '@app/core/services/sehati/beritaAcaraPerpanjanganPengembanganTuks.service';
import { TuksService } from '@app/core/services/sehati/tuks.service';
import { forkJoin, map, mergeMap, of } from 'rxjs';

@Component({
  selector: 'app-berita-acara-perpanjangan-pengembangan-tuks-view',
  templateUrl: 'berita-acara-perpanjangan-pengembangan-tuks-view.page.html',
  styleUrls: ['berita-acara-perpanjangan-pengembangan-tuks-view.page.scss']
})
export class BeritaAcaraPerpanjanganPengembanganTuksViewPage {

  ba: BeritaAcaraPerpanjanganPengembanganTuks;
  
  constructor(
    private route: ActivatedRoute,
    private tuksService: TuksService,
    private beritaAcaraPerpanjanganPengembanganTuksService: BeritaAcaraPerpanjanganPengembanganTuksService,
  ) {}

  ngOnInit(): void {
    let permitId = this.route.snapshot.paramMap.get('baId');
    this.fetch(parseInt(permitId));
  }

  fetch(id: number): void {
    let fetchEntity$ = this.beritaAcaraPerpanjanganPengembanganTuksService.getAsync(id, { queryType: 'view' });    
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
