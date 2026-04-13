import { NgModule } from '@angular/core';
import { SharedModule } from '@app/shared/shared.module';
import { TuksRoutingModule } from './tuks.routing';
import { LayananPageModule } from '../layanan/layanan.module';
import { ComponentsModule } from '@app/components/components.module';
import { CommonModule } from '@angular/common';
import { BeritaAcaraPembangunanTuksListPage } from './pembangunan/berita-acara/berita-acara-pembangunan-tuks-list.page';
import { BeritaAcaraPembangunanTuksViewPage } from './pembangunan/berita-acara/berita-acara-pembangunan-tuks-view.page';
import { PembangunanTuksListPage } from './pembangunan/permit/pembangunan-tuks-list.page';
import { PembangunanTuksViewPage } from './pembangunan/permit/pembangunan-tuks-view.page';
import { TuksViewComponent } from './components/tuks-view.component';
import { BeritaAcaraPengoperasianTuksListPage } from './pengoperasian/berita-acara/berita-acara-pengoperasian-tuks-list.page';
import { BeritaAcaraPengoperasianTuksViewPage } from './pengoperasian/berita-acara/berita-acara-pengoperasian-tuks-view.page';
import { PengoperasianTuksListPage } from './pengoperasian/permit/pengoperasian-tuks-list.page';
import { PengoperasianTuksViewPage } from './pengoperasian/permit/pengoperasian-tuks-view.page';
import { BeritaAcaraPengembanganTuksListPage } from './pengembangan/berita-acara/berita-acara-pengembangan-tuks-list.page';
import { BeritaAcaraPengembanganTuksViewPage } from './pengembangan/berita-acara/berita-acara-pengembangan-tuks-view.page';

import { PengembanganTuksViewPage } from './pengembangan/permit/pengembangan-tuks-view.page';
import { pengembanganTuksListPage } from './pengembangan/permit/pengembangan-tuks-list.page';
import { BeritaAcaraPerpanjanganPengoperasianTuksViewPage } from './perpanjangan-pengoperasian/berita-acara/berita-acara-perpanjangan-pengoperasian-tuks-view.page';
import { BeritaAcaraPerpanjanganPengoperasianTuksListPage } from './perpanjangan-pengoperasian/berita-acara/berita-acara-perpanjangan-pengoperasian-tuks-list.page';

import { BeritaAcaraPerpanjanganPengembanganTuksListPage } from './perpanjangan-pengembangan/berita-acara/berita-acara-perpanjangan-pengembangan-tuks-list.page';
import { BeritaAcaraPerpanjanganPengembanganTuksViewPage } from './perpanjangan-pengembangan/berita-acara/berita-acara-perpanjangan-pengembangan-tuks-view.page';
import { PerpanjanganPengembanganTuksListPage } from './perpanjangan-pengembangan/permit/perpanjangan-pengembangan-tuks-list.page';
import { PerpanjanganPengembanganTuksViewPage } from './perpanjangan-pengembangan/permit/perpanjangan-pengembangan-tuks-view.page';

import { BeritaAcaraPenyesuaianTuksListPage } from './penyesuaian/berita-acara/berita-acara-penyesuaian-tuks-list.page';
import { BeritaAcaraPenyesuaianTuksViewPage } from './penyesuaian/berita-acara/berita-acara-penyesuaian-tuks-view.page';
import { PenyesuaianTuksListPage } from './penyesuaian/permit/penyesuaian-tuks-list.page';
import { PenyesuaianTuksViewPage } from './penyesuaian/permit/penyesuaian-tuks-view.page';
import { TuksTemporaryListPage } from './temporary/tuks-temporary-list.page';
import { TuksTemporaryViewPage } from './temporary/tuks-temporary-view.page';

import { PerpanjanganPengoperasianTuksViewPage } from './perpanjangan-pengoperasian/permit/perpanjangan-pengoperasian-tuks-view.page';
import { PerpanjanganPengoperasianTuksListPage } from './perpanjangan-pengoperasian/permit/perpanjangan-pengoperasian-tuks-list.page';
import { BeritaAcaraPerpanjanganPembangunanTuksListPage } from './perpanjangan-pembangunan/berita-acara/berita-acara-perpanjangan-pembangunan-tuks-list.page';
import { BeritaAcaraPerpanjanganPembangunanTuksViewPage } from './perpanjangan-pembangunan/berita-acara/berita-acara-perpanjangan-pembangunan-tuks-view.page';
import { PerpanjanganPembangunanTuksListPage } from './perpanjangan-pembangunan/permit/perpanjangan-pembangunan-tuks-list.page';
import { PerpanjanganPembangunanTuksViewPage } from './perpanjangan-pembangunan/permit/perpanjangan-pembangunan-tuks-view.page';


@NgModule({
  imports: [
    CommonModule,
    SharedModule,
    ComponentsModule,
    TuksRoutingModule
  ],
  declarations: [
    TuksViewComponent,
    BeritaAcaraPembangunanTuksListPage,
    BeritaAcaraPembangunanTuksViewPage,
    PembangunanTuksListPage,
    PembangunanTuksViewPage,
    BeritaAcaraPengoperasianTuksListPage,
    BeritaAcaraPengoperasianTuksViewPage,
    PengoperasianTuksListPage,
    PengoperasianTuksViewPage,
    BeritaAcaraPengembanganTuksListPage,
    BeritaAcaraPengembanganTuksViewPage,
    PengembanganTuksViewPage,
    pengembanganTuksListPage,
    BeritaAcaraPerpanjanganPengoperasianTuksListPage,
    BeritaAcaraPerpanjanganPengoperasianTuksViewPage,
    BeritaAcaraPerpanjanganPengembanganTuksListPage,
    BeritaAcaraPerpanjanganPengembanganTuksViewPage,
    PerpanjanganPengembanganTuksListPage,
    PerpanjanganPengembanganTuksViewPage,
    BeritaAcaraPenyesuaianTuksListPage,
    BeritaAcaraPenyesuaianTuksViewPage,
    PenyesuaianTuksListPage,
    PenyesuaianTuksViewPage,
    TuksTemporaryListPage,
    TuksTemporaryViewPage,
    PerpanjanganPengoperasianTuksListPage,
    PerpanjanganPengoperasianTuksViewPage,
    BeritaAcaraPerpanjanganPembangunanTuksListPage,
    BeritaAcaraPerpanjanganPembangunanTuksViewPage,
    PerpanjanganPembangunanTuksListPage,
    PerpanjanganPembangunanTuksViewPage,
  ],
  exports: [
    TuksViewComponent,
    BeritaAcaraPembangunanTuksListPage,
    BeritaAcaraPembangunanTuksViewPage,
    PembangunanTuksListPage,
    PembangunanTuksViewPage,
    BeritaAcaraPengoperasianTuksListPage,
    BeritaAcaraPengoperasianTuksViewPage,
    PengoperasianTuksListPage,
    PengoperasianTuksViewPage,
    BeritaAcaraPengembanganTuksListPage,
    BeritaAcaraPengembanganTuksViewPage,
    PengembanganTuksViewPage,
    pengembanganTuksListPage,
    BeritaAcaraPerpanjanganPengoperasianTuksListPage,
    BeritaAcaraPerpanjanganPengoperasianTuksViewPage,
    BeritaAcaraPerpanjanganPengembanganTuksListPage,
    BeritaAcaraPerpanjanganPengembanganTuksViewPage,
    PerpanjanganPengembanganTuksListPage,
    PerpanjanganPengembanganTuksViewPage,
    BeritaAcaraPenyesuaianTuksListPage,
    BeritaAcaraPenyesuaianTuksViewPage,
    PenyesuaianTuksListPage,
    PenyesuaianTuksViewPage,
    TuksTemporaryListPage,
    TuksTemporaryViewPage,
    PerpanjanganPengoperasianTuksListPage,
    PerpanjanganPengoperasianTuksViewPage,
    BeritaAcaraPerpanjanganPembangunanTuksListPage,
    BeritaAcaraPerpanjanganPembangunanTuksViewPage,
    PerpanjanganPembangunanTuksListPage,
    PerpanjanganPembangunanTuksViewPage,
  ],
})
export class TuksModule {}