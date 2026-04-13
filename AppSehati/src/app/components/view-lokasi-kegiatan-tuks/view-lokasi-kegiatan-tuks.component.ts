import { Component, Input, input, OnInit } from '@angular/core';
import { Tersus } from '@app/core/models/gen/tersus';
import { Tuks } from '@app/core/models/gen/tuks';

@Component({
  selector: 'app-view-lokasi-kegiatan-tuks',
  templateUrl: './view-lokasi-kegiatan-tuks.component.html',
  styleUrls: ['./view-lokasi-kegiatan-tuks.component.scss'],
})
export class ViewLokasiKegiatanTuksComponent  implements OnInit {

  @Input() tuks: Tuks;

  @Input() provinsiName: string; 
  @Input() kotaName: string; 
  @Input() kecamatanName: string; 
  @Input() kelurahanName: string; 
  @Input() address: string; 

  constructor() { }

  ngOnInit() {
    this.provinsiName = this.tuks?.projectRegion?.parent?.parent?.parent?.name
    this.kotaName = this.tuks?.projectRegion?.parent?.parent?.name
    this.kecamatanName = this.tuks?.projectRegion?.parent?.name
    this.kelurahanName = this.tuks?.projectRegion?.name
    this.address = this.tuks?.projectAddress
  }

}
