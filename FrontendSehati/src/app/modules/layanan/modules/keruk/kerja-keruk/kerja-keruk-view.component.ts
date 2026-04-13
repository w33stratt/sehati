import { Component, Input, OnInit } from '@angular/core';
import { ILayananOss } from '@app/core/models/gen/iLayananOss';
import { KerjaKeruk } from '@app/core/models/gen/kerjaKeruk';
import { KerjaKerukDocumentType } from '@app/core/models/gen/kerjaKerukDocumentType';
import { KerjaKerukStatus } from '@app/core/models/gen/kerjaKerukStatus';
import { KerjaKerukService } from '@app/core/services/sehati/kerjaKeruk.service';

@Component({
  selector: 'app-kerja-keruk-view',
  templateUrl: './kerja-keruk-view.component.html',
  styleUrls: ['./kerja-keruk-view.component.less'],
})
export class KerjaKerukViewComponent implements OnInit {
  @Input() permitId: number;

  detailData: KerjaKeruk;
  layananOss: ILayananOss;
  showModalAreas: boolean = false;
  showModalCoordinate: boolean = false;

  IzinKerjaKerukDocumentType = KerjaKerukDocumentType;
  KerjaKerukStatus = KerjaKerukStatus;

  constructor(private KerjaKerukService: KerjaKerukService) {}

  ngOnInit(): void {
    this.permitId && this.fetch(this.permitId);
  }

  fetch(id: number): void {
    let fetchEntity$ = this.KerjaKerukService.getAsync(id, {
      queryType: 'full',
    });

    fetchEntity$.subscribe((entity) => {
      let permit = entity;

      this.detailData = { ...permit, ossKbliId: permit.kbliId ?? null };
    });
  }
}
