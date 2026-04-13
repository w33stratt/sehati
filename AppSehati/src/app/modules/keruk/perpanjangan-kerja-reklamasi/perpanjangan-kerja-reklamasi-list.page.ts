import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { KerjaReklamasi } from '@app/core/models/gen/kerjaReklamasi';
import { Query } from '@app/core/models/query';
import { PerpanjanganKerjaReklamasiService } from '@app/core/services/sehati/perpanjanganKerjaReklamasi.service';
import { InfiniteScrollCustomEvent } from '@ionic/angular';

@Component({
  selector: 'app-perpanjangan-kerja-reklamasi-list',
  templateUrl: 'perpanjangan-kerja-reklamasi-list.page.html',
  styleUrls: ['perpanjangan-kerja-reklamasi-list.page.scss']
})
export class PerpanjanganKerjaReklamasiListPage {

  entities: KerjaReklamasi[] = [];

  query: Query = {
    page: 1,
    perPage: 25,
    sort: '-id',
    queryType: 'list',
  };

  constructor(
    private permitService: PerpanjanganKerjaReklamasiService,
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
    this.router.navigate(['/perpanjangan-kerja-reklamasi/permit/'+entityId]);
  }
}
