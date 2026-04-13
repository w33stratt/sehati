import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Salvage } from '@app/core/models/gen/salvage';
import { Query } from '@app/core/models/query';
import { SalvageService } from '@app/core/services/sehati/salvage.service';
import { InfiniteScrollCustomEvent } from '@ionic/angular';

@Component({
  selector: 'app-salvage-pba-list',
  templateUrl: './salvage-pba-list.page.html',
  styleUrls: ['./salvage-pba-list.page.scss'],
})
export class SalvagePbaListPage implements OnInit {

  entities: Salvage[] = [];

  query: Query = {
    page: 1,
    perPage: 25,
    sort: '-id',
    queryType: 'list',
  };

  constructor(
    private router: Router,
    private permitService: SalvageService,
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
    this.router.navigate(['/pba/salvage/'+entityId]);
  }

}
