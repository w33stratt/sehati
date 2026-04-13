import { Component, Input, OnInit } from '@angular/core';
import { Tersus } from '@app/core/models/gen/tersus';
import { Tuks } from '@app/core/models/gen/tuks';

@Component({
  selector: 'app-view-lokasi-tersus',
  templateUrl: './view-lokasi-tersus.component.html',
  styleUrls: ['./view-lokasi-tersus.component.scss'],
})
export class ViewLokasiTersusComponent  implements OnInit {

  @Input() tersus: Tersus;
  @Input() tuks: Tuks;
  
  @Input() provinsiName: string; 
  @Input() kotaName: string; 
  @Input() kecamatanName: string; 
  @Input() kelurahanName: string ; 
  @Input() address: string; 

  constructor() { }

  ngOnInit() {
    this.provinsiName = this.tersus ? this.tersus?.region?.parent?.parent?.parent?.name : this.tuks ? this.tuks?.region?.parent?.parent?.parent?.name : '-'
    this.kotaName = this.tersus ? this.tersus?.region?.parent?.parent?.name : this.tuks ? this.tuks?.region?.parent?.parent?.name : '-'
    this.kecamatanName = this.tersus ? this.tersus?.region?.parent?.name : this.tuks ? this.tuks?.region?.parent?.name : '-' 
    this.kelurahanName = this.tersus ? this.tersus?.region?.name : this.tuks ? this.tuks?.region?.name : '-'
    this.address = this.tersus ? this.tersus?.address : this.tuks ? this.tuks?.address : '-'
  }

}
