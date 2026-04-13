import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { KerjaKeruk } from '@app/core/models/gen/kerjaKeruk';
import { KerjaReklamasi } from '@app/core/models/gen/kerjaReklamasi';
import { PembangunanTuks } from '@app/core/models/gen/pembangunanTuks';
import { Query } from '@app/core/models/query';
import { KerjaKerukService } from '@app/core/services/sehati/kerjaKeruk.service';
import { KerjaReklamasiService } from '@app/core/services/sehati/kerjaReklamasi.service';
import { PembangunanTuksService } from '@app/core/services/sehati/pembangunanTuks.service';
import { InfiniteScrollCustomEvent } from '@ionic/angular';

@Component({
  selector: 'app-kerja-reklamasi-list',
  templateUrl: './kerja-reklamasi-list.page.html',
  styleUrls: ['./kerja-reklamasi-list.page.scss'],
})
export class KerjaReklamasiListPage implements OnInit {

  entities: KerjaReklamasi[] = [];

  query: Query = {
    page: 1,
    perPage: 25,
    sort: '-id',
    queryType: 'list',
  };

  constructor(
    private permitService: KerjaReklamasiService,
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
    this.router.navigate(['/kerjareklamasi/permit/'+entityId]);
  }

}
