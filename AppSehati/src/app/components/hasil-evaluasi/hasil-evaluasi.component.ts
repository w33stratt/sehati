import { Component, Input } from '@angular/core';

@Component({
  selector: 'hasil-evaluasi',
  templateUrl: './hasil-evaluasi.component.html',
  styleUrls: ['./hasil-evaluasi.component.scss'],
})
export class HasilEvaluasiComponent {

  @Input() deskripsi1?: string;
  @Input() deskripsi2?: string;

}
