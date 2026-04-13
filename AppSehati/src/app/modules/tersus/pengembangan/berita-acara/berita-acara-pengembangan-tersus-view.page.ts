import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { BeritaAcaraPengembanganTersus } from '@app/core/models/gen/beritaAcaraPengembanganTersus';
import { BeritaAcaraPengembanganTersusService } from '@app/core/services/sehati/beritaAcaraPengembanganTersus.service';
import { TersusService } from '@app/core/services/sehati/tersus.service';
import { forkJoin, map, mergeMap, of } from 'rxjs';

@Component({
  selector: 'app-berita-acara-pengembangan-tersus-view',
  templateUrl: 'berita-acara-pengembangan-tersus-view.page.html',
  styleUrls: ['berita-acara-pengembangan-tersus-view.page.scss']
})
export class BeritaAcaraPengembanganTersusViewPage {

  ba: BeritaAcaraPengembanganTersus;
  
  constructor(
    private route: ActivatedRoute,
    private tersusService: TersusService,
    private beritaAcaraPengembanganTersusService: BeritaAcaraPengembanganTersusService,
  ) {}

  ngOnInit(): void {
    let permitId = this.route.snapshot.paramMap.get('baId');
    this.fetch(parseInt(permitId));
  }

  fetch(id: number): void {
    let fetchEntity$ = this.beritaAcaraPengembanganTersusService.getAsync(id, { queryType: 'view' });    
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
