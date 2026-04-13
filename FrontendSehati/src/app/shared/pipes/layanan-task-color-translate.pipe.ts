import { Pipe, PipeTransform } from "@angular/core";
import { LayananType } from "@app/core/models/gen/layananType";

@Pipe({
  name: 'layananTaskColorTranslate',
  pure: true
})
export class LayananTaskColorTranslatePipe implements PipeTransform {
  transform(item: any, layananType?: number | string): string {
    if (item == null) return '';
    let translate = '';
    let type = layananType != null ? parseInt(layananType?.toString()) : null;

    let today = new Date();
    let inputDate = new Date(item);

    let diffTime = Math.abs(today.getTime() - inputDate.getTime());
    let diffDays = Math.ceil(diffTime / (1000 * 3600 * 24));

    if (type !== null) {
      switch (type) {
        // BA
        case LayananType.BaPembangunanTersus:
        case LayananType.BaPengembanganTersus:
        case LayananType.BaPengoperasianTersus:
        case LayananType.BaPenyesuaianTersus:
        case LayananType.BaPerpanjanganPengoperasianTersus:
        case LayananType.BaPerpanjanganPembangunanTersus:
        case LayananType.BaPerpanjanganPengembanganTersus:
        case LayananType.BaPembangunanTuks:
        case LayananType.BaPengembanganTuks:
        case LayananType.BaPengoperasianTuks:
        case LayananType.BaPenyesuaianTuks:
        case LayananType.BaPerpanjanganPengoperasianTuks:
        case LayananType.BaPerpanjanganPembangunanTuks:
        case LayananType.BaPerpanjanganPengembanganTuks:
        case LayananType.Siukak:
          translate = diffDays < 3
            ? ''
            : diffDays < 5
              ? `bg-color-yellow ${diffDays} hari`
              : `bg-color-red ${diffDays} hari`;
          break;

        // PERMIT
        case LayananType.PembangunanTersus:
        case LayananType.PengembanganTersus:
        case LayananType.PengoperasianTersus:
        case LayananType.PenyesuaianTersus:
        case LayananType.PerpanjanganPengoperasianTersus:
        case LayananType.PerpanjanganPembangunanTersus:
        case LayananType.PerpanjanganPengembanganTersus:
        case LayananType.PembangunanTuks:
        case LayananType.PengembanganTuks:
        case LayananType.PengoperasianTuks:
        case LayananType.PenyesuaianTuks:
        case LayananType.PerpanjanganPengoperasianTuks:
        case LayananType.PerpanjanganPembangunanTuks:
        case LayananType.PerpanjanganPengembanganTuks:
        case LayananType.Rso:
        case LayananType.PemanfaatanGarisPantai:
        case LayananType.Eblanko:
          translate = diffDays < 7
            ? ''
            : diffDays < 10
              ? `bg-color-yellow ${diffDays} hari`
              : `bg-color-red ${diffDays} hari`;
          break;
      }
    }

    if (type === null) {
      translate = diffDays < 2
        ? ''
        : diffDays < 3
          ? `bg-color-yellow ${diffDays} hari`
          : `bg-color-red ${diffDays} hari`;
    }

    return translate;
  }
}
