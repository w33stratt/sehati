import { KerjaKerukReklamasiDocument } from '@app/core/models/gen/kerjaKerukReklamasiDocument';
import { KerjaKerukReklamasiDocumentType } from '@app/core/models/gen/kerjaKerukReklamasiDocumentType';
import { UploadType } from '@app/core/models/gen/uploadType';
import { PerpanjanganKerjaKerukReklamasiService } from '@app/core/services/sehati/perpanjanganKerjaKerukReklamasi.service';
import {
  DocumentInfoType,
  DocumentUploadConfiguration,
} from '@app/modules/shared-layanan/components/document-upload/document-upload-configuration';
import { filterDocumentUploadConfigurations } from '../../helpers/document-config-filter';

export function getPerpanjanganKerukDanReklamasiDocumentConfigurations(
  service: PerpanjanganKerjaKerukReklamasiService,
  documents: KerjaKerukReklamasiDocument[] = [],
  includes: KerjaKerukReklamasiDocumentType[] = [],
): DocumentUploadConfiguration<KerjaKerukReklamasiDocumentType>[] {
  let uploadFn = service.uploadFileAsync.bind(service);
  let downloadFn = service.downloadAsync.bind(service);

  let configs = [
    {
      title: 'Persetujuan pekerjaan pengerukan dan reklamasi sebelumnya',
      data: documents.find(
        (e) => e.type === KerjaKerukReklamasiDocumentType.PersetujuanKerjaKerukReklamasiSebelumnya,
      ),
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.None,
      uploadType: UploadType.Document,
      documentType: KerjaKerukReklamasiDocumentType.PersetujuanKerjaKerukReklamasiSebelumnya,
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
      title:
        'Laporan progres terakhir pekerjaan pengerukan dan reklamasi yang diketahui oleh Penyelenggara Pelabuhan setempat',
      data: documents.find(
        (e) => e.type === KerjaKerukReklamasiDocumentType.ProgresTerakhirKerjaKerukReklamasi,
      ),
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.None,
      uploadType: UploadType.Document,
      documentType: KerjaKerukReklamasiDocumentType.ProgresTerakhirKerjaKerukReklamasi,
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
        'Alasan/justifikasi keterlambatan dalam pelaksanaan pekerjaan pengerukan dan reklamasi yang diketahui oleh Penyelenggara Pelabuhan setempat',
      data: documents.find((e) => e.type === KerjaKerukReklamasiDocumentType.AlasanKeterlambatan),
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.None,
      uploadType: UploadType.Document,
      documentType: KerjaKerukReklamasiDocumentType.AlasanKeterlambatan,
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
      title: 'Jadwal pelaksanaan pekerjaan pengerukan dan reklamasi',
      data: documents.find((e) => e.type === KerjaKerukReklamasiDocumentType.JadwalProyek),
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.None,
      uploadType: UploadType.Document,
      documentType: KerjaKerukReklamasiDocumentType.JadwalProyek,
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

export function getPerpanjanganKerukDanReklamasiSuratPermohonan(): KerjaKerukReklamasiDocumentType[] {
  return [KerjaKerukReklamasiDocumentType.SuratPermohonan];
}

export function getPerpanjanganKerukDanReklamasiDokumenPersyaratan(): KerjaKerukReklamasiDocumentType[] {
  return [
    KerjaKerukReklamasiDocumentType.PersetujuanKerjaKerukReklamasiSebelumnya,
    KerjaKerukReklamasiDocumentType.DokumenLingkungan,
    KerjaKerukReklamasiDocumentType.ProgresTerakhirKerjaKerukReklamasi,
    KerjaKerukReklamasiDocumentType.KontrakKerja,
    KerjaKerukReklamasiDocumentType.AlasanKeterlambatan,
    KerjaKerukReklamasiDocumentType.PertimbanganPelabuhanSetempat,
    KerjaKerukReklamasiDocumentType.JadwalProyek,
    KerjaKerukReklamasiDocumentType.Lainnya,
  ];
}

export function getPerpanjanganKerukDanReklamasiDokumenPersyaratanAdministrasi(): KerjaKerukReklamasiDocumentType[] {
  return [KerjaKerukReklamasiDocumentType.IzinUsahaPokok];
}

export function getPerpanjanganKerukDanReklamasiGenerated(): KerjaKerukReklamasiDocumentType[] {
  return [
    KerjaKerukReklamasiDocumentType.Invoice,
    KerjaKerukReklamasiDocumentType.Receipt,
    KerjaKerukReklamasiDocumentType.SuratIjin,
  ];
}

export function getPerpanjanganKerukDanReklamasiBeritaAcara(): KerjaKerukReklamasiDocumentType[] {
  return [KerjaKerukReklamasiDocumentType.DokumenBeritaAcaraHasilAudit];
}
