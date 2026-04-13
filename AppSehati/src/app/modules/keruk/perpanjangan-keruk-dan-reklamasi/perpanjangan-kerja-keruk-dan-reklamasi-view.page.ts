import { Component, Input, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { forkJoin, map, mergeMap, of } from 'rxjs';
import { LayananType } from '@app/core/models/gen/layananType';
import { KerjaKerukReklamasi } from '@app/core/models/gen/kerjaKerukReklamasi';
import { PerpanjanganKerjaKerukReklamasiService } from '@app/core/services/sehati/perpanjanganKerjaKerukReklamasi.service';
import { KerjaKerukReklamasiService } from '@app/core/services/sehati/kerjaKerukReklamasi.service';

@Component({
  selector: 'app-perpanjangan-kerja-keruk-dan-reklamasi-view',
  templateUrl: './perpanjangan-kerja-keruk-dan-reklamasi-view.page.html',
  styleUrls: ['./perpanjangan-kerja-keruk-dan-reklamasi-view.page.scss'],
})

export class PerpanjanganKerjaKerukDanReklamasiViewPage implements OnInit {

  @Input() permitId = Number(this.route.snapshot.paramMap.get('permitId'));
  @Input() tuksId = this.route.snapshot.paramMap.get('tuksId');

  selectedSegment: string = 'detail';
  permit: KerjaKerukReklamasi;
  layananType: LayananType = LayananType.KerjaKerukReklamasi;

  getAllChecklistsAsyncFn = this.perpanjanganKerjaKerukReklamasiService.getAllChecklistsAsync.bind(this.perpanjanganKerjaKerukReklamasiService);
  updateChecklistsAsyncFn = this.perpanjanganKerjaKerukReklamasiService.updateChecklistsAsync.bind(this.perpanjanganKerjaKerukReklamasiService);

  constructor(
    private route: ActivatedRoute,
    private kerjaKerukReklamasiService: KerjaKerukReklamasiService,
    private perpanjanganKerjaKerukReklamasiService: PerpanjanganKerjaKerukReklamasiService,
  ) {

  }

  ngOnInit() {
    this.fetch(this.permitId);
  }

  fetch(id: number): void {
    let fetchEntity$ = this.perpanjanganKerjaKerukReklamasiService.getAsync(id, { queryType: 'view' });
    let fetchKerjaKeruk$ = (tuksId: number) => tuksId ? this.kerjaKerukReklamasiService.getAsync(tuksId, { queryType: 'full' }) : of(null);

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
