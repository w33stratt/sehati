import { KerjaReklamasiDocument } from '@app/core/models/gen/kerjaReklamasiDocument';
import { KerjaReklamasiDocumentType } from '@app/core/models/gen/kerjaReklamasiDocumentType';
import { UploadType } from '@app/core/models/gen/uploadType';
import { PerpanjanganKerjaReklamasiService } from '@app/core/services/sehati/perpanjanganKerjaReklamasi.service';
import {
  DocumentInfoType,
  DocumentUploadConfiguration,
} from '@app/modules/shared-layanan/components/document-upload/document-upload-configuration';
import { filterDocumentUploadConfigurations } from '../../helpers/document-config-filter';

export function getPerpanjanganKerjaReklamasiDocumentConfigurations(
  service: PerpanjanganKerjaReklamasiService,
  documents: KerjaReklamasiDocument[] = [],
  includes: KerjaReklamasiDocumentType[] = [],
): DocumentUploadConfiguration<KerjaReklamasiDocumentType>[] {
  let uploadFn = service.uploadFileAsync.bind(service);
  let downloadFn = service.downloadAsync.bind(service);

  let configs = [
    {
      title: 'Persetujuan pekerjaan reklamasi sebelumnya',
      data: documents.find(
        (e) => e.type === KerjaReklamasiDocumentType.PersetujuanPekerjaanReklamasiSebelumnya,
      ),
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.None,
      uploadType: UploadType.Document,
      documentType: KerjaReklamasiDocumentType.PersetujuanPekerjaanReklamasiSebelumnya,
      isRequired: true,
      uploadFn: uploadFn,
      downloadFn: downloadFn,
    },
    {
      title:
        'Dokumen Lingkungan yang Telah Disahkan oleh Pejabat yang Berwenang Sesuai dengan Ketentuan Peraturan Perundang-udangan di Bidang Lingkungan Hidup',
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
      title:
        'Laporan progres terakhir pekerjaan reklamasi yang diketahui oleh Penyelenggara Pelabuhan setempat',
      data: documents.find((e) => e.type === KerjaReklamasiDocumentType.LaporanProgressTerakhir),
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.None,
      uploadType: UploadType.Document,
      documentType: KerjaReklamasiDocumentType.LaporanProgressTerakhir,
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
        'Alasan/justifikasi keterlambatan dalam pelaksanaan Reklamasi yang diketahui oleh Penyelenggara Pelabuhan setempat',
      data: documents.find((e) => e.type === KerjaReklamasiDocumentType.JustifikasiKeterlambatan),
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.None,
      uploadType: UploadType.Document,
      documentType: KerjaReklamasiDocumentType.JustifikasiKeterlambatan,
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
      title: 'Jadwal pelaksanaan pekerjaan reklamasi',
      data: documents.find((e) => e.type === KerjaReklamasiDocumentType.JadwalProyek),
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.None,
      uploadType: UploadType.Document,
      documentType: KerjaReklamasiDocumentType.JadwalProyek,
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
  ];

  let newConfigs = filterDocumentUploadConfigurations<KerjaReklamasiDocumentType>(
    configs,
    documents,
    includes,
  );
  return newConfigs;
}

export function getPerpanjanganKerjaReklamasiSuratPermohonan(): KerjaReklamasiDocumentType[] {
  return [KerjaReklamasiDocumentType.SuratPermohonan];
}

export function getPerpanjanganKerjaReklamasiBeritaAcara(): KerjaReklamasiDocumentType[] {
  return [KerjaReklamasiDocumentType.DokumenBeritaAcara];
}

export function getPerpanjanganKerjaReklamasiDokumenPersyaratan(): KerjaReklamasiDocumentType[] {
  return [
    KerjaReklamasiDocumentType.PersetujuanPekerjaanReklamasiSebelumnya,
    KerjaReklamasiDocumentType.DokumenLingkungan,
    KerjaReklamasiDocumentType.LaporanProgressTerakhir,
    KerjaReklamasiDocumentType.KontrakKerja,
    KerjaReklamasiDocumentType.JustifikasiKeterlambatan,
    KerjaReklamasiDocumentType.PertimbanganAspekKeselamatan,
    KerjaReklamasiDocumentType.JadwalProyek,
    KerjaReklamasiDocumentType.Lainnya,
  ];
}

export function getPerpanjanganKerjaReklamasiDokumenPersyaratanAdministrasi(): KerjaReklamasiDocumentType[] {
  return [KerjaReklamasiDocumentType.IzinUsahaPokok];
}

export function getPerpanjanganKerjaReklamasiGenerated(): KerjaReklamasiDocumentType[] {
  return [
    KerjaReklamasiDocumentType.Invoice,
    KerjaReklamasiDocumentType.Receipt,
    KerjaReklamasiDocumentType.SuratIjin,
  ];
}
