import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Rso } from '@app/core/models/gen/rso';
import { RsoService } from '@app/core/services/sehati/rso.service';
import { forkJoin, map, mergeMap, of } from 'rxjs';

@Component({
  selector: 'app-rso-view',
  templateUrl: './rso-view.page.html',
  styleUrls: ['./rso-view.page.scss'],
})
export class RsoViewPage implements OnInit {

  permit: Rso;

  constructor(
    private route: ActivatedRoute,
    private rsoService: RsoService,
  ) { }

  ngOnInit() {
    let permitId = this.route.snapshot.paramMap.get('Id');
    this.fetch(parseInt(permitId));
  }

  fetch(id: number): void {
    let fetchEntity$ = this.rsoService.getAsync(id, { queryType: 'view' });    
    let fetchTuks$ = (tuksId: number) => tuksId? this.rsoService.getAsync(tuksId, { queryType: 'full' }) : of(null);

    fetchEntity$
      .pipe(
        mergeMap((entity) => {
          return forkJoin([fetchTuks$(entity.id)]).pipe(
            map(([tuks]) => {
              return {
                entity: entity,
                tuks: tuks,
              };
            })
          );
        })
      )
      .subscribe(({ entity, }) => {
        let permit = entity;
      
        this.permit = permit;
      });
  }
}
