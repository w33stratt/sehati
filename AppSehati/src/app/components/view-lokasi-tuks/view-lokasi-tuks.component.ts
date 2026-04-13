import { Component, Input, OnInit } from '@angular/core';
import { Tersus } from '@app/core/models/gen/tersus';
import { Tuks } from '@app/core/models/gen/tuks';

@Component({
  selector: 'app-view-lokasi-tuks',
  templateUrl: './view-lokasi-tuks.component.html',
  styleUrls: ['./view-lokasi-tuks.component.scss'],
})
export class ViewLokasiTuksComponent  implements OnInit {

  @Input() tuks: Tuks;
  
  @Input() provinsiName: string = 'Banten'; 
  @Input() kotaName: string = 'Tangerang Selatan'; 
  @Input() kecamatanName: string = 'Pondok Aren'; 
  @Input() kelurahanName: string = 'Pondok Kacang Timur'; 
  @Input() address: string = 'Jl. Jombang Raya'; 

  constructor() { }

  ngOnInit() {
    this.provinsiName = this.tuks?.region?.parent?.parent?.parent?.name
    this.kotaName = this.tuks?.region?.parent?.parent?.name
    this.kecamatanName = this.tuks?.region?.parent?.name
    this.kelurahanName = this.tuks?.region?.name
    this.address = this.tuks?.address
  }

}
