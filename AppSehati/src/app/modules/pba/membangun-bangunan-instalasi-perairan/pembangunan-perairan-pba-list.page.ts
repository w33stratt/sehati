import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { PembangunanInstalasiPerairan } from '@app/core/models/gen/pembangunanInstalasiPerairan';
import { Query } from '@app/core/models/query';
import { PembangunanInstalasiPerairanService } from '@app/core/services/sehati/pembangunanInstalasiPerairan.service';
import { InfiniteScrollCustomEvent } from '@ionic/angular';

@Component({
  selector: 'app-pembangunan-perairan-pba-list',
  templateUrl: './pembangunan-perairan-pba-list.page.html',
  styleUrls: ['./pembangunan-perairan-pba-list.page.scss'],
})
export class PembangunanPerairanPbaListPage implements OnInit {

  entities: PembangunanInstalasiPerairan[] = [];

  query: Query = {
    page: 1,
    perPage: 25,
    sort: '-id',
    queryType: 'list'
  }

  constructor(
    private router: Router,
    private permitService: PembangunanInstalasiPerairanService,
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
    this.router.navigate(['/pba/membangun-bangunan-instalasi-perairan/'+entityId]);
  }

}
