import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { KerjaKerukReklamasi } from '@app/core/models/gen/kerjaKerukReklamasi';
import { Query } from '@app/core/models/query';
import { PerpanjanganKerjaKerukReklamasiService } from '@app/core/services/sehati/perpanjanganKerjaKerukReklamasi.service';
import { InfiniteScrollCustomEvent } from '@ionic/angular';

@Component({
  selector: 'app-perpanjangan-kerja-keruk-dan-reklamasi-list',
  templateUrl: 'perpanjangan-kerja-keruk-dan-reklamasi-list.page.html',
  styleUrls: ['perpanjangan-kerja-keruk-dan-reklamasi-list.page.scss']
})
export class PerpanjanganKerjaKerukDanReklamasiListPage {

  entities: KerjaKerukReklamasi[] = [];

  query: Query = {
    page: 1,
    perPage: 25,
    sort: '-id',
    queryType: 'list',
  };

  constructor(
    private permitService: PerpanjanganKerjaKerukReklamasiService,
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
    this.router.navigate(['/perpanjangan-kerja-keruk-dan-reklamasi/permit/'+entityId]);
  }
}
