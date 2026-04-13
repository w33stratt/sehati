import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { KerjaKeruk } from '@app/core/models/gen/kerjaKeruk';
import { PembangunanTuks } from '@app/core/models/gen/pembangunanTuks';
import { Query } from '@app/core/models/query';
import { KerjaKerukService } from '@app/core/services/sehati/kerjaKeruk.service';
import { PembangunanTuksService } from '@app/core/services/sehati/pembangunanTuks.service';
import { InfiniteScrollCustomEvent } from '@ionic/angular';

@Component({
  selector: 'app-kerja-keruk-list',
  templateUrl: './kerja-keruk-list.page.html',
  styleUrls: ['./kerja-keruk-list.page.scss'],
})
export class KerjaKerukListPage implements OnInit {

  entities: KerjaKeruk[] = [];

  query: Query = {
    page: 1,
    perPage: 25,
    sort: '-id',
    queryType: 'list',
  };

  constructor(
    private permitService: KerjaKerukService,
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
    this.router.navigate(['/kerjakeruk/permit/'+entityId]);
  }

}
