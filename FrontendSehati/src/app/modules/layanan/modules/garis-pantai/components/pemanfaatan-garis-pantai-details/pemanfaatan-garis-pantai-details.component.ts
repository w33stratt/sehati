import { Component, Input } from '@angular/core';
import { PemanfaatanGarisPantai } from '@app/core/models/gen/pemanfaatanGarisPantai';

@Component({
  selector: 'app-pemanfaatan-garis-pantai-details',
  templateUrl: './pemanfaatan-garis-pantai-details.component.html',
  styleUrls: ['./pemanfaatan-garis-pantai-details.component.less'],
})
export class PemanfaatanGarisPantaiDetailsComponent {
  @Input() entity: PemanfaatanGarisPantai;

  constructor() {}
}
