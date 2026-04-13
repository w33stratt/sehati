import { Component, Input, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { forkJoin, map, mergeMap, of } from 'rxjs';
import { LayananType } from '@app/core/models/gen/layananType';
import { KerjaKeruk } from '@app/core/models/gen/kerjaKeruk';
import { PerpanjanganKerjaKerukService } from '@app/core/services/sehati/perpanjanganKerjaKeruk.service';
import { KerjaKerukService } from '@app/core/services/sehati/kerjaKeruk.service';

@Component({
  selector: 'app-perpanjangan-kerja-keruk-view',
  templateUrl: './perpanjangan-kerja-keruk-view.page.html',
  styleUrls: ['./perpanjangan-kerja-keruk-view.page.scss'],
})

export class PerpanjanganKerjaKerukViewPage implements OnInit {

  @Input() permitId = Number(this.route.snapshot.paramMap.get('permitId'));
  @Input() tuksId = this.route.snapshot.paramMap.get('tuksId');

  selectedSegment: string = 'detail';
  permit: KerjaKeruk;
  layananType: LayananType = LayananType.KerjaKeruk;

  getAllChecklistsAsyncFn = this.perpanjanganKerjaKerukService.getAllChecklistsAsync.bind(this.perpanjanganKerjaKerukService);
  updateChecklistsAsyncFn = this.perpanjanganKerjaKerukService.updateChecklistsAsync.bind(this.perpanjanganKerjaKerukService);

  constructor(
    private route: ActivatedRoute,
    private kerjaKerukService: KerjaKerukService,
    private perpanjanganKerjaKerukService: PerpanjanganKerjaKerukService,
  ) {

  }

  ngOnInit() {
    this.fetch(this.permitId);
  }

  fetch(id: number): void {
    let fetchEntity$ = this.perpanjanganKerjaKerukService.getAsync(id, { queryType: 'view' });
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
