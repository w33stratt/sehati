import { Component, Input, OnInit } from '@angular/core';
import { Tersus } from '@app/core/models/gen/tersus';
import { Tuks } from '@app/core/models/gen/tuks';

@Component({
  selector: 'app-view-pengawas-upt-tuks',
  templateUrl: './view-pengawas-upt-tuks.component.html',
  styleUrls: ['./view-pengawas-upt-tuks.component.scss'],
})
export class ViewPengawasUPTTuksComponent  implements OnInit {

  @Input() tuks: Tuks;
  @Input() authorityName: string;
  @Input() distrikName: string;

  constructor() { }

  ngOnInit() {
    this.authorityName = this.tuks?.portAuthority?.name
    this.distrikName = this.tuks?.navigationDistrict?.name
  }

}
