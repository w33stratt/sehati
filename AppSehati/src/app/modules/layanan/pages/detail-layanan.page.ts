import { Location } from '@angular/common';
import { LayananType } from '@app/core/models/gen/layananType';
import { PembangunanTersus } from '@app/core/models/gen/pembangunanTersus';
import { Component, Input, OnChanges, OnDestroy, OnInit, SimpleChanges } from '@angular/core';
import { ILayananOss } from '@app/core/models/gen/iLayananOss';
import { TersusKbli } from '@app/core/models/gen/tersusKbli';
import { PembangunanTersusService } from '@app/core/services/sehati/pembangunanTersus.service';
import { TersusService } from '@app/core/services/sehati/tersus.service';
import { SharedService } from '@app/core/services/shared.service';

@Component({
  selector: 'app-detail-layanan',
  templateUrl: 'detail-layanan.page.html',
  styleUrls: ['detail-layanan.page.scss']
})

export class DetailLayananPage implements OnInit {
  selectedSegment: string = 'detail';
  // @Input() entity: ILayananOss;
  
  @Input() tersusKBLIData: TersusKbli[] = [
    {
      "fkTersusId": 91,
      "kbli": {
        "id": "10413",
        "category": "C",
        "title": "Industri Minyak Mentah Dan Lemak Hewani Selain Ikan",
        "description": "Kelompok ini mencakup usaha pengolahan bahan-bahan dari hewani selain ikan menjadi minyak mentah dan lemak hewani, seperti minyak/lemak babi, lemak sapi dan lemak unggas.",
        "year": 2020,
        "status": 1
      },
      "fkKbliId": "10413",
      "id": 223,
      "updatedAt": null,
      "createdBy": "bdc8b405-686c-4126-abd5-48e30f697c27",
      "updatedBy": null
    },
  ];

  permitId: number = 35;
  layananType: LayananType = LayananType.PembangunanTersus;

  checklistBackFn = () => this.location.back();
  getAllChecklistsAsyncFn = this.pembangunanTersusService.getAllChecklistsAsync.bind(this.pembangunanTersusService);
  updateChecklistsAsyncFn = this.pembangunanTersusService.updateChecklistsAsync.bind(this.pembangunanTersusService);
  entity: PembangunanTersus;

  constructor(
    private tersusService: TersusService,
    private location: Location,
    private sharedService: SharedService,
    private pembangunanTersusService: PembangunanTersusService
  ) {
  }

  ngOnInit(): void {
  

    this.pembangunanTersusService
      .getAsync(this.permitId, { queryType: 'view' })
      .subscribe((entity) => {
        this.entity = entity;
      });
  }

}
