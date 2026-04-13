import { KerjaKerukDocument } from '@app/core/models/gen/kerjaKerukDocument';
import { KerjaKerukDocumentType } from '@app/core/models/gen/kerjaKerukDocumentType';
import { UploadType } from '@app/core/models/gen/uploadType';
import { PerpanjanganKerjaKerukService } from '@app/core/services/sehati/perpanjanganKerjaKeruk.service';
import {
  DocumentInfoType,
  DocumentUploadConfiguration,
} from '@app/modules/shared-layanan/components/document-upload/document-upload-configuration';
import { filterDocumentUploadConfigurations } from '../../helpers/document-config-filter';

export function getPerpanjanganKerjaKerukDocumentConfigurations(
  service: PerpanjanganKerjaKerukService,
  documents: KerjaKerukDocument[] = [],
  includes: KerjaKerukDocumentType[] = [],
): DocumentUploadConfiguration<KerjaKerukDocumentType>[] {
  let uploadFn = service.uploadFileAsync.bind(service);
  let downloadFn = service.downloadAsync.bind(service);

  let configs = [
    {
      title: 'Persetujuan Pekerjaan Pengerukan Sebelumnya',
      data: documents.find(
        (e) => e.type === KerjaKerukDocumentType.PersetujuanKerjaKerukSebelumnya,
      ),
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.None,
      uploadType: UploadType.Document,
      documentType: KerjaKerukDocumentType.PersetujuanKerjaKerukSebelumnya,
      isRequired: true,
      uploadFn: uploadFn,
      downloadFn: downloadFn,
    },
    {
      title:
        'Dokumen Lingkungan yang Telah Disahkan oleh Pejabat yang Berwenang Sesuai dengan Ketentuan Peraturan Perundang-udangan di Bidang Lingkungan Hidup',
      data: documents.find((e) => e.type === KerjaKerukDocumentType.DokumenLingkungan),
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.None,
      uploadType: UploadType.Document,
      documentType: KerjaKerukDocumentType.DokumenLingkungan,
      isRequired: true,
      uploadFn: uploadFn,
      downloadFn: downloadFn,
    },
    {
      title: 'Laporan progress terakhir Pekerjaan Pengerukan',
      data: documents.find((e) => e.type === KerjaKerukDocumentType.ProgresKerjaKeruk),
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.None,
      uploadType: UploadType.Document,
      documentType: KerjaKerukDocumentType.ProgresKerjaKeruk,
      isRequired: true,
      uploadFn: uploadFn,
      downloadFn: downloadFn,
    },
    {
      title: 'Kontrak Kerja Antara Pemilik Kegiatan dengan Pelaksana Kegiatan',
      data: documents.find((e) => e.type === KerjaKerukDocumentType.KontrakKerja),
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.None,
      uploadType: UploadType.Document,
      documentType: KerjaKerukDocumentType.KontrakKerja,
      isRequired: true,
      uploadFn: uploadFn,
      downloadFn: downloadFn,
    },
    {
      title: 'Alasan/justifikasi keterlambatan dalam pelaksanaan pekerjaan pengerukan sebelumnya',
      data: documents.find((e) => e.type === KerjaKerukDocumentType.AlasanKeterlambatan),
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.None,
      uploadType: UploadType.Document,
      documentType: KerjaKerukDocumentType.AlasanKeterlambatan,
      isRequired: true,
      uploadFn: uploadFn,
      downloadFn: downloadFn,
    },
    {
      title: 'Jadwal Pelaksanaan Pekerjaan Pengerukan',
      data: documents.find((e) => e.type === KerjaKerukDocumentType.JadwalPelaksanaanKerjaKeruk),
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.None,
      uploadType: UploadType.Document,
      documentType: KerjaKerukDocumentType.JadwalPelaksanaanKerjaKeruk,
      isRequired: true,
      uploadFn: uploadFn,
      downloadFn: downloadFn,
    },
    {
      title: 'Dokumen Pendukung Lainnya',
      data: documents.find((e) => e.type === KerjaKerukDocumentType.DokumenPendukungLainnya),
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.None,
      uploadType: UploadType.Document,
      documentType: KerjaKerukDocumentType.DokumenPendukungLainnya,
      isRequired: false,
      uploadFn: uploadFn,
      downloadFn: downloadFn,
    },
    {
      title: 'Surat Ijin',
      data: documents.find((e) => e.type === KerjaKerukDocumentType.SuratIjin),
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.None,
      uploadType: UploadType.Document,
      documentType: KerjaKerukDocumentType.SuratIjin,
      isRequired: false,
      uploadFn: uploadFn,
      downloadFn: downloadFn,
    },
    {
      title: 'Invoice',
      data: documents.find((e) => e.type === KerjaKerukDocumentType.Invoice),
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.None,
      uploadType: UploadType.Document,
      documentType: KerjaKerukDocumentType.Invoice,
      isRequired: false,
      uploadFn: uploadFn,
      downloadFn: downloadFn,
    },
    {
      title: 'Kwitansi',
      data: documents.find((e) => e.type === KerjaKerukDocumentType.Receipt),
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.None,
      uploadType: UploadType.Document,
      documentType: KerjaKerukDocumentType.Receipt,
      isRequired: false,
      uploadFn: uploadFn,
      downloadFn: downloadFn,
    },
    {
      title: 'Dokumen Berita Acara',
      data: documents.find((e) => e.type === KerjaKerukDocumentType.DokumenBeritaAcara),
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.None,
      uploadType: UploadType.Document,
      documentType: KerjaKerukDocumentType.DokumenBeritaAcara,
      isRequired: true,
      uploadFn: uploadFn,
      downloadFn: downloadFn,
    },
    {
      title: 'Surat Izin Usaha Pokok (NIB Bersertifikat)',
      data: documents.find((e) => e.type === KerjaKerukDocumentType.IzinUsahaPokok),
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.None,
      uploadType: UploadType.Document,
      documentType: KerjaKerukDocumentType.IzinUsahaPokok,
      isRequired: true,
      uploadFn: uploadFn,
      downloadFn: downloadFn,
    },
    {
      title: 'Surat Permohonan',
      data: documents.find((e) => e.type === KerjaKerukDocumentType.SuratPermohonan),
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.None,
      uploadType: UploadType.Document,
      documentType: KerjaKerukDocumentType.SuratPermohonan,
      isRequired: true,
      uploadFn: uploadFn,
      downloadFn: downloadFn,
    },
  ];

  let newConfigs = filterDocumentUploadConfigurations<KerjaKerukDocumentType>(
    configs,
    documents,
    includes,
  );
  return newConfigs;
}

export function getPerpanjanganKerjaKerukSuratPermohonan(): KerjaKerukDocumentType[] {
  return [KerjaKerukDocumentType.SuratPermohonan];
}

export function getPerpanjanganKerjaKerukDocumentBeritaAcara(): KerjaKerukDocumentType[] {
  return [KerjaKerukDocumentType.DokumenBeritaAcara];
}

export function getPerpanjanganKerjaKerukDokumenPersyaratan(): KerjaKerukDocumentType[] {
  return [
    KerjaKerukDocumentType.PersetujuanKerjaKerukSebelumnya,
    KerjaKerukDocumentType.DokumenLingkungan,
    KerjaKerukDocumentType.ProgresKerjaKeruk,
    KerjaKerukDocumentType.KontrakKerja,
    KerjaKerukDocumentType.AlasanKeterlambatan,
    KerjaKerukDocumentType.JadwalPelaksanaanKerjaKeruk,
    KerjaKerukDocumentType.DokumenPendukungLainnya,
  ];
}

export function getPerpanjanganKerjaKerukDokumenPersyaratanAdministrasi(): KerjaKerukDocumentType[] {
  return [KerjaKerukDocumentType.IzinUsahaPokok];
}

export function getPerpanjanganKerjaKerukGenerated(): KerjaKerukDocumentType[] {
  return [
    KerjaKerukDocumentType.Invoice,
    KerjaKerukDocumentType.Receipt,
    KerjaKerukDocumentType.SuratIjin,
  ];
}
