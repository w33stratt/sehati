import { NgModule } from '@angular/core';
import { SharedLayananModule } from '@app/modules/shared-layanan/shared-layanan.module';
import { SharedModule } from '@app/shared';
import { KerukRoutingModule } from './keruk.routing';
import { KerjaKerukFormComponent } from './kerja-keruk/kerja-keruk-form.component';
import { KepelabuhananDredgeToolListComponent } from './components/dredge-tool-list/dredge-tool-list.component';
import { KepelabuhananDredgeActivityListComponent } from './components/dredge-activity-list/dredge-activity-list.component';
import { KepelabuhananDredgeLocationListComponent } from './components/dredge-location-list/dredge-location-list.component';
import { KepelabuhananDredgeAreaListComponent } from './components/dredge-location-list/dredge-area-list.component';
import { KerjaKerukListComponent } from './kerja-keruk/kerja-keruk-list.component';
import { KerjaKerukListFilterComponent } from './kerja-keruk/kerja-keruk-list-filter.component';
import { KerjaKerukViewComponent } from './kerja-keruk/kerja-keruk-view.component';
import { KerjaKerukChecklistFormComponent } from './kerja-keruk/kerja-keruk-checklist-form.component';
import { KerjaKerukTaskListComponent } from './kerja-keruk/kerja-keruk-task-list.component';
import { KerjaKerukConsiderationFormComponent } from './kerja-keruk/kerja-keruk-consideration-form.component';
import { TranslateKerjaKerukStatusPipe } from './pipes/kerja-keruk/translate-kerja-keruk-status.pipe';
import { TranslateKerjaKerukPortTypePipe } from './pipes/kerja-keruk/translate-kerja-keruk-port-type.pipe';
import { TranslateKerjaKerukPermitTypePipe } from './pipes/kerja-keruk/translate-kerja-keruk-permit-type.pipe';
import { TranslateKerjaKerukDumpingLocationTypePipe } from './pipes/kerja-keruk/translate-kerja-keruk-dumping-location-type.pipe';
import { KepelabuhananDredgeActivitySpecificationListComponent } from './components/dredge-activity-list/activity-specification-list.component';
import { KerjaReklamasiFormComponent } from './kerja-reklamasi/kerja-reklamasi-form.component';
import { KerjaReklamasiListFilterComponent } from './kerja-reklamasi/kerja-reklamasi-list-filter.component';
import { KerjaReklamasiListComponent } from './kerja-reklamasi/kerja-reklamasi-list.component';
import { KerjaReklamasiViewComponent } from './kerja-reklamasi/kerja-reklamasi-view.component';
import { KerjaReklamasiTaskListComponent } from './kerja-reklamasi/kerja-reklamasi-task-list.component';
import { KerjaReklamasiChecklistFormComponent } from './kerja-reklamasi/kerja-reklamasi-checklist-form.component';
import { KerukDanReklamasiChecklistFormComponent } from './keruk-dan-reklamasi/keruk-dan-reklamasi-checklist-form.component';
import { KerukDanReklamasiFormComponent } from './keruk-dan-reklamasi/keruk-dan-reklamasi-form.component';
import { KerukDanReklamasiListFilterComponent } from './keruk-dan-reklamasi/keruk-dan-reklamasi-list-filter.component';
import { KerukDanReklamasiListComponent } from './keruk-dan-reklamasi/keruk-dan-reklamasi-list.component';
import { KerukDanReklamasiTaskListComponent } from './keruk-dan-reklamasi/keruk-dan-reklamasi-task-list.component';
import { KerukDanReklamasikViewComponent } from './keruk-dan-reklamasi/keruk-dan-reklamasi-view.component';
import { KerjaReklamasiConsiderationFormComponent } from './kerja-reklamasi/kerja-reklamasi-consideration-form.component';
import { TranslateKerjaReklamasiStatusPipe } from './pipes/kerja-reklamasi/translate-kerja-reklamasi-status.pipe';
import { KerukDanReklamasiConsiderationFormComponent } from './keruk-dan-reklamasi/keruk-dan-reklamasi-consideration-form.component';
import { TranslateKerukDanReklamasiStatusPipe } from './pipes/keruk-dan-reklamasi/translate-keruk-dan-reklamasi-status.pipe';
import { TranslateKerjaKerukLocationTypePipe } from './pipes/kerja-keruk/translate-kerja-keruk-location-type.pipe';
import { TranslateKerjaReklamasiInvestmentStatusPipe } from './pipes/kerja-reklamasi/translate-kerja-reklamasi-investment-status.pipe';
import { TranslateKerjaReklamasiLocationPortTypePipe } from './pipes/kerja-reklamasi/translate-kerja-reklamasi-location-port-type.pipe';
import { PerpanjanganKerjaReklamasiConsiderationFormComponent } from './perpanjangan-kerja-reklamasi/perpanjangan-kerja-reklamasi-consideration-form.component';
import { PerpanjanganKerjaReklamasiChecklistFormComponent } from './perpanjangan-kerja-reklamasi/perpanjangan-kerja-reklamasi-checklist-form.component';
import { PerpanjanganKerjaReklamasiFormComponent } from './perpanjangan-kerja-reklamasi/perpanjangan-kerja-reklamasi-form.component';
import { PerpanjanganKerjaReklamasiListFilterComponent } from './perpanjangan-kerja-reklamasi/perpanjangan-kerja-reklamasi-list-filter.component';
import { PerpanjanganKerjaReklamasiListComponent } from './perpanjangan-kerja-reklamasi/perpanjangan-kerja-reklamasi-list.component';
import { PerpanjanganKerjaReklamasiTaskListComponent } from './perpanjangan-kerja-reklamasi/perpanjangan-kerja-reklamasi-task-list.component';
import { PerpanjanganKerjaReklamasiViewComponent } from './perpanjangan-kerja-reklamasi/perpanjangan-kerja-reklamasi-view.component';
import { PerpanjanganKerjaKerukListFilterComponent } from './perpanjangan-kerja-keruk/perpanjangan-kerja-keruk-list-filter.component';
import { PerpanjanganKerjaKerukListComponent } from './perpanjangan-kerja-keruk/perpanjangan-kerja-keruk-list.component';
import { PerpanjanganKerjaKerukFormComponent } from './perpanjangan-kerja-keruk/perpanjangan-kerja-keruk-form.component';
import { PerpanjanganKerjaKerukViewComponent } from './perpanjangan-kerja-keruk/perpanjangan-kerja-keruk-view.component';
import { PerpanjanganKerjaKerukTaskListComponent } from './perpanjangan-kerja-keruk/perpanjangan-kerja-keruk-task-list.component';
import { PerpanjanganKerjaKerukChecklistFormComponent } from './perpanjangan-kerja-keruk/perpanjangan-kerja-keruk-checklist-form.component';
import { PerpanjanganKerjaKerukConsiderationFormComponent } from './perpanjangan-kerja-keruk/perpanjangan-kerja-keruk-consideration-form.component';
import { PerpanjanganKerukDanReklamasiConsiderationFormComponent } from './perpanjangan-keruk-dan-reklamasi/perpanjangan-keruk-dan-reklamasi-consideration-form.component';
import { PerpanjanganKerukDanReklamasiChecklistFormComponent } from './perpanjangan-keruk-dan-reklamasi/perpanjangan-keruk-dan-reklamasi-checklist-form.component';
import { PerpanjanganKerukDanReklamasiFormComponent } from './perpanjangan-keruk-dan-reklamasi/perpanjangan-keruk-dan-reklamasi-form.component';
import { PerpanjanganKerukDanReklamasiListFilterComponent } from './perpanjangan-keruk-dan-reklamasi/perpanjangan-keruk-dan-reklamasi-list-filter.component';
import { PerpanjanganKerukDanReklamasiListComponent } from './perpanjangan-keruk-dan-reklamasi/perpanjangan-keruk-dan-reklamasi-list.component';
import { PerpanjanganKerukDanReklamasiTaskListComponent } from './perpanjangan-keruk-dan-reklamasi/perpanjangan-keruk-dan-reklamasi-task-list.component';
import { PerpanjanganKerukDanReklamasikViewComponent } from './perpanjangan-keruk-dan-reklamasi/perpanjangan-keruk-dan-reklamasi-view.component';
import { GetOtherTechnicalDataPipe } from './pipes/get-other-technical-data.pipe';
import { KerjaKerukViewDocumentsComponent } from './kerja-keruk/kerja-keruk-view-documents.component';
import { KerjaReklamasiViewDocumentsComponent } from './kerja-reklamasi/kerja-reklamasi-view-documents.component';
import { KerukDanReklamasiViewDocumentsComponent } from './keruk-dan-reklamasi/keruk-dan-reklamasi-view-documents.component';
import { PerpanjanganKerjaKerukViewDocumentsComponent } from './perpanjangan-kerja-keruk/perpanjangan-kerja-keruk-view-documents.component';
import { PerpanjanganKerjaReklamasiViewDocumentsComponent } from './perpanjangan-kerja-reklamasi/perpanjangan-kerja-reklamasi-view-documents.component';
import { PerpanjanganKerukDanReklamasiViewDocumentsComponent } from './perpanjangan-keruk-dan-reklamasi/perpanjangan-keruk-dan-reklamasi-view-documents.component';
import { KepelabuhananDredgeObjectDropdownComponent } from './components/dredge-object-dropdown/dredge-object-dropdown.component';
import { KepelabuhananDredgeReclamationObjectDropdownComponent } from './components/dredge-reclamation-object-dropdown/dredge-reclamation-object-dropdown.component';
import { KepelabuhananReclamationObjectDropdownComponent } from './components/reclamation-object-dropdown/reclamation-object-dropdown.component';
import { KerjaKerukStatusColorPipe } from './pipes/kerja-keruk/kerja-keruk-status-color.pipe';
import { KerjaReklamasiStatusColorPipe } from './pipes/kerja-reklamasi/kerja-reklamasi-status-color.pipe';
import { KerjaKerukDanReklamasiStatusColorPipe } from './pipes/keruk-dan-reklamasi/kerja-keruk-dan-reklamasi-status-color.pipe';

@NgModule({
  declarations: [
    // IZIN KEGIATAN KERJA KERUK
    KerjaKerukConsiderationFormComponent,
    KerjaKerukChecklistFormComponent,
    KerjaKerukFormComponent,
    KerjaKerukListFilterComponent,
    KerjaKerukListComponent,
    KerjaKerukTaskListComponent,
    KerjaKerukViewComponent,
    KerjaKerukViewDocumentsComponent,

    // IZIN KEGIATAN KERJA REKLAMASI
    KerjaReklamasiConsiderationFormComponent,
    KerjaReklamasiChecklistFormComponent,
    KerjaReklamasiFormComponent,
    KerjaReklamasiListFilterComponent,
    KerjaReklamasiListComponent,
    KerjaReklamasiTaskListComponent,
    KerjaReklamasiViewComponent,
    KerjaReklamasiViewDocumentsComponent,

    // IZIN KEGIATAN KERJA KERUK DAN REKLAMASI
    KerukDanReklamasiConsiderationFormComponent,
    KerukDanReklamasiChecklistFormComponent,
    KerukDanReklamasiFormComponent,
    KerukDanReklamasiListFilterComponent,
    KerukDanReklamasiListComponent,
    KerukDanReklamasiTaskListComponent,
    KerukDanReklamasikViewComponent,
    KerukDanReklamasiViewDocumentsComponent,

    // PERPANJANGAN KERJA REKLAMASI
    PerpanjanganKerjaReklamasiConsiderationFormComponent,
    PerpanjanganKerjaReklamasiFormComponent,
    PerpanjanganKerjaReklamasiListFilterComponent,
    PerpanjanganKerjaReklamasiListComponent,
    PerpanjanganKerjaReklamasiTaskListComponent,
    PerpanjanganKerjaReklamasiViewComponent,
    PerpanjanganKerjaReklamasiChecklistFormComponent,
    PerpanjanganKerjaReklamasiViewDocumentsComponent,

    // SERTIFIKAT PERPANJANGAN KERJA KERUK
    PerpanjanganKerjaKerukConsiderationFormComponent,
    PerpanjanganKerjaKerukFormComponent,
    PerpanjanganKerjaKerukListFilterComponent,
    PerpanjanganKerjaKerukListComponent,
    PerpanjanganKerjaKerukTaskListComponent,
    PerpanjanganKerjaKerukViewComponent,
    PerpanjanganKerjaKerukChecklistFormComponent,
    PerpanjanganKerjaKerukViewDocumentsComponent,

    // SERTIFIKAT PERPANJANGAN KERJA KERUK DAN REKLAMASI
    PerpanjanganKerukDanReklamasiConsiderationFormComponent,
    PerpanjanganKerukDanReklamasiChecklistFormComponent,
    PerpanjanganKerukDanReklamasiFormComponent,
    PerpanjanganKerukDanReklamasiListFilterComponent,
    PerpanjanganKerukDanReklamasiListComponent,
    PerpanjanganKerukDanReklamasiTaskListComponent,
    PerpanjanganKerukDanReklamasikViewComponent,
    PerpanjanganKerukDanReklamasiViewDocumentsComponent,

    // COMPONENTS
    KepelabuhananDredgeToolListComponent,
    KepelabuhananDredgeActivityListComponent,
    KepelabuhananDredgeActivitySpecificationListComponent,
    KepelabuhananDredgeAreaListComponent,
    KepelabuhananDredgeLocationListComponent,
    KepelabuhananDredgeObjectDropdownComponent,
    KepelabuhananDredgeReclamationObjectDropdownComponent,
    KepelabuhananReclamationObjectDropdownComponent,

    // PIPES
    TranslateKerjaKerukStatusPipe,
    TranslateKerjaKerukPortTypePipe,
    TranslateKerjaKerukPermitTypePipe,
    TranslateKerjaKerukDumpingLocationTypePipe,
    TranslateKerjaReklamasiStatusPipe,
    TranslateKerukDanReklamasiStatusPipe,
    TranslateKerjaKerukLocationTypePipe,
    TranslateKerjaReklamasiInvestmentStatusPipe,
    TranslateKerjaReklamasiLocationPortTypePipe,
    GetOtherTechnicalDataPipe,
    KerjaKerukStatusColorPipe,
    KerjaReklamasiStatusColorPipe,
    KerjaKerukDanReklamasiStatusColorPipe,
  ],
  imports: [SharedModule, SharedLayananModule, KerukRoutingModule],
  exports: [],
  providers: [],
})
export class KerukModule {}
