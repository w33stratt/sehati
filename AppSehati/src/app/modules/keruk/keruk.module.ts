import { NgModule } from '@angular/core';
import { SharedModule } from '@app/shared/shared.module';
import { ComponentsModule } from '@app/components/components.module';
import { CommonModule } from '@angular/common';
import { KerukRoutingModule } from './keruk.routing';
import { KerukDanReklamasiListPage } from './keruk-dan-reklamasi/keruk-dan-reklamasi-list.page';
import { KerukDanReklamasiViewPage } from './keruk-dan-reklamasi/keruk-dan-reklamasi-view.page';
import { PerpanjanganKerjaReklamasiListPage } from './perpanjangan-kerja-reklamasi/perpanjangan-kerja-reklamasi-list.page';
import { PerpanjanganKerjaReklamasiViewPage } from './perpanjangan-kerja-reklamasi/perpanjangan-kerja-reklamasi-view.page';
import { PerpanjanganKerjaKerukListPage } from './perpanjangan-kerja-keruk/perpanjangan-kerja-keruk-list.page';
import { PerpanjanganKerjaKerukViewPage } from './perpanjangan-kerja-keruk/perpanjangan-kerja-keruk-view.page';
import { PerpanjanganKerjaKerukDanReklamasiListPage } from './perpanjangan-keruk-dan-reklamasi/perpanjangan-kerja-keruk-dan-reklamasi-list.page';
import { PerpanjanganKerjaKerukDanReklamasiViewPage } from './perpanjangan-keruk-dan-reklamasi/perpanjangan-kerja-keruk-dan-reklamasi-view.page';
import { KerjaKerukListPage } from './kerja-keruk/kerja-keruk-list.page';
import { KerjaKerukViewPage } from './kerja-keruk/kerja-keruk-view.page';
import { KerjaReklamasiListPage } from './kerja-reklamasi/kerja-reklamasi-list.page';
import { KerjaReklamasiViewPage } from './kerja-reklamasi/kerja-reklamasi-view.page';

@NgModule({
  imports: [
    CommonModule,
    SharedModule,
    ComponentsModule,
    KerukRoutingModule,
  ],
  declarations: [
    KerukDanReklamasiListPage,
    KerukDanReklamasiViewPage,
    PerpanjanganKerjaReklamasiListPage,
    PerpanjanganKerjaReklamasiViewPage,
    PerpanjanganKerjaKerukListPage,
    PerpanjanganKerjaKerukViewPage,
    PerpanjanganKerjaKerukDanReklamasiListPage,
    PerpanjanganKerjaKerukDanReklamasiViewPage,
    KerjaKerukListPage,
    KerjaKerukViewPage,
    KerjaReklamasiListPage,
    KerjaReklamasiViewPage,
  ],
  exports: [
    KerukDanReklamasiListPage,
    KerukDanReklamasiViewPage,
    PerpanjanganKerjaReklamasiListPage,
    PerpanjanganKerjaReklamasiViewPage,
    PerpanjanganKerjaKerukListPage,
    PerpanjanganKerjaKerukViewPage,
    PerpanjanganKerjaKerukDanReklamasiListPage,
    PerpanjanganKerjaKerukDanReklamasiViewPage,
    KerjaKerukListPage,
    KerjaKerukViewPage,
    KerjaReklamasiListPage,
    KerjaReklamasiViewPage,
  ]
})
export class KerukModule {}
