import { Component, Input, OnInit } from '@angular/core';
import { EnvironmentService } from "@app/core/services/environment.service";

@Component({
  selector: 'app-card',
  templateUrl: './card.component.html',
  styleUrl: './card.component.less'
})
export class CardComponent implements OnInit {
  serverUrl: string;

  @Input() title?: string; // Judul
  @Input() description?: string; // Deskripsi
  @Input() iconTopLeft?: string; // Ikon kiri atas
  @Input() backImg?: string; 
  @Input() totalService?: string;
  @Input() category?: string;
  @Input() categoryColor?: string;
  @Input() templateType: 'default' | 'template1';

  constructor(
    private environmentService: EnvironmentService,
  ) {
  }

  ngOnInit(): void {
    this.serverUrl = this.environmentService.getEnvironment().servicePortalUrl;
  }

  imageArray = [
    { id: 1, url: 'assets/images/background/card/1card.png', alt: 'Gambar 1', description: 'Deskripsi gambar 1' },
    { id: 2, url: 'assets/images/background/card/2card.png', alt: 'Gambar 2', description: 'Deskripsi gambar 2' },
    { id: 3, url: 'assets/images/background/card/3card.png', alt: 'Gambar 3', description: 'Deskripsi gambar 3' },
    { id: 4, url: 'assets/images/background/card/4card.png', alt: 'Gambar 4', description: 'Deskripsi gambar 4' },
    { id: 5, url: 'assets/images/background/card/5card.png', alt: 'Gambar 5', description: 'Deskripsi gambar 5' }
  ];
}
