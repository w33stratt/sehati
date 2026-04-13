import { Pipe, PipeTransform } from "@angular/core";
import { LayananType } from "@app/core/models/gen/layananType";
import { BeritaAcaraPembangunanTersusStatusTranslatePipe } from "../modules/tersus/pipes/ba-pembangunan-tersus-status-translate.pipe";
import { BeritaAcaraPengoperasianTersusStatusTranslatePipe } from "../modules/tersus/pipes/ba-pengoperasian-tersus-status-translate.pipe";
import { BeritaAcaraPengembanganTersusStatusTranslatePipe } from "../modules/tersus/pipes/ba-pengembangan-tersus-status-translate.pipe";
import { BeritaAcaraPenyesuaianTersusStatusTranslatePipe } from "../modules/tersus/pipes/ba-penyesuaian-tersus-status-translate.pipe";
import { BeritaAcaraPerpanjanganPembangunanTersusStatusTranslatePipe } from "../modules/tersus/pipes/ba-perpanjangan-pembangunan-tersus-status-translate.pipe";
import { BeritaAcaraPerpanjanganPengoperasianTersusStatusTranslatePipe } from "../modules/tersus/pipes/ba-perpanjangan-pengoperasian-tersus-status-translate.pipe";
import { BeritaAcaraPerpanjanganPengembanganTersusStatusTranslatePipe } from "../modules/tersus/pipes/ba-perpanjangan-pengembangan-tersus-status-translate.pipe";
import { BeritaAcaraPembangunanTuksStatusTranslatePipe } from "../modules/tuks/pipes/ba-pembangunan-tuks-status-translate.pipe";
import { BeritaAcaraPengembanganTuksStatusTranslatePipe } from "../modules/tuks/pipes/ba-pengembangan-tuks-status-translate.pipe";
import { BeritaAcaraPengoperasianTuksStatusTranslatePipe } from "../modules/tuks/pipes/ba-pengoperasian-tuks-status-translate.pipe";
import { BeritaAcaraPenyesuaianTuksStatusTranslatePipe } from "../modules/tuks/pipes/ba-penyesuaian-tuks-status-translate.pipe";
import { BeritaAcaraPerpanjanganPembangunanTuksStatusTranslatePipe } from "../modules/tuks/pipes/ba-perpanjangan-pembangunan-tuks-status-translate.pipe";
import { BeritaAcaraPerpanjanganPengembanganTuksStatusTranslatePipe } from "../modules/tuks/pipes/ba-perpanjangan-pengembangan-tuks-status-translate.pipe";
import { BeritaAcaraPerpanjanganPengoperasianTuksStatusTranslatePipe } from "../modules/tuks/pipes/ba-perpanjangan-pengoperasian-tuks-status-translate.pipe";
import { PembangunanTersusStatusTranslatePipe } from "../modules/tersus/pipes/pembangunan-tersus-status-translate.pipe";
import { PengembanganTersusStatusTranslatePipe } from "../modules/tersus/pipes/pengembangan-tersus-status-translate.pipe";
import { PengoperasianTersusStatusTranslatePipe } from "../modules/tersus/pipes/pengoperasian-tersus-status-translate.pipe";
import { PenyesuaianTersusStatusTranslatePipe } from "../modules/tersus/pipes/penyesuaian-tersus-status-translate.pipe";
import { PerpanjanganPembangunanTersusStatusTranslatePipe } from "../modules/tersus/pipes/perpanjangan-pembangunan-tersus-status-translate.pipe";
import { PerpanjanganPengembanganTersusStatusTranslatePipe } from "../modules/tersus/pipes/perpanjangan-pengembangan-tersus-status-translate.pipe";
import { PerpanjanganPengoperasianTersusStatusTranslatePipe } from "../modules/tersus/pipes/perpanjangan-pengoperasian-tersus-status-translate.pipe";
import { PembangunanTuksStatusTranslatePipe } from "../modules/tuks/pipes/pembangunan-tuks-status-translate.pipe";
import { PengembanganTuksStatusTranslatePipe } from "../modules/tuks/pipes/pengembangan-tuks-status-translate.pipe";
import { PengoperasianTuksStatusTranslatePipe } from "../modules/tuks/pipes/pengoperasian-tuks-status-translate.pipe";
import { PenyesuaianTuksStatusTranslatePipe } from "../modules/tuks/pipes/penyesuaian-tuks-status-translate.pipe";
import { PerpanjanganPembangunanTuksStatusTranslatePipe } from "../modules/tuks/pipes/perpanjangan-pembangunan-tuks-status-translate.pipe";
import { PerpanjanganPengembanganTuksStatusTranslatePipe } from "../modules/tuks/pipes/perpanjangan-pengembangan-tuks-status-translate.pipe";
import { PerpanjanganPengoperasianTuksStatusTranslatePipe } from "../modules/tuks/pipes/perpanjangan-pengoperasian-tuks-status-translate.pipe";
import { RsoStatusTranslatePipe } from "../modules/rso/pipes/rso-status-translate.pipe";
import { PemanfaatanGarisPantaiStatusTranslatePipe } from "../modules/garis-pantai/pipes/pemanfaatan-garis-pantai-status-translate.pipe";
import { TranslateSiukakStatusPipe } from "../modules/siukak/pipes/translate-siukak-status.pipe";
import { TranslateKerjaKerukStatusPipe } from "../modules/keruk/pipes/kerja-keruk/translate-kerja-keruk-status.pipe";
import { TranslateKerjaReklamasiStatusPipe } from "../modules/keruk/pipes/kerja-reklamasi/translate-kerja-reklamasi-status.pipe";
import { TranslateKerukDanReklamasiStatusPipe } from "../modules/keruk/pipes/keruk-dan-reklamasi/translate-keruk-dan-reklamasi-status.pipe";
import { TranslatePembangunanPerairanStatusPipe } from "../modules/pba/pipes/translate-pembangunan-perairan-status.pipe";
import { TranslatePembongkaranInstalasiPerairanStatusPipe } from "../modules/pba/pipes/translate-membongkar-bangunan-status.pipe";
import { TranslatePemanfaatanPerairanStatusPipe } from "../modules/pba/pipes/translate-pemanfaatan-instalasi-perairan-status.pipe";
import { TranslateSalvageStatusPipe } from "../modules/pba/pipes/translate-salvage-status.pipe";
import { TranslateSuttStatusPipe } from "../modules/pba/pipes/translate-sutt-status.pipe";

@Pipe({
  name: 'layananTaskAllStatusTranslate',
  pure: true
})
export class LayananTaskAllStatusTranslatePipe implements PipeTransform {
  transform(item: string, layananType: number | string): string {
    if (item == null)
      return '';

    let translate = '';

    let itemNumber = parseInt(item?.toString());
    let layananTypeNumber = parseInt(layananType?.toString());

    switch (layananTypeNumber) {
      case LayananType.BaPembangunanTersus:
        translate = new BeritaAcaraPembangunanTersusStatusTranslatePipe().transform(itemNumber);
        break;
      case LayananType.BaPengoperasianTersus:
        translate = new BeritaAcaraPengoperasianTersusStatusTranslatePipe().transform(itemNumber);
        break;
      case LayananType.BaPengembanganTersus:
        translate = new BeritaAcaraPengembanganTersusStatusTranslatePipe().transform(itemNumber);
        break;
      case LayananType.BaPenyesuaianTersus:
        translate = new BeritaAcaraPenyesuaianTersusStatusTranslatePipe().transform(itemNumber);
        break;
      case LayananType.BaPerpanjanganPembangunanTersus:
        translate = new BeritaAcaraPerpanjanganPembangunanTersusStatusTranslatePipe().transform(itemNumber);
        break;
      case LayananType.BaPerpanjanganPengoperasianTersus:
        translate = new BeritaAcaraPerpanjanganPengoperasianTersusStatusTranslatePipe().transform(itemNumber);
        break;
      case LayananType.BaPerpanjanganPengembanganTersus:
        translate = new BeritaAcaraPerpanjanganPengembanganTersusStatusTranslatePipe().transform(itemNumber);
        break;
      case LayananType.BaPembangunanTuks:
        translate = new BeritaAcaraPembangunanTuksStatusTranslatePipe().transform(itemNumber);
        break;
      case LayananType.BaPengoperasianTuks:
        translate = new BeritaAcaraPengoperasianTuksStatusTranslatePipe().transform(itemNumber);
        break;
      case LayananType.BaPengembanganTuks:
        translate = new BeritaAcaraPengembanganTuksStatusTranslatePipe().transform(itemNumber);
        break;
      case LayananType.BaPenyesuaianTuks:
        translate = new BeritaAcaraPenyesuaianTuksStatusTranslatePipe().transform(itemNumber);
        break;
      case LayananType.BaPerpanjanganPembangunanTuks:
        translate = new BeritaAcaraPerpanjanganPembangunanTuksStatusTranslatePipe().transform(itemNumber);
        break;
      case LayananType.BaPerpanjanganPengoperasianTuks:
        translate = new BeritaAcaraPerpanjanganPengoperasianTuksStatusTranslatePipe().transform(itemNumber);
        break;
      case LayananType.BaPerpanjanganPengembanganTuks:
        translate = new BeritaAcaraPerpanjanganPengembanganTuksStatusTranslatePipe().transform(itemNumber);
        break;
      case LayananType.PembangunanTersus:
        translate = new PembangunanTersusStatusTranslatePipe().transform(itemNumber);
        break;
      case LayananType.PengembanganTersus:
        translate = new PengembanganTersusStatusTranslatePipe().transform(itemNumber);
        break;
      case LayananType.PengoperasianTersus:
        translate = new PengoperasianTersusStatusTranslatePipe().transform(itemNumber);
        break;
      case LayananType.PenyesuaianTersus:
        translate = new PenyesuaianTersusStatusTranslatePipe().transform(itemNumber);
        break;
      case LayananType.PerpanjanganPembangunanTersus:
        translate = new PerpanjanganPembangunanTersusStatusTranslatePipe().transform(itemNumber);
        break;
      case LayananType.PerpanjanganPengembanganTersus:
        translate = new PerpanjanganPengembanganTersusStatusTranslatePipe().transform(itemNumber);
        break;
      case LayananType.PerpanjanganPengoperasianTersus:
        translate = new PerpanjanganPengoperasianTersusStatusTranslatePipe().transform(itemNumber);
        break;
      case LayananType.PembangunanTuks:
        translate = new PembangunanTuksStatusTranslatePipe().transform(itemNumber);
        break;
      case LayananType.PengembanganTuks:
        translate = new PengembanganTuksStatusTranslatePipe().transform(itemNumber);
        break;
      case LayananType.PengoperasianTuks:
        translate = new PengoperasianTuksStatusTranslatePipe().transform(itemNumber);
        break;
      case LayananType.PenyesuaianTuks:
        translate = new PenyesuaianTuksStatusTranslatePipe().transform(itemNumber);
        break;
      case LayananType.PerpanjanganPembangunanTuks:
        translate = new PerpanjanganPembangunanTuksStatusTranslatePipe().transform(itemNumber);
        break;
      case LayananType.PerpanjanganPengembanganTuks:
        translate = new PerpanjanganPengembanganTuksStatusTranslatePipe().transform(itemNumber);
        break;
      case LayananType.PerpanjanganPengoperasianTuks:
        translate = new PerpanjanganPengoperasianTuksStatusTranslatePipe().transform(itemNumber);
        break;
      case LayananType.Rso:
        translate = new RsoStatusTranslatePipe().transform(itemNumber);
        break;
      case LayananType.PemanfaatanGarisPantai:
        translate = new PemanfaatanGarisPantaiStatusTranslatePipe().transform(itemNumber);
        break;
      case LayananType.Siukak:
        translate = new TranslateSiukakStatusPipe().transform(itemNumber);
        break;

      // KERUK
      case LayananType.KerjaKeruk:
        translate = new TranslateKerjaKerukStatusPipe().transform(itemNumber);
        break;
      case LayananType.KerjaReklamasi:
        translate = new TranslateKerjaReklamasiStatusPipe().transform(itemNumber);
        break;
      case LayananType.KerjaKerukReklamasi:
        translate = new TranslateKerukDanReklamasiStatusPipe().transform(itemNumber);
        break;
      case LayananType.PerpanjanganKerjaKeruk:
        translate = new TranslateKerjaKerukStatusPipe().transform(itemNumber);
        break;
      case LayananType.PerpanjanganKerjaReklamasi:
        translate = new TranslateKerjaReklamasiStatusPipe().transform(itemNumber);
        break;
      case LayananType.PerpanjanganKerjaKerukReklamasi:
        translate = new TranslateKerukDanReklamasiStatusPipe().transform(itemNumber);
        break;

      // PBA
      case LayananType.PembangunanInstalasiPerairan:
        translate = new TranslatePembangunanPerairanStatusPipe().transform(itemNumber);
        break;
      case LayananType.PembongkaranInstalasiPerairan:
        translate = new TranslatePembongkaranInstalasiPerairanStatusPipe().transform(itemNumber);
        break;
      case LayananType.PemanfaatanInstalasiPerairan:
        translate = new TranslatePemanfaatanPerairanStatusPipe().transform(itemNumber);
        break;
      case LayananType.Salvage:
        translate = new TranslateSalvageStatusPipe().transform(itemNumber);
        break;
      case LayananType.Sutt:
        translate = new TranslateSuttStatusPipe().transform(itemNumber);
        break;
    }

    return translate;
  }
}
