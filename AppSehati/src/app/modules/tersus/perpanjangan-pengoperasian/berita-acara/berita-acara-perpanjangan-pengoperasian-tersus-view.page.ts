import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { BeritaAcaraPerpanjanganPengembanganTersus } from '@app/core/models/gen/beritaAcaraPerpanjanganPengembanganTersus';
import { BeritaAcaraPerpanjanganPengoperasianTersus } from '@app/core/models/gen/beritaAcaraPerpanjanganPengoperasianTersus';
import { BeritaAcaraPerpanjanganPengembanganTersusService } from '@app/core/services/sehati/beritaAcaraPerpanjanganPengembanganTersus.service';
import { BeritaAcaraPerpanjanganPengoperasianTersusService } from '@app/core/services/sehati/beritaAcaraPerpanjanganPengoperasianTersus.service';
import { TersusService } from '@app/core/services/sehati/tersus.service';
import { forkJoin, map, mergeMap, of } from 'rxjs';

@Component({
  selector: 'app-berita-acara-perpanjangan-pengoperasian-tersus-view',
  templateUrl: 'berita-acara-perpanjangan-pengoperasian-tersus-view.page.html',
  styleUrls: ['berita-acara-perpanjangan-pengoperasian-tersus-view.page.scss']
})
export class BeritaAcaraPerpanjanganPengoperasianTersusViewPage {

  ba: BeritaAcaraPerpanjanganPengoperasianTersus;
  
  constructor(
    private route: ActivatedRoute,
    private tersusService: TersusService,
    private beritaAcaraPerpanjanganPengoperasianTersusService: BeritaAcaraPerpanjanganPengoperasianTersusService,
  ) {}

  ngOnInit(): void {
    let permitId = this.route.snapshot.paramMap.get('baId');
    this.fetch(parseInt(permitId));
  }

  fetch(id: number): void {
    let fetchEntity$ = this.beritaAcaraPerpanjanganPengoperasianTersusService.getAsync(id, { queryType: 'view' });    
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
