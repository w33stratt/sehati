import { Component, Input, OnInit } from '@angular/core';
import { ILayananOss } from '@app/core/models/gen/iLayananOss';
import { KerjaReklamasi } from '@app/core/models/gen/kerjaReklamasi';
import { KerjaReklamasiDocumentType } from '@app/core/models/gen/kerjaReklamasiDocumentType';
import { KerjaReklamasiStatus } from '@app/core/models/gen/kerjaReklamasiStatus';
import { PerpanjanganKerjaReklamasiService } from '@app/core/services/sehati/perpanjanganKerjaReklamasi.service';
import { DocumentUploadConfiguration } from '@app/modules/shared-layanan/components/document-upload/document-upload-configuration';

@Component({
  selector: 'app-perpanjangan-kerja-reklamasi-view',
  templateUrl: './perpanjangan-kerja-reklamasi-view.component.html',
  styleUrls: ['./perpanjangan-kerja-reklamasi-view.component.less'],
})
export class PerpanjanganKerjaReklamasiViewComponent implements OnInit {
  @Input() permitId: number;

  detailData: KerjaReklamasi;
  documents: Partial<DocumentUploadConfiguration<KerjaReklamasiDocumentType>>[] = [];
  layananOss: ILayananOss;
  showModalAreas: boolean = false;
  showModalCoordinate: boolean = false;

  IzinKerjaKerukDocumentType = KerjaReklamasiDocumentType;
  KerjaReklamasiStatus = KerjaReklamasiStatus;

  constructor(private permitService: PerpanjanganKerjaReklamasiService) {}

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
