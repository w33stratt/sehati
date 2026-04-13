import { Component, Input } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'dokumen-pembangunan-tersus',
  templateUrl: './dokumen-pembangunan-tersus.component.html',
  styleUrls: ['./dokumen-pembangunan-tersus.component.scss'],
})
export class DokumenPembangunanTersusComponent {

  @Input() suratIjin?: string;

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
