import { Component, Input, OnInit, SimpleChanges } from '@angular/core';
import { Tersus } from '@app/core/models/gen/tersus';
import { TersusDocumentType } from '@app/core/models/gen/tersusDocumentType';
import { TersusKbli } from '@app/core/models/gen/tersusKbli';
import { Tuks } from '@app/core/models/gen/tuks';
import { TuksKbli } from '@app/core/models/gen/tuksKbli';
import { TersusService } from '@app/core/services/sehati/tersus.service';
import { TuksService } from '@app/core/services/sehati/tuks.service';

@Component({
  selector: 'app-tuks-view',
  templateUrl: './tuks-view.component.html',
  styleUrls: ['./tuks-view.component.scss'],
})
export class TuksViewComponent  implements OnInit {
  @Input() tuks: Tuks;
  
  @Input() tuksKBLIData: TuksKbli[];

  constructor(
    private tuksService: TuksService,
  ) { }

  ngOnInit(): void {
    this.tuksKBLIData = this.tuks?.tuksKblis
  }


}
