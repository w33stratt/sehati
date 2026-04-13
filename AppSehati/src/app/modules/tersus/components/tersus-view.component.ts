import { Component, Input, OnInit, SimpleChanges } from '@angular/core';
import { Tersus } from '@app/core/models/gen/tersus';
import { TersusDocumentType } from '@app/core/models/gen/tersusDocumentType';
import { TersusKbli } from '@app/core/models/gen/tersusKbli';
import { TersusService } from '@app/core/services/sehati/tersus.service';

@Component({
  selector: 'app-tersus-view',
  templateUrl: './tersus-view.component.html',
  styleUrls: ['./tersus-view.component.scss'],
})
export class TersusViewComponent  implements OnInit {
  @Input() tersus: Tersus;
  
  @Input() tersusKBLIData: TersusKbli[];

  constructor(
    private tersusService: TersusService,
  ) { }

  ngOnInit(): void {
    this.tersusKBLIData = this.tersus?.tersusKblis
  }


}
