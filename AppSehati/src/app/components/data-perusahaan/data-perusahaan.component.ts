import { Component, Input } from '@angular/core';

@Component({
  selector: 'data-perusahaan',
  templateUrl: './data-perusahaan.component.html',
  styleUrls: ['./data-perusahaan.component.scss'],
})
export class DataPerusahaanComponent {

  @Input() namaPerusahaan?: string;
  @Input() nib?: string;
  @Input() provinsi?: string;
  @Input() kabupaten?: string;
  @Input() kecamatan?: string;
  @Input() kelurahan?: string;

}
