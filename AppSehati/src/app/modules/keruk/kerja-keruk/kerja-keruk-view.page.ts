import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { KerjaKeruk } from '@app/core/models/gen/kerjaKeruk';
import { PembangunanTuks } from '@app/core/models/gen/pembangunanTuks';
import { KerjaKerukService } from '@app/core/services/sehati/kerjaKeruk.service';
import { PembangunanTuksService } from '@app/core/services/sehati/pembangunanTuks.service';
import { TuksService } from '@app/core/services/sehati/tuks.service';
import { forkJoin, map, mergeMap, of } from 'rxjs';

@Component({
  selector: 'app-kerja-keruk-view',
  templateUrl: './kerja-keruk-view.page.html',
  styleUrls: ['./kerja-keruk-view.page.scss'],
})
export class KerjaKerukViewPage implements OnInit {

  permit: KerjaKeruk;

  constructor(
    private route: ActivatedRoute,
    private kerjaKerukService: KerjaKerukService,
  ) { }

  ngOnInit() {
    let permitId = this.route.snapshot.paramMap.get('permitId');
    this.fetch(parseInt(permitId));
  }

  fetch(id: number): void {
    let fetchEntity$ = this.kerjaKerukService.getAsync(id, { queryType: 'full' })

    fetchEntity$
      .subscribe((entity) => {
        let permit = entity;
        this.permit = permit;
      });
  }

}
