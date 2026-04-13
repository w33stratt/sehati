import { Component, Input, OnInit } from '@angular/core';
import { PemanfaatanGarisPantai } from '@app/core/models/gen/pemanfaatanGarisPantai';

@Component({
  selector: 'app-pemanfaatan-garis-pantai-details',
  templateUrl: './pemanfaatan-garis-pantai-details.component.html',
  styleUrls: ['./pemanfaatan-garis-pantai-details.component.scss'],
})
export class PemanfaatanGarisPantaiDetailsComponent  implements OnInit {

  @Input() entity: PemanfaatanGarisPantai;

  constructor() { }

  ngOnInit() {}

}
