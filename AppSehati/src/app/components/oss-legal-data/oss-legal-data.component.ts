import { Component, Input, OnInit } from '@angular/core';
import { InquiryNibLegalResponseDto } from '@app/core/models/gen/inquiryNibLegalResponseDto';

@Component({
  selector: 'app-oss-legal-data',
  templateUrl: './oss-legal-data.component.html',
  styleUrls: ['./oss-legal-data.component.scss'],
})
export class OssLegalDataComponent  implements OnInit {

  @Input() entity: InquiryNibLegalResponseDto;

  constructor() { }

  ngOnInit() {}

}
