import { Component, Input, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { forkJoin, map, mergeMap, of } from 'rxjs';
import { LayananType } from '@app/core/models/gen/layananType';
import { KerjaKerukReklamasi } from '@app/core/models/gen/kerjaKerukReklamasi';
import { KerjaKerukReklamasiService } from '@app/core/services/sehati/kerjaKerukReklamasi.service';
import { KerjaKerukService } from '@app/core/services/sehati/kerjaKeruk.service';

@Component({
  selector: 'app-keruk-dan-reklamasi-view',
  templateUrl: './keruk-dan-reklamasi-view.page.html',
  styleUrls: ['./keruk-dan-reklamasi-view.page.scss'],
})

export class KerukDanReklamasiViewPage implements OnInit {

  @Input() permitId = Number(this.route.snapshot.paramMap.get('permitId'));
  @Input() tuksId = this.route.snapshot.paramMap.get('tuksId');

  selectedSegment: string = 'detail';
  permit: KerjaKerukReklamasi;
  layananType: LayananType = LayananType.KerjaKerukReklamasi;

  getAllChecklistsAsyncFn = this.kerjaKerukReklamasiService.getAllChecklistsAsync.bind(this.kerjaKerukReklamasiService);
  updateChecklistsAsyncFn = this.kerjaKerukReklamasiService.updateChecklistsAsync.bind(this.kerjaKerukReklamasiService);

  constructor(
    private route: ActivatedRoute,
    private kerjaKerukService: KerjaKerukService,
    private kerjaKerukReklamasiService: KerjaKerukReklamasiService,
  ) {

  }

  ngOnInit() {
    this.fetch(this.permitId);
  }

  fetch(id: number): void {
    let fetchEntity$ = this.kerjaKerukReklamasiService.getAsync(id, { queryType: 'view' });
    let fetchKerjaKeruk$ = (tuksId: number) => tuksId ? this.kerjaKerukService.getAsync(tuksId, { queryType: 'full' }) : of(null);

    fetchEntity$
      .pipe(
        mergeMap((entity) => {
          return forkJoin([fetchKerjaKeruk$(entity.fkPaymentId)]).pipe(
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
        let permit = entity;
        // permit.kerja = tuks;

        this.permit = permit;
      });
  }
}
