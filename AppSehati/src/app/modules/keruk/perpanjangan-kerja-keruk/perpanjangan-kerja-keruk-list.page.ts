import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { KerjaKeruk } from '@app/core/models/gen/kerjaKeruk';
import { Query } from '@app/core/models/query';
import { PerpanjanganKerjaKerukService } from '@app/core/services/sehati/perpanjanganKerjaKeruk.service';
import { InfiniteScrollCustomEvent } from '@ionic/angular';

@Component({
  selector: 'app-perpanjangan-kerja-keruk-list',
  templateUrl: 'perpanjangan-kerja-keruk-list.page.html',
  styleUrls: ['perpanjangan-kerja-keruk-list.page.scss']
})
export class PerpanjanganKerjaKerukListPage {

  entities: KerjaKeruk[] = [];

  query: Query = {
    page: 1,
    perPage: 25,
    sort: '-id',
    queryType: 'list',
  };

  constructor(
    private permitService: PerpanjanganKerjaKerukService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.fetch();
  }

  fetch(): void {
    let checkingData = [];
    this.permitService.getAllAsync(this.query).subscribe((data) => {
      Object.keys(data).forEach(key => {
        checkingData.push(data[key]);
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
    this.router.navigate(['/perpanjangan-kerja-keruk/permit/'+entityId]);
  }
}
