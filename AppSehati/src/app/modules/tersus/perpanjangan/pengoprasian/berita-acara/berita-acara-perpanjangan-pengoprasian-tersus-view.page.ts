import { Component, Input, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { BeritaAcaraPerpanjanganPengoperasianTersus } from '@app/core/models/gen/beritaAcaraPerpanjanganPengoperasianTersus';
import { BeritaAcaraPerpanjanganPengoperasianTersusDocumentType } from '@app/core/models/gen/beritaAcaraPerpanjanganPengoperasianTersusDocumentType';
import { TersusDocumentType } from '@app/core/models/gen/tersusDocumentType';
import { BeritaAcaraPerpanjanganPengoperasianTersusService } from '@app/core/services/sehati/beritaAcaraPerpanjanganPengoperasianTersus.service';
import { TersusService } from '@app/core/services/sehati/tersus.service';
import { forkJoin, map, mergeMap } from 'rxjs';

@Component({
  selector: 'app-berita-acara-perpanjangan-pengoprasian-tersus-view',
  templateUrl: './berita-acara-perpanjangan-pengoprasian-tersus-view.page.html',
  styleUrls: ['./berita-acara-perpanjangan-pengoprasian-tersus-view.page.scss'],
})
export class BeritaAcaraPerpanjanganPengoprasianTersusViewPage implements OnInit {

  @Input() beritaAcaraId= this.route.snapshot.paramMap.get('beritaAcaraId');;

  beritaAcara: BeritaAcaraPerpanjanganPengoperasianTersus;
  
  
  constructor(
    private route: ActivatedRoute,
    private baService: BeritaAcaraPerpanjanganPengoperasianTersusService,
    private tersusService: TersusService,
  ) { }

  ngOnInit() {
    this.beritaAcaraId && this.fetch(this.beritaAcaraId);
  }

  fetch(id: string): void {
    let fetchBa$ = this.baService.getAsync(Number(id), { queryType: 'view' })
    let fetchTersus$ = (tersusId: number) => this.tersusService.getAsync(tersusId, { queryType: 'full' });

    fetchBa$
      .pipe(mergeMap((ba) => {
        return forkJoin([
          fetchTersus$(ba.fkTersusId)
        ]).pipe(
          map(([tersus]) => {
            return {
              ba: ba,
              tersus: tersus
            }
          })
        );
      }))
      .subscribe(({ ba, tersus }) => {
        let beritaAcara = ba;
        beritaAcara.tersus = tersus;

        this.beritaAcara = beritaAcara;
        // this.documents = getBeritaAcaraPerpanjanganPengoperasianTersusDocumentConfigurations(
        //   this.baService,
        //   beritaAcara.documents,
        //   getAllBeritaAcaraPerpanjanganPengoperasianTersusDocumentTypes(),
        // );
      });
  }

}
