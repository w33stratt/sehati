import { Component, Input, OnInit } from '@angular/core';
import { SiukakExpert } from '@app/core/models/gen/siukakExpert';

@Component({
  selector: 'app-siukak-expert',
  templateUrl: './siukak-expert.component.html',
  styleUrls: ['./siukak-expert.component.scss'],
})
export class SiukakExpertComponent  implements OnInit {

  @Input() experts: SiukakExpert[];
  
  constructor() { }

  ngOnInit() {}

}
