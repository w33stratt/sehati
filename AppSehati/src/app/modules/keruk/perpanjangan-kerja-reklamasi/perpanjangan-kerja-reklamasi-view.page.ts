import { Component, Input, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { forkJoin, map, mergeMap, of } from 'rxjs';
import { LayananType } from '@app/core/models/gen/layananType';
import { KerjaReklamasi } from '@app/core/models/gen/kerjaReklamasi';
import { PerpanjanganKerjaReklamasiService } from '@app/core/services/sehati/perpanjanganKerjaReklamasi.service';
import { KerjaReklamasiService } from '@app/core/services/sehati/kerjaReklamasi.service';

@Component({
  selector: 'app-perpanjangan-kerja-reklamasi-view',
  templateUrl: './perpanjangan-kerja-reklamasi-view.page.html',
  styleUrls: ['./perpanjangan-kerja-reklamasi-view.page.scss'],
})

export class PerpanjanganKerjaReklamasiViewPage implements OnInit {

  @Input() permitId = Number(this.route.snapshot.paramMap.get('permitId'));
  @Input() tuksId = this.route.snapshot.paramMap.get('tuksId');

  selectedSegment: string = 'detail';
  permit: KerjaReklamasi;
  layananType: LayananType = LayananType.KerjaReklamasi;

  getAllChecklistsAsyncFn = this.perpanjanganKerjaReklamasiService.getAllChecklistsAsync.bind(this.perpanjanganKerjaReklamasiService);
  updateChecklistsAsyncFn = this.perpanjanganKerjaReklamasiService.updateChecklistsAsync.bind(this.perpanjanganKerjaReklamasiService);

  constructor(
    private route: ActivatedRoute,
    private kerjaKerukService: KerjaReklamasiService,
    private perpanjanganKerjaReklamasiService: PerpanjanganKerjaReklamasiService,
  ) {

  }

  ngOnInit() {
    this.fetch(this.permitId);
  }

  fetch(id: number): void {
    let fetchEntity$ = this.perpanjanganKerjaReklamasiService.getAsync(id, { queryType: 'view' });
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
