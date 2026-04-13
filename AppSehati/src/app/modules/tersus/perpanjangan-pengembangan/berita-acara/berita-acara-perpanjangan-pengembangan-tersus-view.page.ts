import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { BeritaAcaraPerpanjanganPengembanganTersus } from '@app/core/models/gen/beritaAcaraPerpanjanganPengembanganTersus';
import { BeritaAcaraPerpanjanganPengembanganTersusService } from '@app/core/services/sehati/beritaAcaraPerpanjanganPengembanganTersus.service';
import { TersusService } from '@app/core/services/sehati/tersus.service';
import { forkJoin, map, mergeMap, of } from 'rxjs';

@Component({
  selector: 'app-berita-acara-perpanjangan-pengembangan-tersus-view',
  templateUrl: 'berita-acara-perpanjangan-pengembangan-tersus-view.page.html',
  styleUrls: ['berita-acara-perpanjangan-pengembangan-tersus-view.page.scss']
})
export class BeritaAcaraPerpanjanganPengembanganTersusViewPage {

  ba: BeritaAcaraPerpanjanganPengembanganTersus;
  
  constructor(
    private route: ActivatedRoute,
    private tersusService: TersusService,
    private beritaAcaraPerpanjanganPengembanganTersusService: BeritaAcaraPerpanjanganPengembanganTersusService,
  ) {}

  ngOnInit(): void {
    let permitId = this.route.snapshot.paramMap.get('baId');
    this.fetch(parseInt(permitId));
  }

  fetch(id: number): void {
    let fetchEntity$ = this.beritaAcaraPerpanjanganPengembanganTersusService.getAsync(id, { queryType: 'view' });    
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
