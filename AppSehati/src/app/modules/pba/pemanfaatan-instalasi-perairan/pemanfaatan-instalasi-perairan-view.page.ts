import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { KerjaKeruk } from '@app/core/models/gen/kerjaKeruk';
import { PemanfaatanInstalasiPerairan } from '@app/core/models/gen/pemanfaatanInstalasiPerairan';
import { PembangunanTuks } from '@app/core/models/gen/pembangunanTuks';
import { Sutt } from '@app/core/models/gen/sutt';
import { KerjaKerukService } from '@app/core/services/sehati/kerjaKeruk.service';
import { PemanfaatanInstalasiPerairanService } from '@app/core/services/sehati/pemanfaatanInstalasiPerairan.service';
import { PembangunanTuksService } from '@app/core/services/sehati/pembangunanTuks.service';
import { SuttService } from '@app/core/services/sehati/sutt.service';
import { TuksService } from '@app/core/services/sehati/tuks.service';
import { forkJoin, map, mergeMap, of } from 'rxjs';

@Component({
  selector: 'app-pemanfaatan-instalasi-perairan-view',
  templateUrl: './pemanfaatan-instalasi-perairan-view.page.html',
  styleUrls: ['./pemanfaatan-instalasi-perairan-view.page.scss'],
})
export class PemanfaatanInstalasiPerairanViewPage implements OnInit {

  permit: PemanfaatanInstalasiPerairan;

  constructor(
    private route: ActivatedRoute,
    private pemanfaatanInstalasiPerairanService: PemanfaatanInstalasiPerairanService,
  ) { }

  ngOnInit() {
    let permitId = this.route.snapshot.paramMap.get('permitId');
    this.fetch(parseInt(permitId));
  }

  fetch(id: number): void {
    let fetchEntity$ = this.pemanfaatanInstalasiPerairanService.getAsync(id, { queryType: 'full' })

    fetchEntity$
      .subscribe((entity) => {
        let permit = entity;
        this.permit = permit;
      });
  }

}
