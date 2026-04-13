import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { KerjaKeruk } from '@app/core/models/gen/kerjaKeruk';
import { PemanfaatanInstalasiPerairan } from '@app/core/models/gen/pemanfaatanInstalasiPerairan';
import { PembangunanTuks } from '@app/core/models/gen/pembangunanTuks';
import { Sutt } from '@app/core/models/gen/sutt';
import { Query } from '@app/core/models/query';
import { KerjaKerukService } from '@app/core/services/sehati/kerjaKeruk.service';
import { PemanfaatanInstalasiPerairanService } from '@app/core/services/sehati/pemanfaatanInstalasiPerairan.service';
import { PembangunanTuksService } from '@app/core/services/sehati/pembangunanTuks.service';
import { SuttService } from '@app/core/services/sehati/sutt.service';
import { InfiniteScrollCustomEvent } from '@ionic/angular';

@Component({
  selector: 'app-pemanfaatan-instalasi-perairan-list',
  templateUrl: './pemanfaatan-instalasi-perairan-list.page.html',
  styleUrls: ['./pemanfaatan-instalasi-perairan-list.page.scss'],
})
export class PemanfaatanInstalasiPerairanListPage implements OnInit {

  entities: PemanfaatanInstalasiPerairan[] = [];

  query: Query = {
    page: 1,
    perPage: 25,
    sort: '-id',
    queryType: 'list',
  };

  constructor(
    private permitService: PemanfaatanInstalasiPerairanService,
    private router: Router
  ) { }

  ngOnInit() {
    this.fetch();
  }

  fetch(): void {
    let checkingData = [];
    this.permitService.getAllAsync(this.query).subscribe((data) => {
      Object.keys(data).forEach(key => {
        if(data[key].lastStatus != 999 && data[key].lastStatus != 777 && data[key].lastStatus != null) {
          checkingData.push(data[key]);
        }
      });
      if (checkingData.length > 0) {
        this.entities.push(...checkingData);
        this.query.page++;
      }
    });
  }

  onIonInfinite(ev) {
    this.fetch();
    setTimeout(() => {
      (ev as InfiniteScrollCustomEvent).target.complete();
    }, 500);
  }

  view(entityId) {
    this.router.navigate(['/pemanfaatan-instalasi-perairan/permit/'+entityId]);
  }

}
