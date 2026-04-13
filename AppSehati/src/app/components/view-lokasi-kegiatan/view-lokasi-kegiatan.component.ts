import { Component, Input, input, OnInit } from '@angular/core';
import { Tersus } from '@app/core/models/gen/tersus';
import { Tuks } from '@app/core/models/gen/tuks';

@Component({
  selector: 'app-view-lokasi-kegiatan',
  templateUrl: './view-lokasi-kegiatan.component.html',
  styleUrls: ['./view-lokasi-kegiatan.component.scss'],
})
export class ViewLokasiKegiatanComponent  implements OnInit {

  @Input() tersus: Tersus;
  @Input() tuks: Tuks;

  @Input() provinsiName: string; 
  @Input() kotaName: string; 
  @Input() kecamatanName: string; 
  @Input() kelurahanName: string; 
  @Input() address: string; 

  constructor() { }

  ngOnInit() {
    this.provinsiName = this.tersus ? this.tersus?.projectRegion?.parent?.parent?.parent?.name : this.tuks ? this.tuks?.projectRegion?.parent?.parent?.parent?.name : '-';
    this.kotaName = this.tersus ? this.tersus?.projectRegion?.parent?.parent?.name : this.tuks ? this.tuks?.projectRegion?.parent?.parent?.name : '-';
    this.kecamatanName = this.tersus ? this.tersus?.projectRegion?.parent?.name : this.tuks ? this.tuks?.projectRegion?.parent?.name : '-';
    this.kelurahanName = this.tersus ? this.tersus?.projectRegion?.name : this.tuks ? this.tuks?.projectRegion?.name : '-';
    this.address = this.tersus ? this.tersus?.projectAddress : this.tuks ? this.tuks?.projectAddress : '-';
  }

}
