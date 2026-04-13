import { Component, Input } from '@angular/core';

@Component({
  selector: 'personil-perusahaan',
  templateUrl: './personil-perusahaan.component.html',
  styleUrls: ['./personil-perusahaan.component.scss'],
})
export class PersonilPerusahaanComponent {

  @Input() nama?: string;

}
