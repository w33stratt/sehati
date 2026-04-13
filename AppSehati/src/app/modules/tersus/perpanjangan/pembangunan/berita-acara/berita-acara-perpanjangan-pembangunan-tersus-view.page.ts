import { Component, Input, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { BeritaAcaraPerpanjanganPembangunanTersus } from '@app/core/models/gen/beritaAcaraPerpanjanganPembangunanTersus';
import { BeritaAcaraPerpanjanganPembangunanTersusService } from '@app/core/services/sehati/beritaAcaraPerpanjanganPembangunanTersus.service';
import { TersusService } from '@app/core/services/sehati/tersus.service';
import { forkJoin, map, mergeMap } from 'rxjs';

@Component({
  selector: 'app-berita-acara-perpanjangan-pembangunan-tersus-view',
  templateUrl: './berita-acara-perpanjangan-pembangunan-tersus-view.page.html',
  styleUrls: ['./berita-acara-perpanjangan-pembangunan-tersus-view.page.scss'],
})
export class BeritaAcaraPerpanjanganPembangunanTersusViewPage implements OnInit {

  @Input() beritaAcaraId= this.route.snapshot.paramMap.get('beritaAcaraId');;

  beritaAcara: BeritaAcaraPerpanjanganPembangunanTersus;

  constructor(
    private route: ActivatedRoute,
    private baService: BeritaAcaraPerpanjanganPembangunanTersusService,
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
