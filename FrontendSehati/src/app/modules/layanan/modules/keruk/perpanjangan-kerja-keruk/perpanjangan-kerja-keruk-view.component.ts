import { Component, Input, OnInit } from '@angular/core';
import { ILayananOss } from '@app/core/models/gen/iLayananOss';
import { KerjaKeruk } from '@app/core/models/gen/kerjaKeruk';
import { KerjaKerukDocumentType } from '@app/core/models/gen/kerjaKerukDocumentType';
import { KerjaKerukStatus } from '@app/core/models/gen/kerjaKerukStatus';
import { PerpanjanganKerjaKerukService } from '@app/core/services/sehati/perpanjanganKerjaKeruk.service';
import { DocumentUploadConfiguration } from '@app/modules/shared-layanan/components/document-upload/document-upload-configuration';

@Component({
  selector: 'app-perpanjangan-kerja-keruk-view',
  templateUrl: './perpanjangan-kerja-keruk-view.component.html',
  styleUrls: ['./perpanjangan-kerja-keruk-view.component.less'],
})
export class PerpanjanganKerjaKerukViewComponent implements OnInit {
  @Input() permitId: number;

  detailData: KerjaKeruk;
  documents: Partial<DocumentUploadConfiguration<KerjaKerukDocumentType>>[] = [];
  layananOss: ILayananOss;
  showModalAreas: boolean = false;
  showModalCoordinate: boolean = false;

  IzinKerjaKerukDocumentType = KerjaKerukDocumentType;
  KerjaKerukStatus = KerjaKerukStatus;

  constructor(private permitService: PerpanjanganKerjaKerukService) {}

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
