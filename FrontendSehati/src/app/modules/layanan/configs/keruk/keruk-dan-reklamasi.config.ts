import { KerjaKerukReklamasiDocument } from '@app/core/models/gen/kerjaKerukReklamasiDocument';
import { KerjaKerukReklamasiDocumentType } from '@app/core/models/gen/kerjaKerukReklamasiDocumentType';
import { UploadType } from '@app/core/models/gen/uploadType';
import { KerjaKerukReklamasiService } from '@app/core/services/sehati/kerjaKerukReklamasi.service';
import {
  DocumentInfoType,
  DocumentUploadConfiguration,
} from '@app/modules/shared-layanan/components/document-upload/document-upload-configuration';
import { filterDocumentUploadConfigurations } from '../../helpers/document-config-filter';

export function getKerukDanReklamasiDocumentConfigurations(
  service: KerjaKerukReklamasiService,
  documents: KerjaKerukReklamasiDocument[] = [],
  includes: KerjaKerukReklamasiDocumentType[] = [],
): DocumentUploadConfiguration<KerjaKerukReklamasiDocumentType>[] {
  let uploadFn = service.uploadFileAsync.bind(service);
  let downloadFn = service.downloadAsync.bind(service);

  let configs = [
    {
      title:
        'Peta pengukuran kedalaman awal (predredge sounding) dari lokasi yang akan dikerjakan untuk pekerjaan pengerukan dan reklamasi',
      data: documents.find((e) => e.type === KerjaKerukReklamasiDocumentType.PetaKedalaman),
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.None,
      uploadType: UploadType.Document,
      documentType: KerjaKerukReklamasiDocumentType.PetaKedalaman,
      isRequired: true,
      uploadFn: uploadFn,
      downloadFn: downloadFn,
    },
    {
      title: 'Profil/potongan melintang dan volume pekerjaan pengerukan',
      data: documents.find((e) => e.type === KerjaKerukReklamasiDocumentType.ProfilPotongan),
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.None,
      uploadType: UploadType.Document,
      documentType: KerjaKerukReklamasiDocumentType.ProfilPotongan,
      isRequired: true,
      uploadFn: uploadFn,
      downloadFn: downloadFn,
    },
    {
      title: 'Alinyemen',
      data: documents.find(
        (e) => e.type === KerjaKerukReklamasiDocumentType.AlinyemenAlurPelayaran,
      ),
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.None,
      uploadType: UploadType.Document,
      documentType: KerjaKerukReklamasiDocumentType.AlinyemenAlurPelayaran,
      isRequired: true,
      uploadFn: uploadFn,
      downloadFn: downloadFn,
    },
    {
      title: 'Kemiringan (slope)',
      data: documents.find(
        (e) => e.type === KerjaKerukReklamasiDocumentType.KemiringanAlurPelayaran,
      ),
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.None,
      uploadType: UploadType.Document,
      documentType: KerjaKerukReklamasiDocumentType.KemiringanAlurPelayaran,
      isRequired: true,
      uploadFn: uploadFn,
      downloadFn: downloadFn,
    },
    {
      title:
        'Hasil penyelidikan tanah daerah yang akan dikeruk untuk mengetahui jenis dan struktur dari tanah',
      data: documents.find((e) => e.type === KerjaKerukReklamasiDocumentType.PenyelidikanTanah),
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.None,
      uploadType: UploadType.Document,
      documentType: KerjaKerukReklamasiDocumentType.PenyelidikanTanah,
      isRequired: true,
      uploadFn: uploadFn,
      downloadFn: downloadFn,
    },
    {
      title:
        'Lokasi pekerjaan keruk dan reklamasi yang digambarkan (plotting) pada peta laut dengan dilengkapi koordinat geografis dan peruntukan lahan reklamasi',
      data: documents.find((e) => e.type === KerjaKerukReklamasiDocumentType.LokasiReklamasi),
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.None,
      uploadType: UploadType.Document,
      documentType: KerjaKerukReklamasiDocumentType.LokasiReklamasi,
      isRequired: true,
      uploadFn: uploadFn,
      downloadFn: downloadFn,
    },
    {
      title:
        'Dokumen lingkungan yang telah disahkan oleh pejabat yang berwenang sesuai dengan ketentuan peraturan perundang-undangan di bidang lingkungan hidup',
      data: documents.find((e) => e.type === KerjaKerukReklamasiDocumentType.DokumenLingkungan),
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.None,
      uploadType: UploadType.Document,
      documentType: KerjaKerukReklamasiDocumentType.DokumenLingkungan,
      isRequired: true,
      uploadFn: uploadFn,
      downloadFn: downloadFn,
    },
    {
      title: 'Kontrak kerja antara Pemilik Kegiatan dengan Pelaksana kegiatan',
      data: documents.find((e) => e.type === KerjaKerukReklamasiDocumentType.KontrakKerja),
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.None,
      uploadType: UploadType.Document,
      documentType: KerjaKerukReklamasiDocumentType.KontrakKerja,
      isRequired: true,
      uploadFn: uploadFn,
      downloadFn: downloadFn,
    },
    {
      title:
        'Surat pernyataan bahwa lahan hasil pekerjaan Reklamasi akan dimohonkan hak pengelolaannya oleh Penyelenggara Pelabuhan setempat sesuai dengan ketentuan peraturan perundang-undangan',
      data: documents.find(
        (e) => e.type === KerjaKerukReklamasiDocumentType.PernyataanHakPengelolaan,
      ),
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.None,
      uploadType: UploadType.Document,
      documentType: KerjaKerukReklamasiDocumentType.PernyataanHakPengelolaan,
      isRequired: true,
      uploadFn: uploadFn,
      downloadFn: downloadFn,
    },
    {
      title:
        'Surat pernyataan kesediaan untuk menyerahkan seluas 5% (lima persen) dari total lahan hasil kegiatan kerja Reklamasi kepada Penyelenggara Pelabuhan yang digunakan untuk kepentingan Pemerintah',
      data: documents.find((e) => e.type === KerjaKerukReklamasiDocumentType.Pernyataan5Persen),
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.None,
      uploadType: UploadType.Document,
      documentType: KerjaKerukReklamasiDocumentType.Pernyataan5Persen,
      isRequired: true,
      uploadFn: uploadFn,
      downloadFn: downloadFn,
    },
    {
      title:
        'Untuk pekerjaan Reklamasi yang dilakukan oleh pengelola Terminal Untuk Kepentingan Sendiri (TUKS) atau pengelola Terminal Khusus (TERSUS), melampirkan surat pernyataan bahwa areal lahan hasil pekerjaan Reklamasi digunakan untuk menunjang usaha pokok dan tidak digunakan/disewakan kepada pihak lain',
      data: documents.find(
        (e) => e.type === KerjaKerukReklamasiDocumentType.PernyataanPenggunaanLahan,
      ),
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.None,
      uploadType: UploadType.Document,
      documentType: KerjaKerukReklamasiDocumentType.PernyataanPenggunaanLahan,
      isRequired: true,
      uploadFn: uploadFn,
      downloadFn: downloadFn,
    },
    {
      title:
        'Pertimbangan terhadap aspek keselamatan dan keamanan pelayaran dari Syahbandar bersama-sama dengan Distrik Navigasi setempat',
      data: documents.find(
        (e) => e.type === KerjaKerukReklamasiDocumentType.PertimbanganAspekKeselamatan,
      ),
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.None,
      uploadType: UploadType.Document,
      documentType: KerjaKerukReklamasiDocumentType.PertimbanganAspekKeselamatan,
      isRequired: true,
      uploadFn: uploadFn,
      downloadFn: downloadFn,
    },
    {
      title:
        'Pertimbangan dari Penyelenggara Pelabuhan terhadap Kesesuaian dengan RIP untuk reklamasi di Dalam DLKr/DLKp atau Dokumen Kesesuaian Dengan Tata Ruang sesuai peraturan perundang-undangan',
      data: documents.find(
        (e) => e.type === KerjaKerukReklamasiDocumentType.PertimbanganPelabuhanSetempat,
      ),
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.None,
      uploadType: UploadType.Document,
      documentType: KerjaKerukReklamasiDocumentType.PertimbanganPelabuhanSetempat,
      isRequired: true,
      uploadFn: uploadFn,
      downloadFn: downloadFn,
    },
    {
      title:
        'Pertimbangan dari Bupati/Walikota terhadap Kesesuaian dengan rencana umum tata ruang wilayah untuk reklamasi di Luar DLKr/DLKp atau Dokumen Kesesuaian Dengan Tata Ruang sesuai peraturan perundang-undangan',
      data: documents.find((e) => e.type === KerjaKerukReklamasiDocumentType.PertimbanganWalikota),
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.None,
      uploadType: UploadType.Document,
      documentType: KerjaKerukReklamasiDocumentType.PertimbanganWalikota,
      isRequired: true,
      uploadFn: uploadFn,
      downloadFn: downloadFn,
    },
    {
      title:
        'Peta laut yang menggambarkan lokasi pekerjaan pengerukan dan lokasi reklamasi yang telah mendapatkan persetujuan dari Penyelenggara Pelabuhan yang dilengkapi dengan titik koordinat geografis',
      data: documents.find(
        (e) => e.type === KerjaKerukReklamasiDocumentType.PetaPengerukanReklamasi,
      ),
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.None,
      uploadType: UploadType.Document,
      documentType: KerjaKerukReklamasiDocumentType.PetaPengerukanReklamasi,
      isRequired: true,
      uploadFn: uploadFn,
      downloadFn: downloadFn,
    },
    {
      title: 'Proposal Rencana Kegiatan Kerja Keruk dan Reklamasi',
      data: documents.find(
        (e) => e.type === KerjaKerukReklamasiDocumentType.ProposalKerukReklamasi,
      ),
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.None,
      uploadType: UploadType.Document,
      documentType: KerjaKerukReklamasiDocumentType.ProposalKerukReklamasi,
      isRequired: true,
      uploadFn: uploadFn,
      downloadFn: downloadFn,
    },
    {
      title:
        'Dokumen Legalitas Status Pemilik Kegiatan (Izin Tersus, Izin TUKS, Dokumen Perjanjian Konsesi)',
      data: documents.find(
        (e) => e.type === KerjaKerukReklamasiDocumentType.LegalitasPemilikKegiatan,
      ),
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.None,
      uploadType: UploadType.Document,
      documentType: KerjaKerukReklamasiDocumentType.LegalitasPemilikKegiatan,
      isRequired: true,
      uploadFn: uploadFn,
      downloadFn: downloadFn,
    },
    {
      title: 'Dokumen Pendukung Lainnya',
      data: documents.find((e) => e.type === KerjaKerukReklamasiDocumentType.Lainnya),
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.None,
      uploadType: UploadType.Document,
      documentType: KerjaKerukReklamasiDocumentType.Lainnya,
      isRequired: false,
      uploadFn: uploadFn,
      downloadFn: downloadFn,
    },
    {
      title: 'Surat Ijin',
      data: documents.find((e) => e.type === KerjaKerukReklamasiDocumentType.SuratIjin),
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.None,
      uploadType: UploadType.Document,
      documentType: KerjaKerukReklamasiDocumentType.SuratIjin,
      isRequired: false,
      uploadFn: uploadFn,
      downloadFn: downloadFn,
    },
    {
      title: 'Invoice',
      data: documents.find((e) => e.type === KerjaKerukReklamasiDocumentType.Invoice),
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.None,
      uploadType: UploadType.Document,
      documentType: KerjaKerukReklamasiDocumentType.Invoice,
      isRequired: false,
      uploadFn: uploadFn,
      downloadFn: downloadFn,
    },
    {
      title: 'Kwitansi',
      data: documents.find((e) => e.type === KerjaKerukReklamasiDocumentType.Receipt),
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.None,
      uploadType: UploadType.Document,
      documentType: KerjaKerukReklamasiDocumentType.Receipt,
      isRequired: false,
      uploadFn: uploadFn,
      downloadFn: downloadFn,
    },
    {
      title: 'Dokumen Berita Acara',
      data: documents.find(
        (e) => e.type === KerjaKerukReklamasiDocumentType.DokumenBeritaAcaraHasilAudit,
      ),
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.None,
      uploadType: UploadType.Document,
      documentType: KerjaKerukReklamasiDocumentType.DokumenBeritaAcaraHasilAudit,
      isRequired: true,
      uploadFn: uploadFn,
      downloadFn: downloadFn,
    },
    {
      title: 'Surat Izin Usaha Pokok (NIB Bersertifikat)',
      data: documents.find((e) => e.type === KerjaKerukReklamasiDocumentType.IzinUsahaPokok),
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.None,
      uploadType: UploadType.Document,
      documentType: KerjaKerukReklamasiDocumentType.IzinUsahaPokok,
      isRequired: true,
      uploadFn: uploadFn,
      downloadFn: downloadFn,
    },
    {
      title: 'Surat Permohonan',
      data: documents.find((e) => e.type === KerjaKerukReklamasiDocumentType.SuratPermohonan),
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.None,
      uploadType: UploadType.Document,
      documentType: KerjaKerukReklamasiDocumentType.SuratPermohonan,
      isRequired: true,
      uploadFn: uploadFn,
      downloadFn: downloadFn,
    },
  ];

  let newConfigs = filterDocumentUploadConfigurations<KerjaKerukReklamasiDocumentType>(
    configs,
    documents,
    includes,
  );
  return newConfigs;
}

export function getKerukDanReklamasiSuratPermohonan(): KerjaKerukReklamasiDocumentType[] {
  return [KerjaKerukReklamasiDocumentType.SuratPermohonan];
}

export function getKerukDanReklamasiDokumenTeknis(): KerjaKerukReklamasiDocumentType[] {
  return [
    KerjaKerukReklamasiDocumentType.PetaKedalaman,
    KerjaKerukReklamasiDocumentType.ProfilPotongan,
    KerjaKerukReklamasiDocumentType.AlinyemenAlurPelayaran,
    KerjaKerukReklamasiDocumentType.KemiringanAlurPelayaran,
    KerjaKerukReklamasiDocumentType.PenyelidikanTanah,
    KerjaKerukReklamasiDocumentType.LokasiReklamasi,
    KerjaKerukReklamasiDocumentType.DokumenLingkungan,
  ];
}

export function getKerukDanReklamasiDokumenPersyaratanAdministrasi(): KerjaKerukReklamasiDocumentType[] {
  return [KerjaKerukReklamasiDocumentType.IzinUsahaPokok];
}

export function getKerukDanReklamasiDokumenPersyaratan(): KerjaKerukReklamasiDocumentType[] {
  return [
    KerjaKerukReklamasiDocumentType.KontrakKerja,
    KerjaKerukReklamasiDocumentType.PernyataanHakPengelolaan,
    KerjaKerukReklamasiDocumentType.Pernyataan5Persen,
    KerjaKerukReklamasiDocumentType.PernyataanPenggunaanLahan,
    KerjaKerukReklamasiDocumentType.PertimbanganAspekKeselamatan,
    KerjaKerukReklamasiDocumentType.PertimbanganPelabuhanSetempat,
    KerjaKerukReklamasiDocumentType.PertimbanganWalikota,
    KerjaKerukReklamasiDocumentType.PetaPengerukanReklamasi,
    KerjaKerukReklamasiDocumentType.ProposalKerukReklamasi,
    KerjaKerukReklamasiDocumentType.LegalitasPemilikKegiatan,
    KerjaKerukReklamasiDocumentType.Lainnya,
  ];
}

export function getKerukDanReklamasiGenerated(): KerjaKerukReklamasiDocumentType[] {
  return [
    KerjaKerukReklamasiDocumentType.Invoice,
    KerjaKerukReklamasiDocumentType.Receipt,
    KerjaKerukReklamasiDocumentType.SuratIjin,
  ];
}

export function getKerukDanReklamasiBeritaAcara(): KerjaKerukReklamasiDocumentType[] {
  return [KerjaKerukReklamasiDocumentType.DokumenBeritaAcaraHasilAudit];
}
