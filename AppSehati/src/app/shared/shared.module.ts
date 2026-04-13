import { IonicModule } from '@ionic/angular';
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { GetRegionNamePipe } from './pipes/get-region-name.pipe';
import { OssDescriptionComponent } from '../components/data-oss/oss-description.component';
import { PembangunanTersusStatusTranslatePipe } from './pipes/pembangunan-tersus-status-translate.pipe';
import { FormatCoordinateDmsPipe } from './pipes/format-coordinate-dms.pipe';
import { PengembanganTersusStatusTranslatePipe } from './pipes/pengembangan-tersus-status-translate.pipe';
import { PengoperasianTersusStatusTranslatePipe } from './pipes/pengoperasian-tersus-status-translate.pipe';
import { PenyesuaianTersusStatusTranslatePipe } from './pipes/penyesuaian-tersus-status-translate.pipe';
import { BeritaAcaraPembangunanTersusStatusTranslatePipe } from './pipes/ba-pembangunan-tersus-status-translate.pipe';
import { PembangunanTersusStatusColorPipe } from './pipes/pembangunan-tersus-status-color.pipe';
import { PengembanganTersusStatusColorPipe } from './pipes/pengembangan-tersus-status-color.pipe';
import { PengoperasianTersusStatusColorPipe } from './pipes/pengoperasian-tersus-status-color.pipe';
import { PenyesuaianTersusStatusColorPipe } from './pipes/penyesuaian-tersus-status-color.pipe';
import { BeritaAcaraPembangunanTersusStatusColorPipe } from './pipes/ba-pembangunan-tersus-status-color.pipe';
import { BeritaAcaraPengembanganTersusStatusTranslatePipe } from './pipes/ba-pengembangan-tersus-status-translate.pipe';
import { BeritaAcaraPengoperasianTersusStatusTranslatePipe } from './pipes/ba-pengoperasian-tersus-status-translate.pipe';
import { BeritaAcaraPenyesuaianTersusStatusTranslatePipe } from './pipes/ba-penyesuaian-tersus-status-translate.pipe';
import { BeritaAcaraPerpanjanganPembangunanTersusStatusTranslatePipe } from './pipes/ba-perpanjangan-pembangunan-tersus-status-translate.pipe';
import { PerpanjanganPembangunanTersusStatusTranslatePipe } from './pipes/perpanjangan-pembangunan-tersus-status-translate.pipe';
import { BeritaAcaraPerpanjanganPengembanganTersusStatusTranslatePipe } from './pipes/ba-perpanjangan-pengembangan-tersus-status-translate.pipe';
import { PerpanjanganPengembanganTersusStatusTranslatePipe } from './pipes/perpanjangan-pengembangan-tersus-status-translate.pipe';
import { BeritaAcaraPerpanjanganPengoperasianTersusStatusTranslatePipe } from './pipes/ba-perpanjangan-pengoperasian-tersus-status-translate.pipe';
import { PerpanjanganPengoperasianTersusStatusTranslatePipe } from './pipes/perpanjangan-pengoperasian-tersus-status-translate.pipe';
import { BeritaAcaraPengembanganTersusStatusColorPipe } from './pipes/ba-pengembangan-tersus-status-color.pipe';
import { BeritaAcaraPengoperasianTersusStatusColorPipe } from './pipes/ba-pengoperasian-tersus-status-color.pipe';
import { BeritaAcaraPenyesuaianTersusStatusColorPipe } from './pipes/ba-penyesuaian-tersus-status-color.pipe';
import { BeritaAcaraPerpanjanganPembangunanTersusStatusColorPipe } from './pipes/ba-perpanjangan-pembangunan-tersus-status-color.pipe';
import { PerpanjanganPembangunanTersusStatusColorPipe } from './pipes/perpanjangan-pembangunan-tersus-status-color.pipe';
import { BeritaAcaraPerpanjanganPengembanganTersusStatusColorPipe } from './pipes/ba-perpanjangan-pengembangan-tersus-status-color.pipe';
import { PerpanjanganPengembanganTersusStatusColorPipe } from './pipes/perpanjangan-pengembangan-tersus-status-color.pipe';
import { BeritaAcaraPerpanjanganPengoperasianTersusStatusColorPipe } from './pipes/ba-perpanjangan-pengoperasian-tersus-status-color.pipe';
import { PerpanjanganPengoperasianTersusStatusColorPipe } from './pipes/perpanjangan-pengoperasian-tersus-status-color.pipe';
import { BeritaAcaraPembangunanTuksStatusTranslatePipe } from './pipes/ba-pembangunan-tuks-status-translate.pipe';
import { BeritaAcaraPengoperasianTuksStatusTranslatePipe } from './pipes/ba-pengoperasian-tuks-status-translate.pipe';
import { BeritaAcaraPengembanganTuksStatusTranslatePipe } from './pipes/ba-pengembangan-tuks-status-translate.pipe';
import { BeritaAcaraPerpanjanganPengoperasianTuksStatusTranslatePipe } from './pipes/ba-perpanjangan-pengoperasian-tuks-status-translate.pipe';
import { BeritaAcaraPerpanjanganPengembanganTuksStatusTranslatePipe } from './pipes/ba-perpanjangan-pengembangan-tuks-status-translate.pipe';
import { BeritaAcaraPenyesuaianTuksStatusTranslatePipe } from './pipes/ba-penyesuaian-tuks-status-translate.pipe';
import { PembangunanTuksStatusTranslatePipe } from './pipes/pembangunan-tuks-status-translate.pipe';
import { PengembanganTuksStatusTranslatePipe } from './pipes/pengembangan-tuks-status-translate.pipe';
import { PengoperasianTuksStatusTranslatePipe } from './pipes/pengoperasian-tuks-status-translate.pipe';
import { PerpanjanganPengembanganTuksStatusTranslatePipe } from './pipes/perpanjangan-pengembangan-tuks-status-translate.pipe';
import { PenyesuaianTuksStatusTranslatePipe } from './pipes/penyesuaian-tuks-status-translate.pipe';
import { BeritaAcaraPembangunanTuksStatusColorPipe } from './pipes/ba-pembangunan-tuks-status-color.pipe';
import { BeritaAcaraPengoperasianTuksStatusColorPipe } from './pipes/ba-pengoperasian-tuks-status-color.pipe';
import { BeritaAcaraPengembanganTuksStatusColorPipe } from './pipes/ba-pengembangan-tuks-status-color.pipe';
import { BeritaAcaraPerpanjanganPengoperasianTuksStatusColorPipe } from './pipes/ba-perpanjangan-pengoperasian-tuks-status-color.pipe';
import { BeritaAcaraPerpanjanganPengembanganTuksStatusColorPipe } from './pipes/ba-perpanjangan-pengembangan-tuks-status-color.pipe';
import { BeritaAcaraPenyesuaianTuksStatusColorPipe } from './pipes/ba-penyesuaian-tuks-status-color.pipe';
import { PembangunanTuksStatusColorPipe } from './pipes/pembangunan-tuks-status-color.pipe';
import { PengembanganTuksStatusColorPipe } from './pipes/pengembangan-tuks-status-color.pipe';
import { PengoperasianTuksStatusColorPipe } from './pipes/pengoperasian-tuks-status-color.pipe';
import { PerpanjanganPengembanganTuksStatusColorPipe } from './pipes/perpanjangan-pengembangan-tuks-status-color.pipe';
import { PenyesuaianTuksStatusColorPipe } from './pipes/penyesuaian-tuks-status-color.pipe';

import { TranslateLayananTypePipe } from './pipes/translate-layanan-type.pipe';
import { PerpanjanganPengoperasianTuksStatusTranslatePipe } from './pipes/perpanjangan-pengoperasian-tuks-status-translate.pipe';
import { PerpanjanganPengoperasianTuksStatusColorPipe } from './pipes/perpanjangan-pengoperasian-tuks-status-color.pipe';
import { BeritaAcaraPerpanjanganPembangunanTuksStatusTranslatePipe } from './pipes/ba-perpanjangan-pembangunan-tuks-status-translate.pipe';
import { BeritaAcaraPerpanjanganPembangunanTuksStatusColorPipe } from './pipes/ba-perpanjangan-pembangunan-tuks-status-color.pipe';
import { PerpanjanganPembangunanTuksStatusTranslatePipe } from './pipes/perpanjangan-pembangunan-tuks-status-translate.pipe';
import { PerpanjanganPembangunanTuksStatusColorPipe } from './pipes/perpanjangan-pembangunan-tuks-status-color.pipe';
import { TranslateSiukakStatusPipe } from './pipes/translate-siukak-status.pipe';
import { TranslateSiukakDocumentTypePipe } from './pipes/translate-siukak-document-type.pipe';
import { SiukakStatusColorPipe } from './pipes/siukak-status-color.pipe';
import { TranslateSiukakExpertTypePipe } from './pipes/translate-siukak-expert-type.pipe';
import { PemanfaatanGarisPantaiCategoryTranslatePipe } from './pipes/pemanfaatan-garis-pantai-status-category.pipe';
import { PemanfaatanGarisPantaiStatusColorPipe } from './pipes/pemanfaatan-garis-pantai-status-color.pipe';
import { PemanfaatanGarisPantaiStatusTranslatePipe } from './pipes/pemanfaatan-garis-pantai-status-translate.pipe';
import { RsoStatusTranslatePipe } from './pipes/rso-status-translate.pipe';
import { RsoStatusColorPipe } from './pipes/rso-status-color.pipe';
import { RsoCategoryTranslatePipe } from './pipes/rso-category.pipe';
import { TranslateSalvageStatusPipe } from './pipes/translate-salvage-status.pipe';
import { TranslatePembangunanPerairanStatusPipe } from './pipes/translate-pembangunan-perairan-status.pipe';
import { TranslateKerukDanReklamasiStatusPipe } from './pipes/translate-keruk-dan-reklamasi-status.pipe';
import { TranslateKerjaKerukStatusPipe } from './pipes/translate-kerja-keruk-status.pipe';
import { TranslateKerjaKerukPortTypePipe } from './pipes/translate-kerja-keruk-port-type.pipe';
import { TranslateKerjaKerukPermitTypePipe } from './pipes/translate-kerja-keruk-permit-type.pipe';
import { TranslateKerjaKerukDumpingLocationTypePipe } from './pipes/translate-kerja-keruk-dumping-location-type.pipe';
import { TranslateKerjaKerukLocationTypePipe } from './pipes/translate-kerja-keruk-location-type.pipe';
import { TranslateKerjaReklamasiStatusPipe } from './pipes/translate-kerja-reklamasi-status.pipe';
import { TranslatePembongkaranInstalasiPerairanStatusPipe } from './pipes/translate-membongkar-bangunan-status.pipe';
import { TranslatePemanfaatanPerairanStatusPipe } from './pipes/translate-pemanfaatan-instalasi-perairan-status.pipe';
import { TranslateSuttStatusPipe } from './pipes/translate-sutt-status.pipe';

@NgModule({
  imports: [
    IonicModule,
    CommonModule,
    FormsModule,
  ],
  declarations: [

    // Pipes
    GetRegionNamePipe,
    PembangunanTersusStatusTranslatePipe,
    //pipes
    FormatCoordinateDmsPipe,
    PengembanganTersusStatusTranslatePipe,
    PengoperasianTersusStatusTranslatePipe,
    PenyesuaianTersusStatusTranslatePipe,
    BeritaAcaraPembangunanTersusStatusTranslatePipe,
    PembangunanTersusStatusColorPipe,
    PengembanganTersusStatusColorPipe,
    PengoperasianTersusStatusColorPipe,
    PenyesuaianTersusStatusColorPipe,
    BeritaAcaraPembangunanTersusStatusColorPipe,

    BeritaAcaraPengembanganTersusStatusTranslatePipe,
    BeritaAcaraPengoperasianTersusStatusTranslatePipe,
    BeritaAcaraPenyesuaianTersusStatusTranslatePipe,
    BeritaAcaraPerpanjanganPembangunanTersusStatusTranslatePipe,
    PerpanjanganPembangunanTersusStatusTranslatePipe,
    BeritaAcaraPerpanjanganPengembanganTersusStatusTranslatePipe,
    PerpanjanganPengembanganTersusStatusTranslatePipe,
    BeritaAcaraPerpanjanganPengoperasianTersusStatusTranslatePipe,
    PerpanjanganPengoperasianTersusStatusTranslatePipe,
    BeritaAcaraPengembanganTersusStatusColorPipe,
    BeritaAcaraPengoperasianTersusStatusColorPipe,
    BeritaAcaraPenyesuaianTersusStatusColorPipe,
    BeritaAcaraPerpanjanganPembangunanTersusStatusColorPipe,
    PerpanjanganPembangunanTersusStatusColorPipe,
    BeritaAcaraPerpanjanganPengembanganTersusStatusColorPipe,
    PerpanjanganPengembanganTersusStatusColorPipe,
    BeritaAcaraPerpanjanganPengoperasianTersusStatusColorPipe,
    PerpanjanganPengoperasianTersusStatusColorPipe,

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
    PerpanjanganPengembanganTuksStatusTranslatePipe,
    PenyesuaianTuksStatusTranslatePipe,

    BeritaAcaraPembangunanTuksStatusColorPipe,
    BeritaAcaraPengoperasianTuksStatusColorPipe,
    BeritaAcaraPengembanganTuksStatusColorPipe,
    BeritaAcaraPerpanjanganPengoperasianTuksStatusColorPipe,
    BeritaAcaraPerpanjanganPengembanganTuksStatusColorPipe,
    BeritaAcaraPenyesuaianTuksStatusColorPipe,

    PembangunanTuksStatusColorPipe,
    PengembanganTuksStatusColorPipe,
    PengoperasianTuksStatusColorPipe,
    PerpanjanganPengoperasianTuksStatusColorPipe,
    PerpanjanganPengembanganTuksStatusColorPipe,
    PenyesuaianTuksStatusColorPipe,
    TranslateLayananTypePipe,
    PerpanjanganPengoperasianTuksStatusTranslatePipe,
    BeritaAcaraPerpanjanganPembangunanTuksStatusColorPipe,
    PerpanjanganPembangunanTuksStatusTranslatePipe,
    PerpanjanganPembangunanTuksStatusColorPipe,

    //Siukak pipes
    TranslateSiukakStatusPipe,
    TranslateSiukakDocumentTypePipe,
    SiukakStatusColorPipe,
    TranslateSiukakExpertTypePipe,

    // garis-pantai pipes
    PemanfaatanGarisPantaiCategoryTranslatePipe,
    PemanfaatanGarisPantaiStatusColorPipe,
    PemanfaatanGarisPantaiStatusTranslatePipe,

    //rso
    RsoStatusTranslatePipe,
    RsoCategoryTranslatePipe,
    RsoStatusColorPipe,

    //PBA
    TranslateSalvageStatusPipe,
    TranslatePembangunanPerairanStatusPipe,
    TranslateSuttStatusPipe,
    TranslatePemanfaatanPerairanStatusPipe,
    TranslatePembongkaranInstalasiPerairanStatusPipe,
    TranslateKerukDanReklamasiStatusPipe,
    TranslateKerjaKerukStatusPipe,
    TranslateKerjaKerukPortTypePipe,
    TranslateKerjaKerukPermitTypePipe,
    TranslateKerjaKerukDumpingLocationTypePipe,
    TranslateKerjaKerukLocationTypePipe,
    TranslateKerjaReklamasiStatusPipe,
    TranslatePembongkaranInstalasiPerairanStatusPipe,
    TranslatePemanfaatanPerairanStatusPipe,
    TranslateSuttStatusPipe,
  ],
  exports: [
    IonicModule,
    CommonModule,
    FormsModule,

    // Pipes
    GetRegionNamePipe,
    PembangunanTersusStatusTranslatePipe,
    //pipes
    FormatCoordinateDmsPipe,
    PengembanganTersusStatusTranslatePipe,
    PengoperasianTersusStatusTranslatePipe,
    PenyesuaianTersusStatusTranslatePipe,
    BeritaAcaraPembangunanTersusStatusTranslatePipe,
    PembangunanTersusStatusColorPipe,
    PengembanganTersusStatusColorPipe,
    PengoperasianTersusStatusColorPipe,
    PenyesuaianTersusStatusColorPipe,
    BeritaAcaraPembangunanTersusStatusColorPipe,

    BeritaAcaraPengembanganTersusStatusTranslatePipe,
    BeritaAcaraPengoperasianTersusStatusTranslatePipe,
    BeritaAcaraPenyesuaianTersusStatusTranslatePipe,
    BeritaAcaraPerpanjanganPembangunanTersusStatusTranslatePipe,
    PerpanjanganPembangunanTersusStatusTranslatePipe,
    BeritaAcaraPerpanjanganPengembanganTersusStatusTranslatePipe,
    PerpanjanganPengembanganTersusStatusTranslatePipe,
    BeritaAcaraPerpanjanganPengoperasianTersusStatusTranslatePipe,
    PerpanjanganPengoperasianTersusStatusTranslatePipe,
    BeritaAcaraPengembanganTersusStatusColorPipe,
    BeritaAcaraPengoperasianTersusStatusColorPipe,
    BeritaAcaraPenyesuaianTersusStatusColorPipe,
    BeritaAcaraPerpanjanganPembangunanTersusStatusColorPipe,
    PerpanjanganPembangunanTersusStatusColorPipe,
    BeritaAcaraPerpanjanganPengembanganTersusStatusColorPipe,
    PerpanjanganPengembanganTersusStatusColorPipe,
    BeritaAcaraPerpanjanganPengoperasianTersusStatusColorPipe,
    PerpanjanganPengoperasianTersusStatusColorPipe,

    BeritaAcaraPembangunanTuksStatusTranslatePipe,
    BeritaAcaraPengoperasianTuksStatusTranslatePipe,
    BeritaAcaraPengembanganTuksStatusTranslatePipe,
    BeritaAcaraPerpanjanganPengoperasianTuksStatusTranslatePipe,
    BeritaAcaraPerpanjanganPengembanganTuksStatusTranslatePipe,
    BeritaAcaraPenyesuaianTuksStatusTranslatePipe,

    PembangunanTuksStatusTranslatePipe,
    PengembanganTuksStatusTranslatePipe,
    PengoperasianTuksStatusTranslatePipe,
    PerpanjanganPengembanganTuksStatusTranslatePipe,
    PenyesuaianTuksStatusTranslatePipe,

    BeritaAcaraPembangunanTuksStatusColorPipe,
    BeritaAcaraPengoperasianTuksStatusColorPipe,
    BeritaAcaraPengembanganTuksStatusColorPipe,
    BeritaAcaraPerpanjanganPengoperasianTuksStatusColorPipe,
    BeritaAcaraPerpanjanganPengembanganTuksStatusColorPipe,
    BeritaAcaraPenyesuaianTuksStatusColorPipe,

    PembangunanTuksStatusColorPipe,
    PengembanganTuksStatusColorPipe,
    PengoperasianTuksStatusColorPipe,
    PerpanjanganPengembanganTuksStatusColorPipe,
    PenyesuaianTuksStatusColorPipe,
    TranslateLayananTypePipe,
    PerpanjanganPengoperasianTuksStatusColorPipe,
    PerpanjanganPengoperasianTuksStatusTranslatePipe,
    BeritaAcaraPerpanjanganPembangunanTuksStatusTranslatePipe,
    BeritaAcaraPerpanjanganPembangunanTuksStatusColorPipe,
    PerpanjanganPembangunanTuksStatusTranslatePipe,
    PerpanjanganPembangunanTuksStatusColorPipe,

    //Siukak pipes
    TranslateSiukakStatusPipe,
    TranslateSiukakDocumentTypePipe,
    SiukakStatusColorPipe,
    TranslateSiukakExpertTypePipe,

    // garis-pantai pipes
    PemanfaatanGarisPantaiCategoryTranslatePipe,
    PemanfaatanGarisPantaiStatusColorPipe,
    PemanfaatanGarisPantaiStatusTranslatePipe,

    //rso
    RsoStatusTranslatePipe,
    RsoCategoryTranslatePipe,
    RsoStatusColorPipe,

    //PBA
    TranslateSalvageStatusPipe,
    TranslatePembangunanPerairanStatusPipe,
    TranslateSuttStatusPipe,
    TranslatePemanfaatanPerairanStatusPipe,
    TranslatePembongkaranInstalasiPerairanStatusPipe,
    TranslateKerukDanReklamasiStatusPipe,
    TranslateKerjaKerukStatusPipe,
    TranslateKerjaKerukPortTypePipe,
    TranslateKerjaKerukPermitTypePipe,
    TranslateKerjaKerukDumpingLocationTypePipe,
    TranslateKerjaKerukLocationTypePipe,
    TranslateKerjaReklamasiStatusPipe,
    TranslatePembongkaranInstalasiPerairanStatusPipe,
    TranslatePemanfaatanPerairanStatusPipe,
    TranslateSuttStatusPipe,
  ]
})
export class SharedModule { }
