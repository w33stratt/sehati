import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { BeritaAcaraPengembanganTuks } from '@app/core/models/gen/beritaAcaraPengembanganTuks';
import { BeritaAcaraPengembanganTuksService } from '@app/core/services/sehati/beritaAcaraPengembanganTuks.service';
import { TuksService } from '@app/core/services/sehati/tuks.service';
import { forkJoin, map, mergeMap, of } from 'rxjs';

@Component({
  selector: 'app-berita-acara-pengembangan-tuks-view',
  templateUrl: './berita-acara-pengembangan-tuks-view.page.html',
  styleUrls: ['./berita-acara-pengembangan-tuks-view.page.scss'],
})
export class BeritaAcaraPengembanganTuksViewPage implements OnInit {


  ba: BeritaAcaraPengembanganTuks;

  constructor(
    private route: ActivatedRoute,
    private tuksService: TuksService,
    private beritaAcaraPengembanganTuksService: BeritaAcaraPengembanganTuksService,
  ) { }

  ngOnInit() {
    let baId = this.route.snapshot.paramMap.get('baId');
    this.fetch(parseInt(baId));
  }

  fetch(id: number): void {
    let fetchEntity$ = this.beritaAcaraPengembanganTuksService.getAsync(id, { queryType: 'view' });    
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
