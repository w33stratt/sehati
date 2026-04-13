import { Component, Input, OnInit } from '@angular/core';
import { Tersus } from '@app/core/models/gen/tersus';
import { Tuks } from '@app/core/models/gen/tuks';

@Component({
  selector: 'app-view-pengawas-upt',
  templateUrl: './view-pengawas-upt.component.html',
  styleUrls: ['./view-pengawas-upt.component.scss'],
})
export class ViewPengawasUPTComponent  implements OnInit {

  @Input() tersus: Tersus;
  @Input() tuks: Tuks;
  @Input() authorityName: string;
  @Input() distrikName: string;

  constructor() { }

  ngOnInit() {
    

      this.authorityName = this.tersus ? this.tersus?.portAuthority?.name : this.tuks ? this.tuks?.portAuthority?.name : '-'
    this.distrikName = this.tersus ? this.tersus?.navigationDistrict?.name : this.tuks ? this.tuks?.navigationDistrict?.name : '-'
    
    
  }

}
