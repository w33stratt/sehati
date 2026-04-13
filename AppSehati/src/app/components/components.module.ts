import { NgModule } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { ViewDataKBLIComponent } from './view-data-kbli/view-data-kbli.component';
import { ViewPengawasUPTComponent } from './view-pengawas-upt/view-pengawas-upt.component';
import { ViewLokasiKegiatanComponent } from './view-lokasi-kegiatan/view-lokasi-kegiatan.component';
import { ViewDataTeknisComponent } from './view-data-teknis/view-data-teknis.component';
import { ViewLokasiTersusComponent } from './view-lokasi-tersus/view-lokasi-tersus.component';
import { ViewCoordinateListComponent } from './view-coordinate-list/view-coordinate-list.component';
import { SharedModule } from '@app/shared/shared.module';
import { DasarPeninjauanComponent } from './dasar-peninjauan/dasar-peninjauan.component';
import { DataPerusahaanComponent } from './data-perusahaan/data-perusahaan.component';
import { PersonilPerusahaanComponent } from './personil-perusahaan/personil-perusahaan.component';
import { OssDescriptionComponent } from './data-oss/oss-description.component';
import { HasilEvaluasiComponent } from './hasil-evaluasi/hasil-evaluasi.component';
import { DokumenBeritaAcaraComponent } from './dokumen-berita-acara/dokumen-berita-acara.component';
import { DokumenPembangunanTersusComponent } from './dokumen-pembangunan-tersus/dokumen-pembangunan-tersus.component';
import { ChecklistFormComponent } from './checklist-form/checklist-form.component';
import { ReactiveFormsModule } from '@angular/forms';
import { DokumenTersusComponent } from './dokumen-tersus/dokumen-tersus.component';
import { TerminalKhususComponent } from './terminal-khusus/terminal-khusus.component';
import { ViewBatasLokasiTersusComponent } from './view-batas-lokasi-tersus/view-batas-lokasi-tersus.component';
import { DokumenTuksComponent } from './dokumen-tuks/dokumen-tuks.component';
import { TerminalKhususTuksComponent } from './terminal-khusus-tuks/terminal-khusus-tuks.component';
import { ViewBatasLokasiTuksComponent } from './view-batas-lokasi-tuks/view-batas-lokasi-tuks.component';
import { ViewLokasiTuksComponent } from './view-lokasi-tuks/view-lokasi-tuks.component';
import { ViewDataKBLITuksComponent } from './view-data-kbli-tuks/view-data-kbli-tuks.component';
import { ViewPengawasUPTTuksComponent } from './view-pengawas-upt-tuks/view-pengawas-upt-tuks.component';
import { ViewLokasiKegiatanTuksComponent } from './view-lokasi-kegiatan-tuks/view-lokasi-kegiatan-tuks.component';
import { ViewDataTeknisTuksComponent } from './view-data-teknis-tuks/view-data-teknis-tuks.component';
import { OssLegalDataComponent } from './oss-legal-data/oss-legal-data.component';
import { OssPersonInChargeComponent } from './oss-person-in-charge/oss-person-in-charge.component';
import { OssShareholderComponent } from './oss-shareholder/oss-shareholder.component';
import { SiukakExpertComponent } from './siukak-expert/siukak-expert.component';
import { PemanfaatanGarisPantaiDetailsComponent } from './pemanfaatan-garis-pantai-details/pemanfaatan-garis-pantai-details.component';

@NgModule({
  declarations: [
    ViewDataKBLIComponent,
    ViewPengawasUPTComponent, 
    ViewLokasiKegiatanComponent, 
    ViewDataTeknisComponent, 
    ViewLokasiKegiatanComponent, 
    ViewLokasiTersusComponent, 
    ViewCoordinateListComponent,
    DasarPeninjauanComponent, 
    DataPerusahaanComponent, 
    PersonilPerusahaanComponent, 
    HasilEvaluasiComponent, 
    DokumenBeritaAcaraComponent, 
    DokumenPembangunanTersusComponent, 
    OssDescriptionComponent,
    ChecklistFormComponent,
    DokumenTersusComponent, 
    TerminalKhususComponent,
    ViewBatasLokasiTersusComponent,
    DokumenTuksComponent,
    TerminalKhususTuksComponent,
    ViewBatasLokasiTuksComponent,
    ViewLokasiTuksComponent,
    ViewDataKBLITuksComponent,
    ViewPengawasUPTTuksComponent,
    ViewLokasiKegiatanTuksComponent,
    ViewDataTeknisTuksComponent,
    OssLegalDataComponent,
    OssPersonInChargeComponent,
    OssShareholderComponent,
    SiukakExpertComponent,
    PemanfaatanGarisPantaiDetailsComponent,

  ],
  
  imports: [
    CommonModule, 
    IonicModule, 
    SharedModule,
    ReactiveFormsModule],
  exports: [
    ViewDataKBLIComponent, 
    ViewPengawasUPTComponent, 
    ViewLokasiKegiatanComponent, 
    ViewDataTeknisComponent, 
    ViewLokasiKegiatanComponent, 
    ViewLokasiTersusComponent, 
    ViewCoordinateListComponent,
    DasarPeninjauanComponent, 
    DataPerusahaanComponent, 
    PersonilPerusahaanComponent,
    HasilEvaluasiComponent, 
    DokumenBeritaAcaraComponent, 
    DokumenPembangunanTersusComponent, 
    OssDescriptionComponent,
    ChecklistFormComponent,
    DokumenTersusComponent, 
    TerminalKhususComponent,
    ViewBatasLokasiTersusComponent,
    DokumenTuksComponent,
    TerminalKhususTuksComponent,
    ViewBatasLokasiTuksComponent,
    ViewLokasiTuksComponent,
    ViewDataKBLITuksComponent,
    ViewPengawasUPTTuksComponent,
    ViewLokasiKegiatanTuksComponent,
    ViewDataTeknisTuksComponent,
    OssLegalDataComponent,
    OssPersonInChargeComponent,
    OssShareholderComponent,
    SiukakExpertComponent,
    PemanfaatanGarisPantaiDetailsComponent,
  ] // Export so other modules can use it
})
export class ComponentsModule { }
