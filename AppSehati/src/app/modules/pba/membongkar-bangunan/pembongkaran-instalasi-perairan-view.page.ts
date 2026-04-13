import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { KerjaKeruk } from '@app/core/models/gen/kerjaKeruk';
import { PemanfaatanInstalasiPerairan } from '@app/core/models/gen/pemanfaatanInstalasiPerairan';
import { PembangunanTuks } from '@app/core/models/gen/pembangunanTuks';
import { PembongkaranInstalasiPerairan } from '@app/core/models/gen/pembongkaranInstalasiPerairan';
import { Sutt } from '@app/core/models/gen/sutt';
import { KerjaKerukService } from '@app/core/services/sehati/kerjaKeruk.service';
import { PemanfaatanInstalasiPerairanService } from '@app/core/services/sehati/pemanfaatanInstalasiPerairan.service';
import { PembangunanTuksService } from '@app/core/services/sehati/pembangunanTuks.service';
import { PembongkaranInstalasiPerairanService } from '@app/core/services/sehati/pembongkaranInstalasiPerairan.service';
import { SuttService } from '@app/core/services/sehati/sutt.service';
import { TuksService } from '@app/core/services/sehati/tuks.service';
import { forkJoin, map, mergeMap, of } from 'rxjs';

@Component({
  selector: 'app-pembongkaran-instalasi-perairan-view',
  templateUrl: './pembongkaran-instalasi-perairan-view.page.html',
  styleUrls: ['./pembongkaran-instalasi-perairan-view.page.scss'],
})
export class PembongkaranInstalasiPerairanViewPage implements OnInit {

  permit: PembongkaranInstalasiPerairan;

  constructor(
    private route: ActivatedRoute,
    private pembongkaranInstalasiPerairanService: PembongkaranInstalasiPerairanService,
  ) { }

  ngOnInit() {
    let permitId = this.route.snapshot.paramMap.get('permitId');
    this.fetch(parseInt(permitId));
  }

  fetch(id: number): void {
    let fetchEntity$ = this.pembongkaranInstalasiPerairanService.getAsync(id, { queryType: 'full' })

    fetchEntity$
      .subscribe((entity) => {
        let permit = entity;
        this.permit = permit;
      });
  }

}
