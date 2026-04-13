import { Component, Input } from '@angular/core';

@Component({
  selector: 'dasar-peninjauan',
  templateUrl: './dasar-peninjauan.component.html',
  styleUrls: ['./dasar-peninjauan.component.scss'],
})
export class DasarPeninjauanComponent {

  @Input() noPermohonan?: string;
  @Input() waktuPermohonan?: Date;
  @Input() tanggalPeninjauanLapangan?: string;
  @Input() tanggalUsulanPeninjauanLapangan?: string;

}
