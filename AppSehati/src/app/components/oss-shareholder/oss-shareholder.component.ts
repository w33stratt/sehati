import { Component, Input, OnInit } from '@angular/core';
import { OssShareholderDto } from '@app/core/models/gen/ossShareholderDto';

@Component({
  selector: 'app-oss-shareholder',
  templateUrl: './oss-shareholder.component.html',
  styleUrls: ['./oss-shareholder.component.scss'],
})
export class OssShareholderComponent  implements OnInit {

  @Input() shareholders: OssShareholderDto[] = [];

  constructor() { }

  ngOnInit() {}

}
