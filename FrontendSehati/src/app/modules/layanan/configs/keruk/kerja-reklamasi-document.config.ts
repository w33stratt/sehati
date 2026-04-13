import { KerjaReklamasiDocument } from '@app/core/models/gen/kerjaReklamasiDocument';
import { KerjaReklamasiDocumentType } from '@app/core/models/gen/kerjaReklamasiDocumentType';
import { UploadType } from '@app/core/models/gen/uploadType';
import { KerjaReklamasiService } from '@app/core/services/sehati/kerjaReklamasi.service';
import {
  DocumentInfoType,
  DocumentUploadConfiguration,
} from '@app/modules/shared-layanan/components/document-upload/document-upload-configuration';
import { filterDocumentUploadConfigurations } from '../../helpers/document-config-filter';

export function getKerjaReklamasiDocumentConfigurations(
  service: KerjaReklamasiService,
  documents: KerjaReklamasiDocument[] = [],
  includes: KerjaReklamasiDocumentType[] = [],
): DocumentUploadConfiguration<KerjaReklamasiDocumentType>[] {
  let uploadFn = service.uploadFileAsync.bind(service);
  let downloadFn = service.downloadAsync.bind(service);

  let configs = [
    {
      title: 'Surat Permohonan',
      data: documents.find((e) => e.type === KerjaReklamasiDocumentType.SuratPermohonan),
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.None,
      uploadType: UploadType.Document,
      documentType: KerjaReklamasiDocumentType.SuratPermohonan,
      isRequired: true,
      uploadFn: uploadFn,
      downloadFn: downloadFn,
    },
    {
      title: 'Surat Izin Usaha Pokok (NIB Bersertifikat)',
      data: documents.find((e) => e.type === KerjaReklamasiDocumentType.IzinUsahaPokok),
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.None,
      uploadType: UploadType.Document,
      documentType: KerjaReklamasiDocumentType.IzinUsahaPokok,
      isRequired: true,
      uploadFn: uploadFn,
      downloadFn: downloadFn,
    },
    {
      title: 'Peta Pengukuran Kedalaman Awal (Predredge sounding) lokasi Reklamasi',
      data: documents.find((e) => e.type === KerjaReklamasiDocumentType.PetaKedalaman),
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.None,
      uploadType: UploadType.Document,
      documentType: KerjaReklamasiDocumentType.PetaKedalaman,
      isRequired: true,
      uploadFn: uploadFn,
      downloadFn: downloadFn,
    },
    {
      title:
        'Dokumen Legalitas Status Pemilik Kegiatan (Izin Tersus, Izin TUKS, Dokumen Perjanjian Konsesi)',
      data: documents.find((e) => e.type === KerjaReklamasiDocumentType.LegalitasPemilikKegiatan),
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.None,
      uploadType: UploadType.Document,
      documentType: KerjaReklamasiDocumentType.LegalitasPemilikKegiatan,
      isRequired: true,
      uploadFn: uploadFn,
      downloadFn: downloadFn,
    },
    {
      title: 'Dokumen Lingkungan',
      data: documents.find((e) => e.type === KerjaReklamasiDocumentType.DokumenLingkungan),
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.None,
      uploadType: UploadType.Document,
      documentType: KerjaReklamasiDocumentType.DokumenLingkungan,
      isRequired: true,
      uploadFn: uploadFn,
      downloadFn: downloadFn,
    },
    {
      title: 'Kontrak Kerja Antara Pemilik Kegiatan dengan Pelaksana Kegiatan',
      data: documents.find((e) => e.type === KerjaReklamasiDocumentType.KontrakKerja),
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.None,
      uploadType: UploadType.Document,
      documentType: KerjaReklamasiDocumentType.KontrakKerja,
      isRequired: true,
      uploadFn: uploadFn,
      downloadFn: downloadFn,
    },
    {
      title:
        'Surat pernyataan bahwa lahan hasil kegiatan Kerja Reklamasi akan dimohonkan hak pengelolaannya oleh Penyelenggara Pelabuhan setempat sesuai dengan ketentuan perundang-undangan',
      data: documents.find((e) => e.type === KerjaReklamasiDocumentType.PernyataanHakPengelolaan),
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.None,
      uploadType: UploadType.Document,
      documentType: KerjaReklamasiDocumentType.PernyataanHakPengelolaan,
      isRequired: true,
      uploadFn: uploadFn,
      downloadFn: downloadFn,
    },
    {
      title: 'Surat Pernyataan hasil kegiatan kerja Reklamasi',
      data: documents.find((e) => e.type === KerjaReklamasiDocumentType.PernyataanHasilReklamasi),
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.None,
      uploadType: UploadType.Document,
      documentType: KerjaReklamasiDocumentType.PernyataanHasilReklamasi,
      isRequired: true,
      uploadFn: uploadFn,
      downloadFn: downloadFn,
    },
    {
      title:
        'Surat pernyataan kesediaan untuk menyerahkan seluas 5% (lima persen) dari total lahan hasil kegiatan kerja Reklamasi kepada Penyelenggara Pelabuhan yang digunakan untuk kepentingan Pemerintah',
      data: documents.find((e) => e.type === KerjaReklamasiDocumentType.Pernyataan5Persen),
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.None,
      uploadType: UploadType.Document,
      documentType: KerjaReklamasiDocumentType.Pernyataan5Persen,
      isRequired: true,
      uploadFn: uploadFn,
      downloadFn: downloadFn,
    },
    {
      title:
        'Surat pernyataan bahwa areal lahan hasil kegiatan kerja Reklamasi digunakan untuk menunjang usaha pokok',
      data: documents.find((e) => e.type === KerjaReklamasiDocumentType.PernyataanPenggunaanLahan),
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.None,
      uploadType: UploadType.Document,
      documentType: KerjaReklamasiDocumentType.PernyataanPenggunaanLahan,
      isRequired: true,
      uploadFn: uploadFn,
      downloadFn: downloadFn,
    },
    {
      title:
        'Pertimbangan terhadap aspek keselamatan dan keamanan pelayaran dari Syahbandar bersama-sama dengan Distrik Navigasi setempat',
      data: documents.find(
        (e) => e.type === KerjaReklamasiDocumentType.PertimbanganAspekKeselamatan,
      ),
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.None,
      uploadType: UploadType.Document,
      documentType: KerjaReklamasiDocumentType.PertimbanganAspekKeselamatan,
      isRequired: true,
      uploadFn: uploadFn,
      downloadFn: downloadFn,
    },
    {
      title:
        'Pertimbangan dari Penyelenggara Pelabuhan terhadap Kesesuaian dengan RIP untuk reklamasi di Dalam DLKr/DLKp atau Dokumen Kesesuaian Dengan Tata Ruang sesuai peraturan perundang-undangan',
      data: documents.find(
        (e) => e.type === KerjaReklamasiDocumentType.PertimbanganPelabuhanSetempat,
      ),
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.None,
      uploadType: UploadType.Document,
      documentType: KerjaReklamasiDocumentType.PertimbanganPelabuhanSetempat,
      isRequired: true,
      uploadFn: uploadFn,
      downloadFn: downloadFn,
    },
    {
      title:
        'Pertimbangan dari Bupati/Walikota terhadap Kesesuaian dengan rencana umum tata ruang wilayah untuk reklamasi di Luar DLKr/DLKp atau Dokumen Kesesuaian Dengan Tata Ruang sesuai peraturan perundang-undangan',
      data: documents.find((e) => e.type === KerjaReklamasiDocumentType.PertimbanganWalikota),
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.None,
      uploadType: UploadType.Document,
      documentType: KerjaReklamasiDocumentType.PertimbanganWalikota,
      isRequired: true,
      uploadFn: uploadFn,
      downloadFn: downloadFn,
    },
    {
      title: 'Peta laut yang menggambarkan lokasi kegiatan kerja Reklamasi',
      data: documents.find((e) => e.type === KerjaReklamasiDocumentType.PetaLokasiReklamasi),
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.None,
      uploadType: UploadType.Document,
      documentType: KerjaReklamasiDocumentType.PetaLokasiReklamasi,
      isRequired: true,
      uploadFn: uploadFn,
      downloadFn: downloadFn,
    },
    {
      title: 'Proposal rencana kegiatan kerja Reklamasi',
      data: documents.find((e) => e.type === KerjaReklamasiDocumentType.ProposalReklamasi),
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.None,
      uploadType: UploadType.Document,
      documentType: KerjaReklamasiDocumentType.ProposalReklamasi,
      isRequired: true,
      uploadFn: uploadFn,
      downloadFn: downloadFn,
    },
    {
      title: 'Salinan Izin TERSUS/TUKS',
      data: documents.find((e) => e.type === KerjaReklamasiDocumentType.SalinanIzinTERSUS),
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.None,
      uploadType: UploadType.Document,
      documentType: KerjaReklamasiDocumentType.SalinanIzinTERSUS,
      isRequired: true,
      uploadFn: uploadFn,
      downloadFn: downloadFn,
    },
    {
      title: 'Dokumen Pendukung Lainnya',
      data: documents.find((e) => e.type === KerjaReklamasiDocumentType.Lainnya),
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.None,
      uploadType: UploadType.Document,
      documentType: KerjaReklamasiDocumentType.Lainnya,
      isRequired: false,
      uploadFn: uploadFn,
      downloadFn: downloadFn,
    },
    {
      title: 'Surat Ijin',
      data: documents.find((e) => e.type === KerjaReklamasiDocumentType.SuratIjin),
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.None,
      uploadType: UploadType.Document,
      documentType: KerjaReklamasiDocumentType.SuratIjin,
      isRequired: false,
      uploadFn: uploadFn,
      downloadFn: downloadFn,
    },
    {
      title: 'Invoice',
      data: documents.find((e) => e.type === KerjaReklamasiDocumentType.Invoice),
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.None,
      uploadType: UploadType.Document,
      documentType: KerjaReklamasiDocumentType.Invoice,
      isRequired: false,
      uploadFn: uploadFn,
      downloadFn: downloadFn,
    },
    {
      title: 'Kwitansi',
      data: documents.find((e) => e.type === KerjaReklamasiDocumentType.Receipt),
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.None,
      uploadType: UploadType.Document,
      documentType: KerjaReklamasiDocumentType.Receipt,
      isRequired: false,
      uploadFn: uploadFn,
      downloadFn: downloadFn,
    },
    {
      title: 'Dokumen Berita Acara',
      data: documents.find((e) => e.type === KerjaReklamasiDocumentType.DokumenBeritaAcara),
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.None,
      uploadType: UploadType.Document,
      documentType: KerjaReklamasiDocumentType.DokumenBeritaAcara,
      isRequired: true,
      uploadFn: uploadFn,
      downloadFn: downloadFn,
    },
  ];

  let newConfigs = filterDocumentUploadConfigurations<KerjaReklamasiDocumentType>(
    configs,
    documents,
    includes,
  );
  return newConfigs;
}

export function getKerjaReklamasiBeritaAcara(): KerjaReklamasiDocumentType[] {
  return [KerjaReklamasiDocumentType.DokumenBeritaAcara];
}

export function getKerjaReklamasiSuratPermohonan(): KerjaReklamasiDocumentType[] {
  return [KerjaReklamasiDocumentType.SuratPermohonan];
}

export function getKerjaReklamasiDokumenPersyaratanAdministrasi(): KerjaReklamasiDocumentType[] {
  return [KerjaReklamasiDocumentType.IzinUsahaPokok];
}

export function getKerjaReklamasiPersyaratanTeknis(): KerjaReklamasiDocumentType[] {
  return [KerjaReklamasiDocumentType.PetaKedalaman, KerjaReklamasiDocumentType.DokumenLingkungan];
}

export function getKerjaReklamasiDokumenPersyaratan(): KerjaReklamasiDocumentType[] {
  return [
    KerjaReklamasiDocumentType.KontrakKerja,
    KerjaReklamasiDocumentType.PernyataanHakPengelolaan,
    KerjaReklamasiDocumentType.Pernyataan5Persen,
    KerjaReklamasiDocumentType.PernyataanPenggunaanLahan,
    KerjaReklamasiDocumentType.PertimbanganAspekKeselamatan,
    KerjaReklamasiDocumentType.PertimbanganPelabuhanSetempat,
    KerjaReklamasiDocumentType.PertimbanganWalikota,
    KerjaReklamasiDocumentType.PetaLokasiReklamasi,
    KerjaReklamasiDocumentType.ProposalReklamasi,
    KerjaReklamasiDocumentType.LegalitasPemilikKegiatan,
    KerjaReklamasiDocumentType.Lainnya,
  ];
}

export function getKerjaReklamasiGenerated(): KerjaReklamasiDocumentType[] {
  return [
    KerjaReklamasiDocumentType.Invoice,
    KerjaReklamasiDocumentType.Receipt,
    KerjaReklamasiDocumentType.SuratIjin,
  ];
}
