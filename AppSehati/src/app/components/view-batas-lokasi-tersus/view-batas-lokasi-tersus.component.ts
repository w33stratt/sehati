import { Component, Input, input, OnInit } from '@angular/core';
import { Tersus } from '@app/core/models/gen/tersus';

@Component({
  selector: 'app-view-batas-lokasi-tersus',
  templateUrl: './view-batas-lokasi-tersus.component.html',
  styleUrls: ['./view-batas-lokasi-tersus.component.scss'],
})
export class ViewBatasLokasiTersusComponent  implements OnInit {

  @Input() tersus: Tersus;

  constructor() { }

  ngOnInit() {
  }

}
