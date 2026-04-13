import { NgModule } from '@angular/core';
import { SharedLayananModule } from '@app/modules/shared-layanan/shared-layanan.module';
import { SharedModule } from "@app/shared";
import { TersusFormComponent } from './components/tersus-form.component';
import { TersusNavigationDistrictFormComponent } from './components/tersus-navigation-district-form.component';
import { TersusPortAuthorityFormComponent } from './components/tersus-port-authority-form.component';
import { TersusViewComponent } from './components/tersus-view.component';
import { BeritaAcaraPembangunanTersusAuditorFormComponent } from './pembangunan/berita-acara/berita-acara-pembangunan-tersus-auditor-form.component';
import { BeritaAcaraPembangunanTersusConclusionFormComponent } from './pembangunan/berita-acara/berita-acara-pembangunan-tersus-conclusion-form.component';
import { BeritaAcaraPembangunanTersusFormComponent } from './pembangunan/berita-acara/berita-acara-pembangunan-tersus-form.component';
import { BeritaAcaraPembangunanTersusListFilterComponent } from './pembangunan/berita-acara/berita-acara-pembangunan-tersus-list-filter.component';
import { BeritaAcaraPembangunanTersusListComponent } from './pembangunan/berita-acara/berita-acara-pembangunan-tersus-list.component';
import { BeritaAcaraPembangunanTersusTaskListComponent } from './pembangunan/berita-acara/berita-acara-pembangunan-tersus-task-list.component';
import { BeritaAcaraPembangunanTersusViewComponent } from './pembangunan/berita-acara/berita-acara-pembangunan-tersus-view.component';
import { PembangunanTersusChecklistFormComponent } from './pembangunan/permit/pembangunan-tersus-checklist-form.component';
import { PembangunanTersusFormComponent } from './pembangunan/permit/pembangunan-tersus-form.component';
import { PembangunanTersusListFilterComponent } from './pembangunan/permit/pembangunan-tersus-list-filter.component';
import { PembangunanTersusListComponent } from './pembangunan/permit/pembangunan-tersus-list.component';
import { PembangunanTersusTaskListComponent } from './pembangunan/permit/pembangunan-tersus-task-list.component';
import { PembangunanTersusViewComponent } from './pembangunan/permit/pembangunan-tersus-view.component';
import { BeritaAcaraPengembanganTersusAuditorFormComponent } from './pengembangan/berita-acara/berita-acara-pengembangan-tersus-auditor-form.component';
import { BeritaAcaraPengembanganTersusConclusionFormComponent } from './pengembangan/berita-acara/berita-acara-pengembangan-tersus-conclusion-form.component';
import { BeritaAcaraPengembanganTersusFormComponent } from './pengembangan/berita-acara/berita-acara-pengembangan-tersus-form.component';
import { BeritaAcaraPengembanganTersusListFilterComponent } from './pengembangan/berita-acara/berita-acara-pengembangan-tersus-list-filter.component';
import { BeritaAcaraPengembanganTersusListComponent } from './pengembangan/berita-acara/berita-acara-pengembangan-tersus-list.component';
import { BeritaAcaraPengembanganTersusTaskListComponent } from './pengembangan/berita-acara/berita-acara-pengembangan-tersus-task-list.component';
import { BeritaAcaraPengembanganTersusViewComponent } from './pengembangan/berita-acara/berita-acara-pengembangan-tersus-view.component';
import { PengembanganTersusChecklistFormComponent } from './pengembangan/permit/pengembangan-tersus-checklist-form.component';
import { PengembanganTersusFormComponent } from './pengembangan/permit/pengembangan-tersus-form.component';
import { PengembanganTersusListFilterComponent } from './pengembangan/permit/pengembangan-tersus-list-filter.component';
import { PengembanganTersusListComponent } from './pengembangan/permit/pengembangan-tersus-list.component';
import { PengembanganTersusTaskListComponent } from './pengembangan/permit/pengembangan-tersus-task-list.component';
import { PengembanganTersusViewComponent } from './pengembangan/permit/pengembangan-tersus-view.component';
import { BeritaAcaraPengoperasianTersusAuditorFormComponent } from './pengoperasian/berita-acara/berita-acara-pengoperasian-tersus-auditor-form.component';
import { BeritaAcaraPengoperasianTersusConclusionFormComponent } from './pengoperasian/berita-acara/berita-acara-pengoperasian-tersus-conclusion-form.component';
import { BeritaAcaraPengoperasianTersusFormComponent } from './pengoperasian/berita-acara/berita-acara-pengoperasian-tersus-form.component';
import { BeritaAcaraPengoperasianTersusListFilterComponent } from './pengoperasian/berita-acara/berita-acara-pengoperasian-tersus-list-filter.component';
import { BeritaAcaraPengoperasianTersusListComponent } from './pengoperasian/berita-acara/berita-acara-pengoperasian-tersus-list.component';
import { BeritaAcaraPengoperasianTersusTaskListComponent } from './pengoperasian/berita-acara/berita-acara-pengoperasian-tersus-task-list.component';
import { BeritaAcaraPengoperasianTersusViewComponent } from './pengoperasian/berita-acara/berita-acara-pengoperasian-tersus-view.component';
import { PengoperasianTersusChecklistFormComponent } from './pengoperasian/permit/pengoperasian-tersus-checklist-form.component';
import { PengoperasianTersusFormComponent } from './pengoperasian/permit/pengoperasian-tersus-form.component';
import { PengoperasianTersusListFilterComponent } from './pengoperasian/permit/pengoperasian-tersus-list-filter.component';
import { PengoperasianTersusListComponent } from './pengoperasian/permit/pengoperasian-tersus-list.component';
import { PengoperasianTersusTaskListComponent } from './pengoperasian/permit/pengoperasian-tersus-task-list.component';
import { PengoperasianTersusViewComponent } from './pengoperasian/permit/pengoperasian-tersus-view.component';
import { BeritaAcaraPenyesuaianTersusAuditorFormComponent } from './penyesuaian/berita-acara/berita-acara-penyesuaian-tersus-auditor-form.component';
import { BeritaAcaraPenyesuaianTersusConclusionFormComponent } from './penyesuaian/berita-acara/berita-acara-penyesuaian-tersus-conclusion-form.component';
import { BeritaAcaraPenyesuaianTersusFormComponent } from './penyesuaian/berita-acara/berita-acara-penyesuaian-tersus-form.component';
import { BeritaAcaraPenyesuaianTersusListFilterComponent } from './penyesuaian/berita-acara/berita-acara-penyesuaian-tersus-list-filter.component';
import { BeritaAcaraPenyesuaianTersusListComponent } from './penyesuaian/berita-acara/berita-acara-penyesuaian-tersus-list.component';
import { BeritaAcaraPenyesuaianTersusTaskListComponent } from './penyesuaian/berita-acara/berita-acara-penyesuaian-tersus-task-list.component';
import { BeritaAcaraPenyesuaianTersusViewComponent } from './penyesuaian/berita-acara/berita-acara-penyesuaian-tersus-view.component';
import { PemindahanTersusFormComponent } from './penyesuaian/pemindahan-tersus/pemindahan-tersus-form.component';
import { PemindahanTersusListComponent } from './penyesuaian/pemindahan-tersus/pemindahan-tersus-list.component';
import { PenyesuaianTersusChecklistFormComponent } from './penyesuaian/permit/penyesuaian-tersus-checklist-form.component';
import { PenyesuaianTersusFormComponent } from './penyesuaian/permit/penyesuaian-tersus-form.component';
import { PenyesuaianTersusListFilterComponent } from './penyesuaian/permit/penyesuaian-tersus-list-filter.component';
import { PenyesuaianTersusListComponent } from './penyesuaian/permit/penyesuaian-tersus-list.component';
import { PenyesuaianTersusTaskListComponent } from './penyesuaian/permit/penyesuaian-tersus-task-list.component';
import { PenyesuaianTersusViewComponent } from './penyesuaian/permit/penyesuaian-tersus-view.component';
import { BeritaAcaraPerpanjanganPembangunanTersusAuditorFormComponent } from './perpanjangan-pembangunan/berita-acara/berita-acara-perpanjangan-pembangunan-tersus-auditor-form.component';
import { BeritaAcaraPerpanjanganPembangunanTersusConclusionFormComponent } from './perpanjangan-pembangunan/berita-acara/berita-acara-perpanjangan-pembangunan-tersus-conclusion-form.component';
import { BeritaAcaraPerpanjanganPembangunanTersusFormComponent } from './perpanjangan-pembangunan/berita-acara/berita-acara-perpanjangan-pembangunan-tersus-form.component';
import { BeritaAcaraPerpanjanganPembangunanTersusListFilterComponent } from './perpanjangan-pembangunan/berita-acara/berita-acara-perpanjangan-pembangunan-tersus-list-filter.component';
import { BeritaAcaraPerpanjanganPembangunanTersusListComponent } from './perpanjangan-pembangunan/berita-acara/berita-acara-perpanjangan-pembangunan-tersus-list.component';
import { BeritaAcaraPerpanjanganPembangunanTersusTaskListComponent } from './perpanjangan-pembangunan/berita-acara/berita-acara-perpanjangan-pembangunan-tersus-task-list.component';
import { BeritaAcaraPerpanjanganPembangunanTersusViewComponent } from './perpanjangan-pembangunan/berita-acara/berita-acara-perpanjangan-pembangunan-tersus-view.component';
import { PerpanjanganPembangunanTersusChecklistFormComponent } from './perpanjangan-pembangunan/permit/perpanjangan-pembangunan-tersus-checklist-form.component';
import { PerpanjanganPembangunanTersusFormComponent } from './perpanjangan-pembangunan/permit/perpanjangan-pembangunan-tersus-form.component';
import { PerpanjanganPembangunanTersusListFilterComponent } from './perpanjangan-pembangunan/permit/perpanjangan-pembangunan-tersus-list-filter.component';
import { PerpanjanganPembangunanTersusListComponent } from './perpanjangan-pembangunan/permit/perpanjangan-pembangunan-tersus-list.component';
import { PerpanjanganPembangunanTersusTaskListComponent } from './perpanjangan-pembangunan/permit/perpanjangan-pembangunan-tersus-task-list.component';
import { PerpanjanganPembangunanTersusViewComponent } from './perpanjangan-pembangunan/permit/perpanjangan-pembangunan-tersus-view.component';
import { BeritaAcaraPerpanjanganPengembanganTersusAuditorFormComponent } from './perpanjangan-pengembangan/berita-acara/berita-acara-perpanjangan-pengembangan-tersus-auditor-form.component';
import { BeritaAcaraPerpanjanganPengembanganTersusConclusionFormComponent } from './perpanjangan-pengembangan/berita-acara/berita-acara-perpanjangan-pengembangan-tersus-conclusion-form.component';
import { BeritaAcaraPerpanjanganPengembanganTersusFormComponent } from './perpanjangan-pengembangan/berita-acara/berita-acara-perpanjangan-pengembangan-tersus-form.component';
import { BeritaAcaraPerpanjanganPengembanganTersusListFilterComponent } from './perpanjangan-pengembangan/berita-acara/berita-acara-perpanjangan-pengembangan-tersus-list-filter.component';
import { BeritaAcaraPerpanjanganPengembanganTersusListComponent } from './perpanjangan-pengembangan/berita-acara/berita-acara-perpanjangan-pengembangan-tersus-list.component';
import { BeritaAcaraPerpanjanganPengembanganTersusTaskListComponent } from './perpanjangan-pengembangan/berita-acara/berita-acara-perpanjangan-pengembangan-tersus-task-list.component';
import { BeritaAcaraPerpanjanganPengembanganTersusViewComponent } from './perpanjangan-pengembangan/berita-acara/berita-acara-perpanjangan-pengembangan-tersus-view.component';
import { PerpanjanganPengembanganTersusChecklistFormComponent } from './perpanjangan-pengembangan/permit/perpanjangan-pengembangan-tersus-checklist-form.component';
import { PerpanjanganPengembanganTersusFormComponent } from './perpanjangan-pengembangan/permit/perpanjangan-pengembangan-tersus-form.component';
import { PerpanjanganPengembanganTersusListFilterComponent } from './perpanjangan-pengembangan/permit/perpanjangan-pengembangan-tersus-list-filter.component';
import { PerpanjanganPengembanganTersusListComponent } from './perpanjangan-pengembangan/permit/perpanjangan-pengembangan-tersus-list.component';
import { PerpanjanganPengembanganTersusTaskListComponent } from './perpanjangan-pengembangan/permit/perpanjangan-pengembangan-tersus-task-list.component';
import { PerpanjanganPengembanganTersusViewComponent } from './perpanjangan-pengembangan/permit/perpanjangan-pengembangan-tersus-view.component';
import { BeritaAcaraPerpanjanganPengoperasianTersusAuditorFormComponent } from './perpanjangan-pengoperasian/berita-acara/berita-acara-perpanjangan-pengoperasian-tersus-auditor-form.component';
import { BeritaAcaraPerpanjanganPengoperasianTersusConclusionFormComponent } from './perpanjangan-pengoperasian/berita-acara/berita-acara-perpanjangan-pengoperasian-tersus-conclusion-form.component';
import { BeritaAcaraPerpanjanganPengoperasianTersusFormComponent } from './perpanjangan-pengoperasian/berita-acara/berita-acara-perpanjangan-pengoperasian-tersus-form.component';
import { BeritaAcaraPerpanjanganPengoperasianTersusListFilterComponent } from './perpanjangan-pengoperasian/berita-acara/berita-acara-perpanjangan-pengoperasian-tersus-list-filter.component';
import { BeritaAcaraPerpanjanganPengoperasianTersusListComponent } from './perpanjangan-pengoperasian/berita-acara/berita-acara-perpanjangan-pengoperasian-tersus-list.component';
import { BeritaAcaraPerpanjanganPengoperasianTersusTaskListComponent } from './perpanjangan-pengoperasian/berita-acara/berita-acara-perpanjangan-pengoperasian-tersus-task-list.component';
import { BeritaAcaraPerpanjanganPengoperasianTersusViewComponent } from './perpanjangan-pengoperasian/berita-acara/berita-acara-perpanjangan-pengoperasian-tersus-view.component';
import { PerpanjanganPengoperasianTersusChecklistFormComponent } from './perpanjangan-pengoperasian/permit/perpanjangan-pengoperasian-tersus-checklist-form.component';
import { PerpanjanganPengoperasianTersusFormComponent } from './perpanjangan-pengoperasian/permit/perpanjangan-pengoperasian-tersus-form.component';
import { PerpanjanganPengoperasianTersusListFilterComponent } from './perpanjangan-pengoperasian/permit/perpanjangan-pengoperasian-tersus-list-filter.component';
import { PerpanjanganPengoperasianTersusListComponent } from './perpanjangan-pengoperasian/permit/perpanjangan-pengoperasian-tersus-list.component';
import { PerpanjanganPengoperasianTersusTaskListComponent } from './perpanjangan-pengoperasian/permit/perpanjangan-pengoperasian-tersus-task-list.component';
import { PerpanjanganPengoperasianTersusViewComponent } from './perpanjangan-pengoperasian/permit/perpanjangan-pengoperasian-tersus-view.component';
import { BeritaAcaraPembangunanTersusStatusColorPipe } from './pipes/ba-pembangunan-tersus-status-color.pipe';
import { BeritaAcaraPembangunanTersusStatusTranslatePipe } from './pipes/ba-pembangunan-tersus-status-translate.pipe';
import { BeritaAcaraPengembanganTersusStatusColorPipe } from './pipes/ba-pengembangan-tersus-status-color.pipe';
import { BeritaAcaraPengembanganTersusStatusTranslatePipe } from './pipes/ba-pengembangan-tersus-status-translate.pipe';
import { BeritaAcaraPengoperasianTersusStatusColorPipe } from './pipes/ba-pengoperasian-tersus-status-color.pipe';
import { BeritaAcaraPengoperasianTersusStatusTranslatePipe } from './pipes/ba-pengoperasian-tersus-status-translate.pipe';
import { BeritaAcaraPenyesuaianTersusStatusColorPipe } from './pipes/ba-penyesuaian-tersus-status-color.pipe';
import { BeritaAcaraPenyesuaianTersusStatusTranslatePipe } from './pipes/ba-penyesuaian-tersus-status-translate.pipe';
import { BeritaAcaraPerpanjanganPembangunanTersusStatusColorPipe } from './pipes/ba-perpanjangan-pembangunan-tersus-status-color.pipe';
import { BeritaAcaraPerpanjanganPembangunanTersusStatusTranslatePipe } from './pipes/ba-perpanjangan-pembangunan-tersus-status-translate.pipe';
import { BeritaAcaraPerpanjanganPengembanganTersusStatusColorPipe } from './pipes/ba-perpanjangan-pengembangan-tersus-status-color.pipe';
import { BeritaAcaraPerpanjanganPengembanganTersusStatusTranslatePipe } from './pipes/ba-perpanjangan-pengembangan-tersus-status-translate.pipe';
import { BeritaAcaraPerpanjanganPengoperasianTersusStatusColorPipe } from './pipes/ba-perpanjangan-pengoperasian-tersus-status-color.pipe';
import { BeritaAcaraPerpanjanganPengoperasianTersusStatusTranslatePipe } from './pipes/ba-perpanjangan-pengoperasian-tersus-status-translate.pipe';
import { PembangunanTersusStatusColorPipe } from './pipes/pembangunan-tersus-status-color.pipe';
import { PembangunanTersusStatusTranslatePipe } from './pipes/pembangunan-tersus-status-translate.pipe';
import { PengembanganTersusStatusColorPipe } from './pipes/pengembangan-tersus-status-color.pipe';
import { PengembanganTersusStatusTranslatePipe } from './pipes/pengembangan-tersus-status-translate.pipe';
import { PengoperasianTersusStatusColorPipe } from './pipes/pengoperasian-tersus-status-color.pipe';
import { PengoperasianTersusStatusTranslatePipe } from './pipes/pengoperasian-tersus-status-translate.pipe';
import { PenyesuaianTersusStatusColorPipe } from './pipes/penyesuaian-tersus-status-color.pipe';
import { PenyesuaianTersusStatusTranslatePipe } from './pipes/penyesuaian-tersus-status-translate.pipe';
import { PerpanjanganPembangunanTersusStatusColorPipe } from './pipes/perpanjangan-pembangunan-tersus-status-color.pipe';
import { PerpanjanganPembangunanTersusStatusTranslatePipe } from './pipes/perpanjangan-pembangunan-tersus-status-translate.pipe';
import { PerpanjanganPengembanganTersusStatusColorPipe } from './pipes/perpanjangan-pengembangan-tersus-status-color.pipe';
import { PerpanjanganPengembanganTersusStatusTranslatePipe } from './pipes/perpanjangan-pengembangan-tersus-status-translate.pipe';
import { PerpanjanganPengoperasianTersusStatusColorPipe } from './pipes/perpanjangan-pengoperasian-tersus-status-color.pipe';
import { PerpanjanganPengoperasianTersusStatusTranslatePipe } from './pipes/perpanjangan-pengoperasian-tersus-status-translate.pipe';
import { TersusTemporaryFormComponent } from './temporary/tersus-temporary-form.component';
import { TersusTemporaryListFilterComponent } from './temporary/tersus-temporary-list-filter.component';
import { TersusTemporaryListComponent } from './temporary/tersus-temporary-list.component';
import { TersusRoutingModule } from './tersus.routing';
import { TersusSbnpChecklistComponent } from './components/tersus-sbnp-checklist.component';
import { BeritaAcaraPembangunanTersusChecklistFormComponent } from './pembangunan/berita-acara/berita-acara-pembangunan-tersus-checklist-form.component';
import { BeritaAcaraPengembanganTersusChecklistFormComponent } from './pengembangan/berita-acara/berita-acara-pengembangan-tersus-checklist-form.component';
import { BeritaAcaraPengoperasianTersusChecklistFormComponent } from './pengoperasian/berita-acara/berita-acara-pengoperasian-tersus-checklist-form.component';
import { BeritaAcaraPerpanjanganPengoperasianTersusChecklistFormComponent } from './perpanjangan-pengoperasian/berita-acara/berita-acara-perpanjangan-pengoperasian-tersus-checklist-form.component';
import { BeritaAcaraPerpanjanganPembangunanTersusChecklistFormComponent } from './perpanjangan-pembangunan/berita-acara/berita-acara-perpanjangan-pembangunan-tersus-checklist-form.component';
import { BeritaAcaraPerpanjanganPengembanganTersusChecklistFormComponent } from './perpanjangan-pengembangan/berita-acara/berita-acara-perpanjangan-pengembangan-tersus-checklist-form.component';
import { BeritaAcaraPenyesuaianTersusChecklistFormComponent } from './penyesuaian/berita-acara/berita-acara-penyesuaian-tersus-checklist-form.component';
import { BeritaAcaraPengoperasianTersusTestVesselFormComponent } from './pengoperasian/berita-acara/berita-acara-pengoperasian-tersus-test-vessel-form.component';
import { BeritaAcaraTersusVerificationStatusPipe } from './pipes/ba-tersus-verification-status.pipe';

@NgModule({
  declarations: [
    // TERSUS
    TersusFormComponent,
    TersusViewComponent,
    TersusPortAuthorityFormComponent,
    TersusNavigationDistrictFormComponent,
    TersusSbnpChecklistComponent,

    // PEMBANGUNAN
    BeritaAcaraPembangunanTersusListComponent,
    BeritaAcaraPembangunanTersusListFilterComponent,
    BeritaAcaraPembangunanTersusFormComponent,
    BeritaAcaraPembangunanTersusTaskListComponent,
    BeritaAcaraPembangunanTersusViewComponent,
    BeritaAcaraPembangunanTersusAuditorFormComponent,
    BeritaAcaraPembangunanTersusConclusionFormComponent,
    BeritaAcaraPembangunanTersusChecklistFormComponent,

    PembangunanTersusListComponent,
    PembangunanTersusListFilterComponent,
    PembangunanTersusFormComponent,
    PembangunanTersusChecklistFormComponent,
    PembangunanTersusViewComponent,
    PembangunanTersusTaskListComponent,

    // PENGEMBANGAN
    BeritaAcaraPengembanganTersusListComponent,
    BeritaAcaraPengembanganTersusListFilterComponent,
    BeritaAcaraPengembanganTersusFormComponent,
    BeritaAcaraPengembanganTersusTaskListComponent,
    BeritaAcaraPengembanganTersusViewComponent,
    BeritaAcaraPengembanganTersusAuditorFormComponent,
    BeritaAcaraPengembanganTersusConclusionFormComponent,
    BeritaAcaraPengembanganTersusChecklistFormComponent,

    PengembanganTersusListComponent,
    PengembanganTersusListFilterComponent,
    PengembanganTersusFormComponent,
    PengembanganTersusChecklistFormComponent,
    PengembanganTersusViewComponent,
    PengembanganTersusTaskListComponent,

    // PENGOPERASIAN
    BeritaAcaraPengoperasianTersusListComponent,
    BeritaAcaraPengoperasianTersusListFilterComponent,
    BeritaAcaraPengoperasianTersusFormComponent,
    BeritaAcaraPengoperasianTersusTaskListComponent,
    BeritaAcaraPengoperasianTersusViewComponent,
    BeritaAcaraPengoperasianTersusAuditorFormComponent,
    BeritaAcaraPengoperasianTersusConclusionFormComponent,
    BeritaAcaraPengoperasianTersusChecklistFormComponent,
    BeritaAcaraPengoperasianTersusTestVesselFormComponent,

    PengoperasianTersusListComponent,
    PengoperasianTersusListFilterComponent,
    PengoperasianTersusFormComponent,
    PengoperasianTersusChecklistFormComponent,
    PengoperasianTersusViewComponent,
    PengoperasianTersusTaskListComponent,

    // PERPANJANGAN
    BeritaAcaraPerpanjanganPengoperasianTersusListComponent,
    BeritaAcaraPerpanjanganPengoperasianTersusListFilterComponent,
    BeritaAcaraPerpanjanganPengoperasianTersusFormComponent,
    BeritaAcaraPerpanjanganPengoperasianTersusTaskListComponent,
    BeritaAcaraPerpanjanganPengoperasianTersusViewComponent,
    BeritaAcaraPerpanjanganPengoperasianTersusAuditorFormComponent,
    BeritaAcaraPerpanjanganPengoperasianTersusConclusionFormComponent,
    BeritaAcaraPerpanjanganPengoperasianTersusChecklistFormComponent,

    PerpanjanganPengoperasianTersusListComponent,
    PerpanjanganPengoperasianTersusListFilterComponent,
    PerpanjanganPengoperasianTersusFormComponent,
    PerpanjanganPengoperasianTersusChecklistFormComponent,
    PerpanjanganPengoperasianTersusViewComponent,
    PerpanjanganPengoperasianTersusTaskListComponent,

    // PERPANJANGAN PEMBANGUNAN
    BeritaAcaraPerpanjanganPembangunanTersusListComponent,
    BeritaAcaraPerpanjanganPembangunanTersusListFilterComponent,
    BeritaAcaraPerpanjanganPembangunanTersusFormComponent,
    BeritaAcaraPerpanjanganPembangunanTersusTaskListComponent,
    BeritaAcaraPerpanjanganPembangunanTersusViewComponent,
    BeritaAcaraPerpanjanganPembangunanTersusAuditorFormComponent,
    BeritaAcaraPerpanjanganPembangunanTersusConclusionFormComponent,
    BeritaAcaraPerpanjanganPembangunanTersusChecklistFormComponent,

    PerpanjanganPembangunanTersusListComponent,
    PerpanjanganPembangunanTersusListFilterComponent,
    PerpanjanganPembangunanTersusFormComponent,
    PerpanjanganPembangunanTersusChecklistFormComponent,
    PerpanjanganPembangunanTersusViewComponent,
    PerpanjanganPembangunanTersusTaskListComponent,

    // PERPANJANGAN PENGEMBANGAN
    BeritaAcaraPerpanjanganPengembanganTersusListComponent,
    BeritaAcaraPerpanjanganPengembanganTersusListFilterComponent,
    BeritaAcaraPerpanjanganPengembanganTersusFormComponent,
    BeritaAcaraPerpanjanganPengembanganTersusTaskListComponent,
    BeritaAcaraPerpanjanganPengembanganTersusViewComponent,
    BeritaAcaraPerpanjanganPengembanganTersusAuditorFormComponent,
    BeritaAcaraPerpanjanganPengembanganTersusConclusionFormComponent,
    BeritaAcaraPerpanjanganPengembanganTersusChecklistFormComponent,

    PerpanjanganPengembanganTersusListComponent,
    PerpanjanganPengembanganTersusListFilterComponent,
    PerpanjanganPengembanganTersusFormComponent,
    PerpanjanganPengembanganTersusChecklistFormComponent,
    PerpanjanganPengembanganTersusViewComponent,
    PerpanjanganPengembanganTersusTaskListComponent,

    // PENYESUAIAN
    BeritaAcaraPenyesuaianTersusListComponent,
    BeritaAcaraPenyesuaianTersusListFilterComponent,
    BeritaAcaraPenyesuaianTersusFormComponent,
    BeritaAcaraPenyesuaianTersusTaskListComponent,
    BeritaAcaraPenyesuaianTersusViewComponent,
    BeritaAcaraPenyesuaianTersusAuditorFormComponent,
    BeritaAcaraPenyesuaianTersusConclusionFormComponent,
    BeritaAcaraPenyesuaianTersusChecklistFormComponent,

    PenyesuaianTersusListComponent,
    PenyesuaianTersusListFilterComponent,
    PenyesuaianTersusFormComponent,
    PenyesuaianTersusChecklistFormComponent,
    PenyesuaianTersusViewComponent,
    PenyesuaianTersusTaskListComponent,

    PemindahanTersusListComponent,
    PemindahanTersusFormComponent,

    TersusTemporaryListComponent,
    TersusTemporaryListFilterComponent,
    TersusTemporaryFormComponent,

    // PIPES
    BeritaAcaraPembangunanTersusStatusTranslatePipe,
    BeritaAcaraPengoperasianTersusStatusTranslatePipe,
    BeritaAcaraPengembanganTersusStatusTranslatePipe,
    BeritaAcaraPerpanjanganPengoperasianTersusStatusTranslatePipe,
    BeritaAcaraPerpanjanganPembangunanTersusStatusTranslatePipe,
    BeritaAcaraPerpanjanganPengembanganTersusStatusTranslatePipe,
    BeritaAcaraPenyesuaianTersusStatusTranslatePipe,

    PembangunanTersusStatusTranslatePipe,
    PengembanganTersusStatusTranslatePipe,
    PengoperasianTersusStatusTranslatePipe,
    PerpanjanganPengoperasianTersusStatusTranslatePipe,
    PerpanjanganPembangunanTersusStatusTranslatePipe,
    PerpanjanganPengembanganTersusStatusTranslatePipe,
    PenyesuaianTersusStatusTranslatePipe,

    BeritaAcaraPembangunanTersusStatusColorPipe,
    BeritaAcaraPengoperasianTersusStatusColorPipe,
    BeritaAcaraPengembanganTersusStatusColorPipe,
    BeritaAcaraPerpanjanganPengoperasianTersusStatusColorPipe,
    BeritaAcaraPerpanjanganPembangunanTersusStatusColorPipe,
    BeritaAcaraPerpanjanganPengembanganTersusStatusColorPipe,
    BeritaAcaraPenyesuaianTersusStatusColorPipe,

    PembangunanTersusStatusColorPipe,
    PengembanganTersusStatusColorPipe,
    PengoperasianTersusStatusColorPipe,
    PerpanjanganPengoperasianTersusStatusColorPipe,
    PerpanjanganPembangunanTersusStatusColorPipe,
    PerpanjanganPengembanganTersusStatusColorPipe,
    PenyesuaianTersusStatusColorPipe,

    BeritaAcaraTersusVerificationStatusPipe,
  ],
  imports: [
    SharedModule,
    SharedLayananModule,
    TersusRoutingModule,
  ],
  exports: [],
  providers: [],
})
export class TersusModule { }
