import { Component, Input, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { forkJoin, map, mergeMap, of } from 'rxjs';
import { LayananType } from '@app/core/models/gen/layananType';
import { PengembanganTuks } from '@app/core/models/gen/pengembanganTuks';
import { PengembanganTuksService } from '@app/core/services/sehati/pengembanganTuks.service';
import { TuksService } from '@app/core/services/sehati/tuks.service';

@Component({
  selector: 'app-pengembangan-tuks-view',
  templateUrl: './pengembangan-tuks-view.page.html',
  styleUrls: ['./pengembangan-tuks-view.page.scss'],
})

export class PengembanganTuksViewPage implements OnInit {

  @Input() permitId = Number(this.route.snapshot.paramMap.get('permitId'));
  @Input() tuksId = this.route.snapshot.paramMap.get('tuksId');

  selectedSegment: string = 'detail';
  permit: PengembanganTuks;
  layananType: LayananType = LayananType.PengembanganTuks;

  getAllChecklistsAsyncFn = this.pengembanganTuksService.getAllChecklistsAsync.bind(this.pengembanganTuksService);
  updateChecklistsAsyncFn = this.pengembanganTuksService.updateChecklistsAsync.bind(this.pengembanganTuksService);

  
 

  constructor(
    private route: ActivatedRoute,
    private tuksService: TuksService,
    private pengembanganTuksService: PengembanganTuksService,
  ) { 
    
  }

  ngOnInit() {
  
    this.fetch(this.permitId);
    
  }

  fetch(id: number): void {
    let fetchEntity$ = this.pengembanganTuksService.getAsync(id, { queryType: 'view' });    
    let fetchTuks$ = (tuksId: number) => tuksId? this.tuksService.getAsync(tuksId, { queryType: 'full' }) : of(null);

    fetchEntity$
      .pipe(
        mergeMap((entity) => {
          return forkJoin([fetchTuks$(entity.fkTuksId)]).pipe(
            map(([tuks]) => {
              return {
                entity: entity,
                tuks: tuks,
              };
            })
          );
        })
      )
      .subscribe(({ entity, tuks }) => {
        let permit = entity;
        permit.tuks = tuks;

        this.permit = permit;
      });
  }
}
