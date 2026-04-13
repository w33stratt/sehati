import { Component, Input, input, OnInit } from '@angular/core';
import { Tuks } from '@app/core/models/gen/tuks';

@Component({
  selector: 'app-view-batas-lokasi-tuks',
  templateUrl: './view-batas-lokasi-tuks.component.html',
  styleUrls: ['./view-batas-lokasi-tuks.component.scss'],
})
export class ViewBatasLokasiTuksComponent  implements OnInit {

  @Input() tuks: Tuks;

  constructor() { }

  ngOnInit() {
  }

}
