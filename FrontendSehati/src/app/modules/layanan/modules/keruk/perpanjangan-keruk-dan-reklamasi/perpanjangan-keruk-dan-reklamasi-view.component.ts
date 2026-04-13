import { Component, Input, OnInit } from '@angular/core';
import { ILayananOss } from '@app/core/models/gen/iLayananOss';
import { KerjaKerukDocumentType } from '@app/core/models/gen/kerjaKerukDocumentType';
import { KerjaKerukReklamasi } from '@app/core/models/gen/kerjaKerukReklamasi';
import { DocumentUploadConfiguration } from '@app/modules/shared-layanan/components/document-upload/document-upload-configuration';
import { KerjaKerukReklamasiDocumentType } from '@app/core/models/gen/kerjaKerukReklamasiDocumentType';
import { PerpanjanganKerjaKerukReklamasiService } from '@app/core/services/sehati/perpanjanganKerjaKerukReklamasi.service';
import { KerjaKerukReklamasiStatus } from '@app/core/models/gen/kerjaKerukReklamasiStatus';

@Component({
  selector: 'app-perpanjangan-keruk-dan-reklamasi-view',
  templateUrl: './perpanjangan-keruk-dan-reklamasi-view.component.html',
  styleUrls: ['./perpanjangan-keruk-dan-reklamasi-view.component.less'],
})
export class PerpanjanganKerukDanReklamasikViewComponent implements OnInit {
  @Input() permitId: number;

  detailData: KerjaKerukReklamasi;
  documents: Partial<DocumentUploadConfiguration<KerjaKerukReklamasiDocumentType>>[] = [];
  layananOss: ILayananOss;
  showModalAreas: boolean = false;
  showModalCoordinate: boolean = false;

  IzinKerjaKerukDocumentType = KerjaKerukDocumentType;
  KerjaKerukReklamasiStatus = KerjaKerukReklamasiStatus;

  constructor(private permitService: PerpanjanganKerjaKerukReklamasiService) {}

  ngOnInit(): void {
    this.permitId && this.fetch(this.permitId);
  }

  fetch(id: number): void {
    let fetchEntity$ = this.permitService.getAsync(id, { queryType: 'full' });

    fetchEntity$.subscribe((entity) => {
      let permit = entity;

      this.detailData = { ...permit, ossKbliId: permit.kbliId };
    });
  }
}
