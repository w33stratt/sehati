import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { KerjaKeruk } from '@app/core/models/gen/kerjaKeruk';
import { KerjaReklamasi } from '@app/core/models/gen/kerjaReklamasi';
import { PembangunanTuks } from '@app/core/models/gen/pembangunanTuks';
import { KerjaKerukService } from '@app/core/services/sehati/kerjaKeruk.service';
import { KerjaReklamasiService } from '@app/core/services/sehati/kerjaReklamasi.service';
import { PembangunanTuksService } from '@app/core/services/sehati/pembangunanTuks.service';
import { TuksService } from '@app/core/services/sehati/tuks.service';
import { forkJoin, map, mergeMap, of } from 'rxjs';

@Component({
  selector: 'app-kerja-reklamasi-view',
  templateUrl: './kerja-reklamasi-view.page.html',
  styleUrls: ['./kerja-reklamasi-view.page.scss'],
})
export class KerjaReklamasiViewPage implements OnInit {

  permit: KerjaReklamasi;

  constructor(
    private route: ActivatedRoute,
    private kerjaReklamasiService: KerjaReklamasiService,
  ) { }

  ngOnInit() {
    let permitId = this.route.snapshot.paramMap.get('permitId');
    this.fetch(parseInt(permitId));
  }

  fetch(id: number): void {
    let fetchEntity$ = this.kerjaReklamasiService.getAsync(id, { queryType: 'full' })

    fetchEntity$
      .subscribe((entity) => {
        let permit = entity;
        this.permit = permit;
      });
  }

}
