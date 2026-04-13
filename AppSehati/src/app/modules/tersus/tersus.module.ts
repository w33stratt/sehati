import { NgModule } from '@angular/core';
import { SharedModule } from '@app/shared/shared.module';
import { TersusRoutingModule } from './tersus.routing';
import { PembangunanTersusViewPage } from './pembangunan/permit/pembangunan-tersus-view.page';
import { PembangunanTersusListPage } from './pembangunan/permit/pembangunan-tersus-list.page';
import { TersusViewComponent } from './components/tersus-view.component';
import { pengembanganTersusListPage } from './pengembangan/permit/pengembangan-tersus-list.page';
import { PengembanganTersusViewPage } from './pengembangan/permit/pengembangan-tersus-view.page';
import { pengoperasianTersusListPage } from './pengoperasian/permit/pengoperasian-tersus-list.page';
import { PengoperasianTersusViewPage } from './pengoperasian/permit/pengoperasian-tersus-view.page';
import { PenyesuaianTersusListPage } from './penyesuaian/permit/penyesuaian-tersus-list.page';
import { PenyesuaianTersusViewPage } from './penyesuaian/permit/penyesuaian-tersus-view.page';
import { BeritaAcaraPembangunanTersusListPage } from './pembangunan/berita-acara/berita-acara-pembangunan-tersus-list.page';
import { BeritaAcaraPembangunanTersusViewPage } from './pembangunan/berita-acara/berita-acara-pembangunan-tersus-view.page';
import { LayananPageModule } from '../layanan/layanan.module';
import { ComponentsModule } from '@app/components/components.module';
import { BeritaAcaraPerpanjanganPengoprasianTersusViewPage } from './perpanjangan/pengoprasian/berita-acara/berita-acara-perpanjangan-pengoprasian-tersus-view.page';
import { BeritaAcaraPerpanjanganPengoprasianTersusListPage } from './perpanjangan/pengoprasian/berita-acara/berita-acara-perpanjangan-pengoprasian-tersus-list.page';
import { PerpanjanganPengoprasianTersusViewPage } from './perpanjangan/pengoprasian/permit/perpanjangan-pengoprasian-tersus-view.page';
import { PerpanjanganPengoprasianTersusListPage } from './perpanjangan/pengoprasian/permit/perpanjangan-pengoprasian-tersus-list.page';
// import { BeritaAcaraPerpanjanganPembangunanTersusViewPage } from './perpanjangan/pembangunan/berita-acara/berita-acara-perpanjangan-pembangunan-tersus-view.page';
// import { BeritaAcaraPerpanjanganPembangunanTersusListPage } from './perpanjangan/pembangunan/berita-acara/berita-acara-perpanjangan-pembangunan-tersus-list.page';
// import { PerpanjanganPembangunanTersusViewPage } from './perpanjangan/pembangunan/permit/perpanjangan-pembangunan-tersus-view.page';
// import { PerpanjanganPembangunanTersusListPage } from './perpanjangan/pembangunan/permit/perpanjangan-pembangunan-tersus-list.page';
import { CommonModule } from '@angular/common';
import { BeritaAcaraPengembanganTersusListPage } from './pengembangan/berita-acara/berita-acara-pengembangan-tersus-list.page';
import { BeritaAcaraPengembanganTersusViewPage } from './pengembangan/berita-acara/berita-acara-pengembangan-tersus-view.page';
import { BeritaAcaraPengoperasianTersusListPage } from './pengoperasian/berita-acara/berita-acara-pengoperasian-tersus-list.page';
import { BeritaAcaraPengoperasianTersusViewPage } from './pengoperasian/berita-acara/berita-acara-pengoperasian-tersus-view.page';
import { BeritaAcaraPenyesuaianTersusListPage } from './penyesuaian/berita-acara/berita-acara-penyesuaian-tersus-list.page';
import { BeritaAcaraPenyesuaianTersusViewPage } from './penyesuaian/berita-acara/berita-acara-penyesuaian-tersus-view.page';
import { BeritaAcaraPerpanjanganPembangunanTersusListPage } from './perpanjangan-pembangunan/berita-acara/berita-acara-perpanjangan-pembangunan-tersus-list.page';
import { BeritaAcaraPerpanjanganPembangunanTersusViewPage } from './perpanjangan-pembangunan/berita-acara/berita-acara-perpanjangan-pembangunan-tersus-view.page';
import { PerpanjanganPembangunanTersusListPage } from './perpanjangan-pembangunan/permit/perpanjangan-pembangunan-tersus-list.page';
import { PerpanjanganPembangunanTersusViewPage } from './perpanjangan-pembangunan/permit/perpanjangan-pembangunan-tersus-view.page';
import { BeritaAcaraPerpanjanganPengembanganTersusListPage } from './perpanjangan-pengembangan/berita-acara/berita-acara-perpanjangan-pengembangan-tersus-list.page';
import { BeritaAcaraPerpanjanganPengembanganTersusViewPage } from './perpanjangan-pengembangan/berita-acara/berita-acara-perpanjangan-pengembangan-tersus-view.page';
import { PerpanjanganPengembanganTersusListPage } from './perpanjangan-pengembangan/permit/perpanjangan-pengembangan-tersus-list.page';
import { PerpanjanganPengembanganTersusViewPage } from './perpanjangan-pengembangan/permit/perpanjangan-pengembangan-tersus-view.page';
import { BeritaAcaraPerpanjanganPengoperasianTersusListPage } from './perpanjangan-pengoperasian/berita-acara/berita-acara-perpanjangan-pengoperasian-tersus-list.page';
import { BeritaAcaraPerpanjanganPengoperasianTersusViewPage } from './perpanjangan-pengoperasian/berita-acara/berita-acara-perpanjangan-pengoperasian-tersus-view.page';
import { PerpanjanganPengoperasianTersusListPage } from './perpanjangan-pengoperasian/permit/perpanjangan-pengoperasian-tersus-list.page';
import { PerpanjanganPengoperasianTersusViewPage } from './perpanjangan-pengoperasian/permit/perpanjangan-pengoperasian-tersus-view.page';

@NgModule({
  imports: [
    CommonModule,
    SharedModule,
    ComponentsModule,
    TersusRoutingModule,
    // ComponentsModule,
  ],
  declarations: [
    TersusViewComponent,
    PembangunanTersusListPage,
    PembangunanTersusViewPage,
    PengembanganTersusViewPage,
    pengembanganTersusListPage,
    PengembanganTersusViewPage,
    pengoperasianTersusListPage,
    PengoperasianTersusViewPage,
    PenyesuaianTersusListPage,
    PenyesuaianTersusViewPage,
    BeritaAcaraPembangunanTersusListPage,
    BeritaAcaraPembangunanTersusViewPage,
    BeritaAcaraPerpanjanganPengoprasianTersusViewPage,
    BeritaAcaraPerpanjanganPengoprasianTersusListPage,
    PerpanjanganPengoprasianTersusViewPage,
    PerpanjanganPengoprasianTersusListPage,
    BeritaAcaraPerpanjanganPembangunanTersusViewPage,
    BeritaAcaraPerpanjanganPembangunanTersusListPage,
    PerpanjanganPembangunanTersusViewPage,
    PerpanjanganPembangunanTersusListPage,
	  BeritaAcaraPengembanganTersusListPage,
    BeritaAcaraPengembanganTersusViewPage,
    BeritaAcaraPengoperasianTersusListPage,
    BeritaAcaraPengoperasianTersusViewPage,
    BeritaAcaraPenyesuaianTersusListPage,
    BeritaAcaraPenyesuaianTersusViewPage,
    BeritaAcaraPerpanjanganPengembanganTersusListPage,
    BeritaAcaraPerpanjanganPengembanganTersusViewPage,
    PerpanjanganPengembanganTersusListPage,
    PerpanjanganPengembanganTersusViewPage,
    BeritaAcaraPerpanjanganPengoperasianTersusListPage,
    BeritaAcaraPerpanjanganPengoperasianTersusViewPage,
    PerpanjanganPengoperasianTersusListPage,
    PerpanjanganPengoperasianTersusViewPage,
  ],
  exports: [
    PembangunanTersusListPage,
    PembangunanTersusViewPage,
    PengembanganTersusViewPage,
    pengembanganTersusListPage,
    PengembanganTersusViewPage,
    pengoperasianTersusListPage,
    PengoperasianTersusViewPage,
    PenyesuaianTersusListPage,
    PenyesuaianTersusViewPage,
    BeritaAcaraPembangunanTersusListPage,
    BeritaAcaraPembangunanTersusViewPage,
    BeritaAcaraPerpanjanganPengoprasianTersusViewPage,
    BeritaAcaraPerpanjanganPengoprasianTersusListPage,
    PerpanjanganPengoprasianTersusViewPage,
    PerpanjanganPengoprasianTersusListPage,
    BeritaAcaraPerpanjanganPembangunanTersusViewPage,
    BeritaAcaraPerpanjanganPembangunanTersusListPage,
    PerpanjanganPembangunanTersusViewPage,
    PerpanjanganPembangunanTersusListPage,
	  BeritaAcaraPengembanganTersusListPage,
    BeritaAcaraPengembanganTersusViewPage,
    BeritaAcaraPengoperasianTersusListPage,
    BeritaAcaraPengoperasianTersusViewPage,
    BeritaAcaraPenyesuaianTersusListPage,
    BeritaAcaraPenyesuaianTersusViewPage,
    BeritaAcaraPerpanjanganPengembanganTersusListPage,
    BeritaAcaraPerpanjanganPengembanganTersusViewPage,
    PerpanjanganPengembanganTersusListPage,
    PerpanjanganPengembanganTersusViewPage,
    BeritaAcaraPerpanjanganPengoperasianTersusListPage,
    BeritaAcaraPerpanjanganPengoperasianTersusViewPage,
    PerpanjanganPengoperasianTersusListPage,
    PerpanjanganPengoperasianTersusViewPage,
  ]
})
export class TersusModule {}
