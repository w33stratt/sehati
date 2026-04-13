import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { PemanfaatanGarisPantai } from '@app/core/models/gen/pemanfaatanGarisPantai';
import { Query } from '@app/core/models/query';
import { PemanfaatanGarisPantaiService } from '@app/core/services/sehati/pemanfaatanGarisPantai.service';
import { InfiniteScrollCustomEvent } from '@ionic/angular';

@Component({
  selector: 'app-pemanfaatan-garis-pantai-list',
  templateUrl: './pemanfaatan-garis-pantai-list.page.html',
  styleUrls: ['./pemanfaatan-garis-pantai-list.page.scss'],
})
export class PemanfaatanGarisPantaiListPage implements OnInit {

  
  entities: PemanfaatanGarisPantai[] = [];

  query: Query = {
    page: 1,
    perPage: 25,
    sort: '-id',
    queryType: 'list',
  };

  constructor(
    private permitService: PemanfaatanGarisPantaiService,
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
    this.router.navigate(['/garis-pantai/pemanfaatan/'+entityId]);
  }

}
