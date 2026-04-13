import { Component, Input } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'dokumen-berita-acara',
  templateUrl: './dokumen-berita-acara.component.html',
  styleUrls: ['./dokumen-berita-acara.component.scss'],
})
export class DokumenBeritaAcaraComponent {

  @Input() suratTugasPenyelenggaraPelabuhan?: string;
  @Input() suratTugasDistrikNavigasi?: string;
  @Input() dokumenLampiranPenyelenggaraPelabuhan?: string;
  @Input() dokumenLampiranDistrikNavigasi?: string;
  @Input() suratIjin?: string;
  @Input() suratTugasPerusahaan?: string;

  constructor(
    private router: Router,
  ) {}

  navigatePdfViewer() {
    this.router.navigate(['/pdf-viewer/view']);
  }

  downloadPdf() {
    let link = document.createElement("a");
    link.download = "pdf-test.pdf";
    link.href = "https://vadimdez.github.io/ng2-pdf-viewer/assets/pdf-test.pdf";
    link.click();
  }
}
