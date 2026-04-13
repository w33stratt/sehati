import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { KerjaKeruk } from '@app/core/models/gen/kerjaKeruk';
import { PembangunanTuks } from '@app/core/models/gen/pembangunanTuks';
import { Sutt } from '@app/core/models/gen/sutt';
import { Query } from '@app/core/models/query';
import { KerjaKerukService } from '@app/core/services/sehati/kerjaKeruk.service';
import { PembangunanTuksService } from '@app/core/services/sehati/pembangunanTuks.service';
import { SuttService } from '@app/core/services/sehati/sutt.service';
import { InfiniteScrollCustomEvent } from '@ionic/angular';

@Component({
  selector: 'app-sutt-list',
  templateUrl: './sutt-list.page.html',
  styleUrls: ['./sutt-list.page.scss'],
})
export class SuttListPage implements OnInit {

  entities: Sutt[] = [];

  query: Query = {
    page: 1,
    perPage: 25,
    sort: '-id',
    queryType: 'list',
  };

  constructor(
    private permitService: SuttService,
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
    this.router.navigate(['/sutt/permit/'+entityId]);
  }

}
