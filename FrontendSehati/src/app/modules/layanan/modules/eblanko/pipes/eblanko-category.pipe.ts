import { Pipe, PipeTransform } from '@angular/core';
import { EblankoCategory } from '@app/core/models/gen/eblankoCategory';

@Pipe({
  name: 'eblankoCategoryTranslate',
  pure: true,
})
export class EblankoCategoryTranslatePipe implements PipeTransform {
  private categoryTranslations = new Map<EblankoCategory, string>([
    [EblankoCategory.None, '-- None --'],
    [EblankoCategory.JasaAlat, 'Jasa Alat'],
    [EblankoCategory.JasaBarang, 'Jasa Barang'],
    [EblankoCategory.JasaBongkarMuat, 'Jasa Bongkar Muat 1%'],
    [EblankoCategory.JasaKapal, 'Jasa Kapal'],
    [EblankoCategory.JasaKenavigasianUangRambu, 'Jasa Kenavigasian Uang Rambu'],
    [EblankoCategory.JasaKenavigasianVesselTrafficService, 'Jasa Kenavigasian Vessel Traffic Service'],
    [EblankoCategory.JasaKepelabuhananLainnya, 'Jasa Kepelabuhan Lainnya'],
    [EblankoCategory.JasaKonsesi, 'Jasa Konsesi'],
    [EblankoCategory.JasaMasterKabel, 'Jasa Master Kabel'],
    [EblankoCategory.JasaPerkapalanDanKepelautan, 'Jasa Perkapalan dan Kepelautan'],
    [EblankoCategory.KontribusiPelayananJasaPemanduanDanPenundaanKapal, 'Kontribusi Pelayanan Jasa Pemanduan dan Penundaan Kapal'],
    [EblankoCategory.Global, 'Jasa Parkir'],
    [EblankoCategory.JasaPenggunaanPerairan, 'Jasa Penggunaan Perairan'],
  ]);

  transform(item: EblankoCategory): string {
    if (item == null) return 'Draft';

    const translations: string[] = [];

    this.categoryTranslations.forEach((translation, category) => {
      if ((item & category) > 0) {
        translations.push(translation);
      }
    });

    return translations.length > 0 ? translations.join(', ') : item == 0 ? '-- None --' : 'Draft';
  }
}
