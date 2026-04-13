import { Pipe, PipeTransform } from '@angular/core';
import { DredgingPortType } from '@app/core/models/gen/dredgingPortType';

@Pipe({
  name: 'translateKerjaReklamasiLocationPortType',
  pure: true,
})
export class TranslateKerjaReklamasiLocationPortTypePipe implements PipeTransform {
  transform(item: DredgingPortType): string {
    if (!item) {
      return '-';
    }

    switch (item) {
      case DredgingPortType.Lainnya:
        return 'Lainnya';
      case DredgingPortType.InstansiPemerintah:
        return 'Instansi Pemerintah Pusat/Daerah';
      case DredgingPortType.Tersus:
        return 'Terminal Khusus (TERSUS)';
      case DredgingPortType.Tuks:
        return 'Terminal Untuk Kepentingan Sendiri (TUKS)';
      case DredgingPortType.BadanUsahaPelabuhan:
        return 'Badan Usaha Pelabuhan (BUP)';
      case DredgingPortType.PemegangIzinUsahaPertambangan:
        return 'Pemegang Izin Usaha Pertambangan';
    }
  }
}
