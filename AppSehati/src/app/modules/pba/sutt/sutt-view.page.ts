import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { KerjaKeruk } from '@app/core/models/gen/kerjaKeruk';
import { PembangunanTuks } from '@app/core/models/gen/pembangunanTuks';
import { Sutt } from '@app/core/models/gen/sutt';
import { KerjaKerukService } from '@app/core/services/sehati/kerjaKeruk.service';
import { PembangunanTuksService } from '@app/core/services/sehati/pembangunanTuks.service';
import { SuttService } from '@app/core/services/sehati/sutt.service';
import { TuksService } from '@app/core/services/sehati/tuks.service';
import { forkJoin, map, mergeMap, of } from 'rxjs';

@Component({
  selector: 'app-sutt-view',
  templateUrl: './sutt-view.page.html',
  styleUrls: ['./sutt-view.page.scss'],
})
export class SuttViewPage implements OnInit {

  permit: Sutt;

  constructor(
    private route: ActivatedRoute,
    private suttService: SuttService,
  ) { }

  ngOnInit() {
    let permitId = this.route.snapshot.paramMap.get('permitId');
    this.fetch(parseInt(permitId));
  }

  fetch(id: number): void {
    let fetchEntity$ = this.suttService.getAsync(id, { queryType: 'full' })

    fetchEntity$
      .subscribe((entity) => {
        let permit = entity;
        this.permit = permit;
      });
  }

}
