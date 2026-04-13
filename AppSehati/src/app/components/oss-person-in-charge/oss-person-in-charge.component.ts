import { Component, Input, OnInit } from '@angular/core';
import { OssPersonInChargeDto } from '@app/core/models/gen/ossPersonInChargeDto';

@Component({
  selector: 'app-oss-person-in-charge',
  templateUrl: './oss-person-in-charge.component.html',
  styleUrls: ['./oss-person-in-charge.component.scss'],
})
export class OssPersonInChargeComponent  implements OnInit {

  @Input() personsInCharge: OssPersonInChargeDto[] = [];

  constructor() { }

  ngOnInit() {}

}
