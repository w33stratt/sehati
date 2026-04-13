import { Pipe, PipeTransform } from '@angular/core';
import { LayananType } from '@app/core/models/gen/layananType';

@Pipe({
  name: 'translateLayananType',
  pure: true,
})
export class TranslateLayananTypePipe implements PipeTransform {
  transform(layananType: number | string): string {
    let translate = '';
    let item = parseInt(layananType?.toString());

    switch (item) {
      case LayananType.BaPembangunanTersus:
        translate = 'Berita Acara Pembangunan Tersus';
        break;
      case LayananType.PembangunanTersus:
        translate = 'Pembangunan Tersus';
        break;
      case LayananType.BaPengembanganTersus:
        translate = 'Berita Acara Pengembangan Tersus';
        break;
      case LayananType.PengembanganTersus:
        translate = 'Pengembangan Tersus';
        break;
      case LayananType.BaPengoperasianTersus:
        translate = 'Berita Acara Pengoperasian Tersus';
        break;
      case LayananType.PengoperasianTersus:
        translate = 'Pengoperasian Tersus';
        break;
      case LayananType.BaPenyesuaianTersus:
        translate = 'Berita Acara Penyesuaian Tersus';
        break;
      case LayananType.PenyesuaianTersus:
        translate = 'Penyesuaian Tersus';
        break;
      case LayananType.BaPerpanjanganPengoperasianTersus:
        translate = 'Berita Acara Perpanjangan Pengoperasian Tersus';
        break;
      case LayananType.PerpanjanganPengoperasianTersus:
        translate = 'Perpanjangan Pengoperasian Tersus';
        break;
      case LayananType.BaPerpanjanganPembangunanTersus:
        translate = 'Berita Acara Perpanjangan Pembangunan Tersus';
        break;
      case LayananType.PerpanjanganPembangunanTersus:
        translate = 'Perpanjangan Pembangunan Tersus';
        break;
      case LayananType.BaPerpanjanganPengembanganTersus:
        translate = 'Berita Acara Perpanjangan Pengembangan Tersus';
        break;
      case LayananType.PerpanjanganPengembanganTersus:
        translate = 'Perpanjangan Pengembangan Tersus';
        break;

      case LayananType.BaPembangunanTuks:
        translate = 'Berita Acara Pembangunan Tuks';
        break;
      case LayananType.PembangunanTuks:
        translate = 'Pembangunan Tuks';
        break;
      case LayananType.BaPengembanganTuks:
        translate = 'Berita Acara Pengembangan Tuks';
        break;
      case LayananType.PengembanganTuks:
        translate = 'Pengembangan Tuks';
        break;
      case LayananType.BaPengoperasianTuks:
        translate = 'Berita Acara Pengoperasian Tuks';
        break;
      case LayananType.PengoperasianTuks:
        translate = 'Pengoperasian Tuks';
        break;
      case LayananType.BaPenyesuaianTuks:
        translate = 'Berita Acara Penyesuaian Tuks';
        break;
      case LayananType.PenyesuaianTuks:
        translate = 'Penyesuaian Tuks';
        break;
      case LayananType.BaPerpanjanganPengoperasianTuks:
        translate = 'Berita Acara Perpanjangan Pengoperasian Tuks';
        break;
      case LayananType.PerpanjanganPengoperasianTuks:
        translate = 'Perpanjangan Pengoperasian Tuks';
        break;
      case LayananType.BaPerpanjanganPembangunanTuks:
        translate = 'Berita Acara Perpanjangan Pembangunan Tuks';
        break;
      case LayananType.PerpanjanganPembangunanTuks:
        translate = 'Perpanjangan Pembangunan Tuks';
        break;
      case LayananType.BaPerpanjanganPengembanganTuks:
        translate = 'Berita Acara Perpanjangan Pengembangan Tuks';
        break;
      case LayananType.PerpanjanganPengembanganTuks:
        translate = 'Perpanjangan Pengembangan Tuks';
        break;

      case LayananType.Siukak:
        translate = 'SIUKAK';
        break;
      case LayananType.PemanfaatanGarisPantai:
        translate = 'Pemanfaatan Garis Pantai';
        break;
      case LayananType.Rso:
        translate = 'RSO';
        break;

      case LayananType.PembangunanInstalasiPerairan:
        translate = 'Izin Membangun Bangunan Instalasi di Perairan';
        break;
      case LayananType.PembongkaranInstalasiPerairan:
        translate = 'Izin Membongkar Bangunan dan atau Instalasi';
        break;
      case LayananType.PemanfaatanInstalasiPerairan:
        translate = 'Izin Perpanjangan Jangka Waktu Pemanfaatan Bangunan atau Instalasi';
        break;
      case LayananType.Sutt:
        translate = 'Izin Membangun Kabel Saluran Udara atau SUTT atau Jembatan diatas Perairan';
        break;
      case LayananType.Salvage:
        translate = 'Sertifikat Standar Salvage dan Pekerjaan Bawah Air';
        break;
      case LayananType.KerjaKeruk:
        translate = 'Persetujuan Pekerjaan Pengerukan';
        break;
      case LayananType.KerjaReklamasi:
        translate = 'Persetujuan Pekerjaan Reklamasi';
        break;
      case LayananType.KerjaKerukReklamasi:
        translate = 'Persetujuan Pekerjaan Pengerukan dan Reklamasi';
        break;
      case LayananType.PerpanjanganKerjaKeruk:
        translate = 'Sertifikat Perpanjangan Kerja Keruk';
        break;
      case LayananType.PerpanjanganKerjaReklamasi:
        translate = 'Sertifikat Perpanjangan Kerja Reklamasi';
        break;
      case LayananType.PerpanjanganKerjaKerukReklamasi:
        translate = 'Sertifikat Perpanjangan Kerja Keruk dan Reklamasi';
        break;
      case LayananType.Eblanko:
        translate = 'E-Blanko';
        break;
    }

    return translate;
  }
}
