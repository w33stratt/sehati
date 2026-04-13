import { NgModule } from '@angular/core';
import { SharedLayananModule } from '@app/modules/shared-layanan/shared-layanan.module';
import { SharedModule } from "@app/shared";
import { TuksFormComponent } from './components/tuks-form.component';
import { TuksNavigationDistrictFormComponent } from './components/tuks-navigation-district-form.component';
import { TuksPortAuthorityFormComponent } from './components/tuks-port-authority-form.component';
import { TuksViewComponent } from './components/tuks-view.component';
import { BeritaAcaraPembangunanTuksAuditorFormComponent } from './pembangunan/berita-acara/berita-acara-pembangunan-tuks-auditor-form.component';
import { BeritaAcaraPembangunanTuksConclusionFormComponent } from './pembangunan/berita-acara/berita-acara-pembangunan-tuks-conclusion-form.component';
import { BeritaAcaraPembangunanTuksFormComponent } from './pembangunan/berita-acara/berita-acara-pembangunan-tuks-form.component';
import { BeritaAcaraPembangunanTuksListFilterComponent } from './pembangunan/berita-acara/berita-acara-pembangunan-tuks-list-filter.component';
import { BeritaAcaraPembangunanTuksListComponent } from './pembangunan/berita-acara/berita-acara-pembangunan-tuks-list.component';
import { BeritaAcaraPembangunanTuksTaskListComponent } from './pembangunan/berita-acara/berita-acara-pembangunan-tuks-task-list.component';
import { BeritaAcaraPembangunanTuksViewComponent } from './pembangunan/berita-acara/berita-acara-pembangunan-tuks-view.component';
import { PembangunanTuksChecklistFormComponent } from './pembangunan/permit/pembangunan-tuks-checklist-form.component';
import { PembangunanTuksFormComponent } from './pembangunan/permit/pembangunan-tuks-form.component';
import { PembangunanTuksListFilterComponent } from './pembangunan/permit/pembangunan-tuks-list-filter.component';
import { PembangunanTuksListComponent } from './pembangunan/permit/pembangunan-tuks-list.component';
import { PembangunanTuksTaskListComponent } from './pembangunan/permit/pembangunan-tuks-task-list.component';
import { PembangunanTuksViewComponent } from './pembangunan/permit/pembangunan-tuks-view.component';
import { BeritaAcaraPengembanganTuksAuditorFormComponent } from './pengembangan/berita-acara/berita-acara-pengembangan-tuks-auditor-form.component';
import { BeritaAcaraPengembanganTuksConclusionFormComponent } from './pengembangan/berita-acara/berita-acara-pengembangan-tuks-conclusion-form.component';
import { BeritaAcaraPengembanganTuksFormComponent } from './pengembangan/berita-acara/berita-acara-pengembangan-tuks-form.component';
import { BeritaAcaraPengembanganTuksListFilterComponent } from './pengembangan/berita-acara/berita-acara-pengembangan-tuks-list-filter.component';
import { BeritaAcaraPengembanganTuksListComponent } from './pengembangan/berita-acara/berita-acara-pengembangan-tuks-list.component';
import { BeritaAcaraPengembanganTuksTaskListComponent } from './pengembangan/berita-acara/berita-acara-pengembangan-tuks-task-list.component';
import { BeritaAcaraPengembanganTuksViewComponent } from './pengembangan/berita-acara/berita-acara-pengembangan-tuks-view.component';
import { PengembanganTuksChecklistFormComponent } from './pengembangan/permit/pengembangan-tuks-checklist-form.component';
import { PengembanganTuksFormComponent } from './pengembangan/permit/pengembangan-tuks-form.component';
import { PengembanganTuksListFilterComponent } from './pengembangan/permit/pengembangan-tuks-list-filter.component';
import { PengembanganTuksListComponent } from './pengembangan/permit/pengembangan-tuks-list.component';
import { PengembanganTuksTaskListComponent } from './pengembangan/permit/pengembangan-tuks-task-list.component';
import { PengembanganTuksViewComponent } from './pengembangan/permit/pengembangan-tuks-view.component';
import { BeritaAcaraPengoperasianTuksAuditorFormComponent } from './pengoperasian/berita-acara/berita-acara-pengoperasian-tuks-auditor-form.component';
import { BeritaAcaraPengoperasianTuksConclusionFormComponent } from './pengoperasian/berita-acara/berita-acara-pengoperasian-tuks-conclusion-form.component';
import { BeritaAcaraPengoperasianTuksFormComponent } from './pengoperasian/berita-acara/berita-acara-pengoperasian-tuks-form.component';
import { BeritaAcaraPengoperasianTuksListFilterComponent } from './pengoperasian/berita-acara/berita-acara-pengoperasian-tuks-list-filter.component';
import { BeritaAcaraPengoperasianTuksListComponent } from './pengoperasian/berita-acara/berita-acara-pengoperasian-tuks-list.component';
import { BeritaAcaraPengoperasianTuksTaskListComponent } from './pengoperasian/berita-acara/berita-acara-pengoperasian-tuks-task-list.component';
import { BeritaAcaraPengoperasianTuksViewComponent } from './pengoperasian/berita-acara/berita-acara-pengoperasian-tuks-view.component';
import { PengoperasianTuksChecklistFormComponent } from './pengoperasian/permit/pengoperasian-tuks-checklist-form.component';
import { PengoperasianTuksFormComponent } from './pengoperasian/permit/pengoperasian-tuks-form.component';
import { PengoperasianTuksListFilterComponent } from './pengoperasian/permit/pengoperasian-tuks-list-filter.component';
import { PengoperasianTuksListComponent } from './pengoperasian/permit/pengoperasian-tuks-list.component';
import { PengoperasianTuksTaskListComponent } from './pengoperasian/permit/pengoperasian-tuks-task-list.component';
import { PengoperasianTuksViewComponent } from './pengoperasian/permit/pengoperasian-tuks-view.component';
import { BeritaAcaraPenyesuaianTuksAuditorFormComponent } from './penyesuaian/berita-acara/berita-acara-penyesuaian-tuks-auditor-form.component';
import { BeritaAcaraPenyesuaianTuksConclusionFormComponent } from './penyesuaian/berita-acara/berita-acara-penyesuaian-tuks-conclusion-form.component';
import { BeritaAcaraPenyesuaianTuksFormComponent } from './penyesuaian/berita-acara/berita-acara-penyesuaian-tuks-form.component';
import { BeritaAcaraPenyesuaianTuksListFilterComponent } from './penyesuaian/berita-acara/berita-acara-penyesuaian-tuks-list-filter.component';
import { BeritaAcaraPenyesuaianTuksListComponent } from './penyesuaian/berita-acara/berita-acara-penyesuaian-tuks-list.component';
import { BeritaAcaraPenyesuaianTuksTaskListComponent } from './penyesuaian/berita-acara/berita-acara-penyesuaian-tuks-task-list.component';
import { BeritaAcaraPenyesuaianTuksViewComponent } from './penyesuaian/berita-acara/berita-acara-penyesuaian-tuks-view.component';
import { PemindahanTuksFormComponent } from './penyesuaian/pemindahan-tuks/pemindahan-tuks-form.component';
import { PemindahanTuksListComponent } from './penyesuaian/pemindahan-tuks/pemindahan-tuks-list.component';
import { PenyesuaianTuksChecklistFormComponent } from './penyesuaian/permit/penyesuaian-tuks-checklist-form.component';
import { PenyesuaianTuksFormComponent } from './penyesuaian/permit/penyesuaian-tuks-form.component';
import { PenyesuaianTuksListFilterComponent } from './penyesuaian/permit/penyesuaian-tuks-list-filter.component';
import { PenyesuaianTuksListComponent } from './penyesuaian/permit/penyesuaian-tuks-list.component';
import { PenyesuaianTuksTaskListComponent } from './penyesuaian/permit/penyesuaian-tuks-task-list.component';
import { PenyesuaianTuksViewComponent } from './penyesuaian/permit/penyesuaian-tuks-view.component';
import { BeritaAcaraPerpanjanganPembangunanTuksAuditorFormComponent } from './perpanjangan-pembangunan/berita-acara/berita-acara-perpanjangan-pembangunan-tuks-auditor-form.component';
import { BeritaAcaraPerpanjanganPembangunanTuksConclusionFormComponent } from './perpanjangan-pembangunan/berita-acara/berita-acara-perpanjangan-pembangunan-tuks-conclusion-form.component';
import { BeritaAcaraPerpanjanganPembangunanTuksFormComponent } from './perpanjangan-pembangunan/berita-acara/berita-acara-perpanjangan-pembangunan-tuks-form.component';
import { BeritaAcaraPerpanjanganPembangunanTuksListFilterComponent } from './perpanjangan-pembangunan/berita-acara/berita-acara-perpanjangan-pembangunan-tuks-list-filter.component';
import { BeritaAcaraPerpanjanganPembangunanTuksListComponent } from './perpanjangan-pembangunan/berita-acara/berita-acara-perpanjangan-pembangunan-tuks-list.component';
import { BeritaAcaraPerpanjanganPembangunanTuksTaskListComponent } from './perpanjangan-pembangunan/berita-acara/berita-acara-perpanjangan-pembangunan-tuks-task-list.component';
import { BeritaAcaraPerpanjanganPembangunanTuksViewComponent } from './perpanjangan-pembangunan/berita-acara/berita-acara-perpanjangan-pembangunan-tuks-view.component';
import { PerpanjanganPembangunanTuksChecklistFormComponent } from './perpanjangan-pembangunan/permit/perpanjangan-pembangunan-tuks-checklist-form.component';
import { PerpanjanganPembangunanTuksFormComponent } from './perpanjangan-pembangunan/permit/perpanjangan-pembangunan-tuks-form.component';
import { PerpanjanganPembangunanTuksListFilterComponent } from './perpanjangan-pembangunan/permit/perpanjangan-pembangunan-tuks-list-filter.component';
import { PerpanjanganPembangunanTuksListComponent } from './perpanjangan-pembangunan/permit/perpanjangan-pembangunan-tuks-list.component';
import { PerpanjanganPembangunanTuksTaskListComponent } from './perpanjangan-pembangunan/permit/perpanjangan-pembangunan-tuks-task-list.component';
import { PerpanjanganPembangunanTuksViewComponent } from './perpanjangan-pembangunan/permit/perpanjangan-pembangunan-tuks-view.component';
import { BeritaAcaraPerpanjanganPengembanganTuksAuditorFormComponent } from './perpanjangan-pengembangan/berita-acara/berita-acara-perpanjangan-pengembangan-tuks-auditor-form.component';
import { BeritaAcaraPerpanjanganPengembanganTuksConclusionFormComponent } from './perpanjangan-pengembangan/berita-acara/berita-acara-perpanjangan-pengembangan-tuks-conclusion-form.component';
import { BeritaAcaraPerpanjanganPengembanganTuksFormComponent } from './perpanjangan-pengembangan/berita-acara/berita-acara-perpanjangan-pengembangan-tuks-form.component';
import { BeritaAcaraPerpanjanganPengembanganTuksListFilterComponent } from './perpanjangan-pengembangan/berita-acara/berita-acara-perpanjangan-pengembangan-tuks-list-filter.component';
import { BeritaAcaraPerpanjanganPengembanganTuksListComponent } from './perpanjangan-pengembangan/berita-acara/berita-acara-perpanjangan-pengembangan-tuks-list.component';
import { BeritaAcaraPerpanjanganPengembanganTuksTaskListComponent } from './perpanjangan-pengembangan/berita-acara/berita-acara-perpanjangan-pengembangan-tuks-task-list.component';
import { BeritaAcaraPerpanjanganPengembanganTuksViewComponent } from './perpanjangan-pengembangan/berita-acara/berita-acara-perpanjangan-pengembangan-tuks-view.component';
import { PerpanjanganPengembanganTuksChecklistFormComponent } from './perpanjangan-pengembangan/permit/perpanjangan-pengembangan-tuks-checklist-form.component';
import { PerpanjanganPengembanganTuksFormComponent } from './perpanjangan-pengembangan/permit/perpanjangan-pengembangan-tuks-form.component';
import { PerpanjanganPengembanganTuksListFilterComponent } from './perpanjangan-pengembangan/permit/perpanjangan-pengembangan-tuks-list-filter.component';
import { PerpanjanganPengembanganTuksListComponent } from './perpanjangan-pengembangan/permit/perpanjangan-pengembangan-tuks-list.component';
import { PerpanjanganPengembanganTuksTaskListComponent } from './perpanjangan-pengembangan/permit/perpanjangan-pengembangan-tuks-task-list.component';
import { PerpanjanganPengembanganTuksViewComponent } from './perpanjangan-pengembangan/permit/perpanjangan-pengembangan-tuks-view.component';
import { BeritaAcaraPerpanjanganPengoperasianTuksAuditorFormComponent } from './perpanjangan-pengoperasian/berita-acara/berita-acara-perpanjangan-pengoperasian-tuks-auditor-form.component';
import { BeritaAcaraPerpanjanganPengoperasianTuksConclusionFormComponent } from './perpanjangan-pengoperasian/berita-acara/berita-acara-perpanjangan-pengoperasian-tuks-conclusion-form.component';
import { BeritaAcaraPerpanjanganPengoperasianTuksFormComponent } from './perpanjangan-pengoperasian/berita-acara/berita-acara-perpanjangan-pengoperasian-tuks-form.component';
import { BeritaAcaraPerpanjanganPengoperasianTuksListFilterComponent } from './perpanjangan-pengoperasian/berita-acara/berita-acara-perpanjangan-pengoperasian-tuks-list-filter.component';
import { BeritaAcaraPerpanjanganPengoperasianTuksListComponent } from './perpanjangan-pengoperasian/berita-acara/berita-acara-perpanjangan-pengoperasian-tuks-list.component';
import { BeritaAcaraPerpanjanganPengoperasianTuksTaskListComponent } from './perpanjangan-pengoperasian/berita-acara/berita-acara-perpanjangan-pengoperasian-tuks-task-list.component';
import { BeritaAcaraPerpanjanganPengoperasianTuksViewComponent } from './perpanjangan-pengoperasian/berita-acara/berita-acara-perpanjangan-pengoperasian-tuks-view.component';
import { PerpanjanganPengoperasianTuksChecklistFormComponent } from './perpanjangan-pengoperasian/permit/perpanjangan-pengoperasian-tuks-checklist-form.component';
import { PerpanjanganPengoperasianTuksFormComponent } from './perpanjangan-pengoperasian/permit/perpanjangan-pengoperasian-tuks-form.component';
import { PerpanjanganPengoperasianTuksListFilterComponent } from './perpanjangan-pengoperasian/permit/perpanjangan-pengoperasian-tuks-list-filter.component';
import { PerpanjanganPengoperasianTuksListComponent } from './perpanjangan-pengoperasian/permit/perpanjangan-pengoperasian-tuks-list.component';
import { PerpanjanganPengoperasianTuksTaskListComponent } from './perpanjangan-pengoperasian/permit/perpanjangan-pengoperasian-tuks-task-list.component';
import { PerpanjanganPengoperasianTuksViewComponent } from './perpanjangan-pengoperasian/permit/perpanjangan-pengoperasian-tuks-view.component';
import { BeritaAcaraPembangunanTuksStatusColorPipe } from './pipes/ba-pembangunan-tuks-status-color.pipe';
import { BeritaAcaraPembangunanTuksStatusTranslatePipe } from './pipes/ba-pembangunan-tuks-status-translate.pipe';
import { BeritaAcaraPengembanganTuksStatusColorPipe } from './pipes/ba-pengembangan-tuks-status-color.pipe';
import { BeritaAcaraPengembanganTuksStatusTranslatePipe } from './pipes/ba-pengembangan-tuks-status-translate.pipe';
import { BeritaAcaraPengoperasianTuksStatusColorPipe } from './pipes/ba-pengoperasian-tuks-status-color.pipe';
import { BeritaAcaraPengoperasianTuksStatusTranslatePipe } from './pipes/ba-pengoperasian-tuks-status-translate.pipe';
import { BeritaAcaraPenyesuaianTuksStatusColorPipe } from './pipes/ba-penyesuaian-tuks-status-color.pipe';
import { BeritaAcaraPenyesuaianTuksStatusTranslatePipe } from './pipes/ba-penyesuaian-tuks-status-translate.pipe';
import { BeritaAcaraPerpanjanganPembangunanTuksStatusColorPipe } from './pipes/ba-perpanjangan-pembangunan-tuks-status-color.pipe';
import { BeritaAcaraPerpanjanganPembangunanTuksStatusTranslatePipe } from './pipes/ba-perpanjangan-pembangunan-tuks-status-translate.pipe';
import { BeritaAcaraPerpanjanganPengembanganTuksStatusColorPipe } from './pipes/ba-perpanjangan-pengembangan-tuks-status-color.pipe';
import { BeritaAcaraPerpanjanganPengembanganTuksStatusTranslatePipe } from './pipes/ba-perpanjangan-pengembangan-tuks-status-translate.pipe';
import { BeritaAcaraPerpanjanganPengoperasianTuksStatusColorPipe } from './pipes/ba-perpanjangan-pengoperasian-tuks-status-color.pipe';
import { BeritaAcaraPerpanjanganPengoperasianTuksStatusTranslatePipe } from './pipes/ba-perpanjangan-pengoperasian-tuks-status-translate.pipe';
import { PembangunanTuksStatusColorPipe } from './pipes/pembangunan-tuks-status-color.pipe';
import { PembangunanTuksStatusTranslatePipe } from './pipes/pembangunan-tuks-status-translate.pipe';
import { PengembanganTuksStatusColorPipe } from './pipes/pengembangan-tuks-status-color.pipe';
import { PengembanganTuksStatusTranslatePipe } from './pipes/pengembangan-tuks-status-translate.pipe';
import { PengoperasianTuksStatusColorPipe } from './pipes/pengoperasian-tuks-status-color.pipe';
import { PengoperasianTuksStatusTranslatePipe } from './pipes/pengoperasian-tuks-status-translate.pipe';
import { PenyesuaianTuksStatusColorPipe } from './pipes/penyesuaian-tuks-status-color.pipe';
import { PenyesuaianTuksStatusTranslatePipe } from './pipes/penyesuaian-tuks-status-translate.pipe';
import { PerpanjanganPembangunanTuksStatusColorPipe } from './pipes/perpanjangan-pembangunan-tuks-status-color.pipe';
import { PerpanjanganPembangunanTuksStatusTranslatePipe } from './pipes/perpanjangan-pembangunan-tuks-status-translate.pipe';
import { PerpanjanganPengembanganTuksStatusColorPipe } from './pipes/perpanjangan-pengembangan-tuks-status-color.pipe';
import { PerpanjanganPengembanganTuksStatusTranslatePipe } from './pipes/perpanjangan-pengembangan-tuks-status-translate.pipe';
import { PerpanjanganPengoperasianTuksStatusColorPipe } from './pipes/perpanjangan-pengoperasian-tuks-status-color.pipe';
import { PerpanjanganPengoperasianTuksStatusTranslatePipe } from './pipes/perpanjangan-pengoperasian-tuks-status-translate.pipe';
import { TuksTemporaryFormComponent } from './temporary/tuks-temporary-form.component';
import { TuksTemporaryListFilterComponent } from './temporary/tuks-temporary-list-filter.component';
import { TuksTemporaryListComponent } from './temporary/tuks-temporary-list.component';
import { TuksRoutingModule } from './tuks.routing';
import { BeritaAcaraPembangunanTuksChecklistFormComponent } from './pembangunan/berita-acara/berita-acara-pembangunan-tuks-checklist-form.component';
import { BeritaAcaraPengembanganTuksChecklistFormComponent } from './pengembangan/berita-acara/berita-acara-pengembangan-tuks-checklist-form.component';
import { BeritaAcaraPengoperasianTuksChecklistFormComponent } from './pengoperasian/berita-acara/berita-acara-pengoperasian-tuks-checklist-form.component';
import { BeritaAcaraPerpanjanganPengoperasianTuksChecklistFormComponent } from './perpanjangan-pengoperasian/berita-acara/berita-acara-perpanjangan-pengoperasian-tuks-checklist-form.component';
import { BeritaAcaraPerpanjanganPembangunanTuksChecklistFormComponent } from './perpanjangan-pembangunan/berita-acara/berita-acara-perpanjangan-pembangunan-tuks-checklist-form.component';
import { BeritaAcaraPerpanjanganPengembanganTuksChecklistFormComponent } from './perpanjangan-pengembangan/berita-acara/berita-acara-perpanjangan-pengembangan-tuks-checklist-form.component';
import { BeritaAcaraPenyesuaianTuksChecklistFormComponent } from './penyesuaian/berita-acara/berita-acara-penyesuaian-tuks-checklist-form.component';
import { BeritaAcaraPengoperasianTuksTestVesselFormComponent } from './pengoperasian/berita-acara/berita-acara-pengoperasian-tuks-test-vessel-form.component';
import { BeritaAcaraTuksVerificationStatusPipe } from './pipes/ba-tuks-verification-status.pipe';

@NgModule({
  declarations: [
    // Tuks
    TuksFormComponent,
    TuksViewComponent,
    TuksPortAuthorityFormComponent,
    TuksNavigationDistrictFormComponent,

    // PEMBANGUNAN
    BeritaAcaraPembangunanTuksListComponent,
    BeritaAcaraPembangunanTuksListFilterComponent,
    BeritaAcaraPembangunanTuksFormComponent,
    BeritaAcaraPembangunanTuksTaskListComponent,
    BeritaAcaraPembangunanTuksViewComponent,
    BeritaAcaraPembangunanTuksAuditorFormComponent,
    BeritaAcaraPembangunanTuksConclusionFormComponent,
    BeritaAcaraPembangunanTuksChecklistFormComponent,

    PembangunanTuksListComponent,
    PembangunanTuksListFilterComponent,
    PembangunanTuksFormComponent,
    PembangunanTuksChecklistFormComponent,
    PembangunanTuksViewComponent,
    PembangunanTuksTaskListComponent,

    // PENGEMBANGAN
    BeritaAcaraPengembanganTuksListComponent,
    BeritaAcaraPengembanganTuksListFilterComponent,
    BeritaAcaraPengembanganTuksFormComponent,
    BeritaAcaraPengembanganTuksTaskListComponent,
    BeritaAcaraPengembanganTuksViewComponent,
    BeritaAcaraPengembanganTuksAuditorFormComponent,
    BeritaAcaraPengembanganTuksConclusionFormComponent,
    BeritaAcaraPengembanganTuksChecklistFormComponent,

    PengembanganTuksListComponent,
    PengembanganTuksListFilterComponent,
    PengembanganTuksFormComponent,
    PengembanganTuksChecklistFormComponent,
    PengembanganTuksViewComponent,
    PengembanganTuksTaskListComponent,

    // PENGOPERASIAN
    BeritaAcaraPengoperasianTuksListComponent,
    BeritaAcaraPengoperasianTuksListFilterComponent,
    BeritaAcaraPengoperasianTuksFormComponent,
    BeritaAcaraPengoperasianTuksTaskListComponent,
    BeritaAcaraPengoperasianTuksViewComponent,
    BeritaAcaraPengoperasianTuksAuditorFormComponent,
    BeritaAcaraPengoperasianTuksConclusionFormComponent,
    BeritaAcaraPengoperasianTuksChecklistFormComponent,
    BeritaAcaraPengoperasianTuksTestVesselFormComponent,

    PengoperasianTuksListComponent,
    PengoperasianTuksListFilterComponent,
    PengoperasianTuksFormComponent,
    PengoperasianTuksChecklistFormComponent,
    PengoperasianTuksViewComponent,
    PengoperasianTuksTaskListComponent,

    // PERPANJANGAN
    BeritaAcaraPerpanjanganPengoperasianTuksListComponent,
    BeritaAcaraPerpanjanganPengoperasianTuksListFilterComponent,
    BeritaAcaraPerpanjanganPengoperasianTuksFormComponent,
    BeritaAcaraPerpanjanganPengoperasianTuksTaskListComponent,
    BeritaAcaraPerpanjanganPengoperasianTuksViewComponent,
    BeritaAcaraPerpanjanganPengoperasianTuksAuditorFormComponent,
    BeritaAcaraPerpanjanganPengoperasianTuksConclusionFormComponent,
    BeritaAcaraPerpanjanganPengoperasianTuksChecklistFormComponent,

    PerpanjanganPengoperasianTuksListComponent,
    PerpanjanganPengoperasianTuksListFilterComponent,
    PerpanjanganPengoperasianTuksFormComponent,
    PerpanjanganPengoperasianTuksChecklistFormComponent,
    PerpanjanganPengoperasianTuksViewComponent,
    PerpanjanganPengoperasianTuksTaskListComponent,

    // PERPANJANGAN PEMBANGUNAN
    BeritaAcaraPerpanjanganPembangunanTuksListComponent,
    BeritaAcaraPerpanjanganPembangunanTuksListFilterComponent,
    BeritaAcaraPerpanjanganPembangunanTuksFormComponent,
    BeritaAcaraPerpanjanganPembangunanTuksTaskListComponent,
    BeritaAcaraPerpanjanganPembangunanTuksViewComponent,
    BeritaAcaraPerpanjanganPembangunanTuksAuditorFormComponent,
    BeritaAcaraPerpanjanganPembangunanTuksConclusionFormComponent,
    BeritaAcaraPerpanjanganPembangunanTuksChecklistFormComponent,

    PerpanjanganPembangunanTuksListComponent,
    PerpanjanganPembangunanTuksListFilterComponent,
    PerpanjanganPembangunanTuksFormComponent,
    PerpanjanganPembangunanTuksChecklistFormComponent,
    PerpanjanganPembangunanTuksViewComponent,
    PerpanjanganPembangunanTuksTaskListComponent,

    // PERPANJANGAN PENGEMBANGAN
    BeritaAcaraPerpanjanganPengembanganTuksListComponent,
    BeritaAcaraPerpanjanganPengembanganTuksListFilterComponent,
    BeritaAcaraPerpanjanganPengembanganTuksFormComponent,
    BeritaAcaraPerpanjanganPengembanganTuksTaskListComponent,
    BeritaAcaraPerpanjanganPengembanganTuksViewComponent,
    BeritaAcaraPerpanjanganPengembanganTuksAuditorFormComponent,
    BeritaAcaraPerpanjanganPengembanganTuksConclusionFormComponent,
    BeritaAcaraPerpanjanganPengembanganTuksChecklistFormComponent,

    PerpanjanganPengembanganTuksListComponent,
    PerpanjanganPengembanganTuksListFilterComponent,
    PerpanjanganPengembanganTuksFormComponent,
    PerpanjanganPengembanganTuksChecklistFormComponent,
    PerpanjanganPengembanganTuksViewComponent,
    PerpanjanganPengembanganTuksTaskListComponent,

    // PENYESUAIAN
    BeritaAcaraPenyesuaianTuksListComponent,
    BeritaAcaraPenyesuaianTuksListFilterComponent,
    BeritaAcaraPenyesuaianTuksFormComponent,
    BeritaAcaraPenyesuaianTuksTaskListComponent,
    BeritaAcaraPenyesuaianTuksViewComponent,
    BeritaAcaraPenyesuaianTuksAuditorFormComponent,
    BeritaAcaraPenyesuaianTuksConclusionFormComponent,
    BeritaAcaraPenyesuaianTuksChecklistFormComponent,

    PenyesuaianTuksListComponent,
    PenyesuaianTuksListFilterComponent,
    PenyesuaianTuksFormComponent,
    PenyesuaianTuksChecklistFormComponent,
    PenyesuaianTuksViewComponent,
    PenyesuaianTuksTaskListComponent,

    PemindahanTuksListComponent,
    PemindahanTuksFormComponent,

    TuksTemporaryListComponent,
    TuksTemporaryListFilterComponent,
    TuksTemporaryFormComponent,

    // PIPES
    BeritaAcaraPembangunanTuksStatusTranslatePipe,
    BeritaAcaraPengoperasianTuksStatusTranslatePipe,
    BeritaAcaraPengembanganTuksStatusTranslatePipe,
    BeritaAcaraPerpanjanganPengoperasianTuksStatusTranslatePipe,
    BeritaAcaraPerpanjanganPembangunanTuksStatusTranslatePipe,
    BeritaAcaraPerpanjanganPengembanganTuksStatusTranslatePipe,
    BeritaAcaraPenyesuaianTuksStatusTranslatePipe,

    PembangunanTuksStatusTranslatePipe,
    PengembanganTuksStatusTranslatePipe,
    PengoperasianTuksStatusTranslatePipe,
    PerpanjanganPengoperasianTuksStatusTranslatePipe,
    PerpanjanganPembangunanTuksStatusTranslatePipe,
    PerpanjanganPengembanganTuksStatusTranslatePipe,
    PenyesuaianTuksStatusTranslatePipe,

    BeritaAcaraPembangunanTuksStatusColorPipe,
    BeritaAcaraPengoperasianTuksStatusColorPipe,
    BeritaAcaraPengembanganTuksStatusColorPipe,
    BeritaAcaraPerpanjanganPengoperasianTuksStatusColorPipe,
    BeritaAcaraPerpanjanganPembangunanTuksStatusColorPipe,
    BeritaAcaraPerpanjanganPengembanganTuksStatusColorPipe,
    BeritaAcaraPenyesuaianTuksStatusColorPipe,

    PembangunanTuksStatusColorPipe,
    PengembanganTuksStatusColorPipe,
    PengoperasianTuksStatusColorPipe,
    PerpanjanganPengoperasianTuksStatusColorPipe,
    PerpanjanganPembangunanTuksStatusColorPipe,
    PerpanjanganPengembanganTuksStatusColorPipe,
    PenyesuaianTuksStatusColorPipe,

    BeritaAcaraTuksVerificationStatusPipe

  ],
  imports: [
    SharedModule,
    SharedLayananModule,
    TuksRoutingModule,
  ],
  exports: [],
  providers: [],
})
export class TuksModule { }
