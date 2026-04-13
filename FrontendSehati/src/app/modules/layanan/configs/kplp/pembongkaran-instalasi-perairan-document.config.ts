import { PembongkaranInstalasiPerairanDocument } from '@app/core/models/gen/pembongkaranInstalasiPerairanDocument';
import { PembongkaranInstalasiPerairanDocumentType } from '@app/core/models/gen/pembongkaranInstalasiPerairanDocumentType';
import { UploadType } from '@app/core/models/gen/uploadType';
import { PembongkaranInstalasiPerairanService } from '@app/core/services/sehati/pembongkaranInstalasiPerairan.service';
import {
  DocumentInfoType,
  DocumentUploadConfiguration,
} from '@app/modules/shared-layanan/components/document-upload/document-upload-configuration';
import { filterDocumentUploadConfigurations } from '../../helpers/document-config-filter';

export function getPembongkaranInstalasiPerairanDocumentConfigurations(
  service: PembongkaranInstalasiPerairanService,
  documents: PembongkaranInstalasiPerairanDocument[] = [],
  includes: PembongkaranInstalasiPerairanDocumentType[] = [],
): DocumentUploadConfiguration<PembongkaranInstalasiPerairanDocumentType>[] {
  let uploadFn = service.uploadFileAsync.bind(service);
  let downloadFn = service.downloadAsync.bind(service);

  let configs = [
    {
      title: 'Surat Permohonan',
      data: documents.find(
        (e) => e.type === PembongkaranInstalasiPerairanDocumentType.SuratPermohonan,
      ),
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.None,
      uploadType: UploadType.Document,
      documentType: PembongkaranInstalasiPerairanDocumentType.SuratPermohonan,
      isRequired: true,
      uploadFn: uploadFn,
      downloadFn: downloadFn,
    },
    {
      title: 'Surat Penunjukan/Kuasa Direksi/Pimpinan Bila Dikuasakan',
      data: documents.find(
        (e) => e.type === PembongkaranInstalasiPerairanDocumentType.SuratPenunjukan,
      ),
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.None,
      uploadType: UploadType.Document,
      documentType: PembongkaranInstalasiPerairanDocumentType.SuratPenunjukan,
      isRequired: true,
      uploadFn: uploadFn,
      downloadFn: downloadFn,
    },
    {
      title:
        'Salinan Surat Izin Membangun atau Memindahkan Bangunan atau Instalasi Pipa atau Kabel',
      data: documents.find(
        (e) =>
          e.type === PembongkaranInstalasiPerairanDocumentType.SuratTidakKeberatanPersilanganPipa,
      ),
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.None,
      uploadType: UploadType.Document,
      documentType: PembongkaranInstalasiPerairanDocumentType.SuratTidakKeberatanPersilanganPipa,
      isRequired: true,
      uploadFn: uploadFn,
      downloadFn: downloadFn,
    },
    {
      title: 'Penanggung jawab Kepemilikan/Aset',
      data: documents.find(
        (e) => e.type === PembongkaranInstalasiPerairanDocumentType.PemohonAsPenanggungJawab,
      ),
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.None,
      uploadType: UploadType.Document,
      documentType: PembongkaranInstalasiPerairanDocumentType.PemohonAsPenanggungJawab,
      isRequired: true,
      uploadFn: uploadFn,
      downloadFn: downloadFn,
    },
    {
      title:
        'Bersedia Bertanggung jawab Jika terjadi Kerugian Terhadap Pihak Lain Akibat Pelaksanaan Pembongkaran Bangunan dan Instalasi',
      data: documents.find(
        (e) => e.type === PembongkaranInstalasiPerairanDocumentType.BersediaBongkar,
      ),
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.None,
      uploadType: UploadType.Document,
      documentType: PembongkaranInstalasiPerairanDocumentType.BersediaBongkar,
      isRequired: true,
      uploadFn: uploadFn,
      downloadFn: downloadFn,
    },
    {
      title: 'Posisi Geografis Jalur Bangunan/Instalasi',
      data: documents.find(
        (e) => e.type === PembongkaranInstalasiPerairanDocumentType.PosisiGeografis,
      ),
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.None,
      uploadType: UploadType.Document,
      documentType: PembongkaranInstalasiPerairanDocumentType.PosisiGeografis,
      isRequired: true,
      uploadFn: uploadFn,
      downloadFn: downloadFn,
    },
    {
      title: 'Data Bathimetry',
      data: documents.find((e) => e.type === PembongkaranInstalasiPerairanDocumentType.Bathimetry),
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.None,
      uploadType: UploadType.Document,
      documentType: PembongkaranInstalasiPerairanDocumentType.Bathimetry,
      isRequired: true,
      uploadFn: uploadFn,
      downloadFn: downloadFn,
    },
    {
      title: 'Data Hidrografy',
      data: documents.find((e) => e.type === PembongkaranInstalasiPerairanDocumentType.Hidrografy),
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.None,
      uploadType: UploadType.Document,
      documentType: PembongkaranInstalasiPerairanDocumentType.Hidrografy,
      isRequired: true,
      uploadFn: uploadFn,
      downloadFn: downloadFn,
    },
    {
      title: 'Data Jenis dan Kondisi Lapisan Dasar Perairan (Sub Soil)',
      data: documents.find(
        (e) => e.type === PembongkaranInstalasiPerairanDocumentType.KondisiLapisanDasar,
      ),
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.None,
      uploadType: UploadType.Document,
      documentType: PembongkaranInstalasiPerairanDocumentType.KondisiLapisanDasar,
      isRequired: true,
      uploadFn: uploadFn,
      downloadFn: downloadFn,
    },
    {
      title: 'Gambar Desain Bangunan/Instalasi',
      data: documents.find(
        (e) => e.type === PembongkaranInstalasiPerairanDocumentType.GambarDesainBangunan,
      ),
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.None,
      uploadType: UploadType.Document,
      documentType: PembongkaranInstalasiPerairanDocumentType.GambarDesainBangunan,
      isRequired: true,
      uploadFn: uploadFn,
      downloadFn: downloadFn,
    },
    {
      title: 'Lama Waktu dan Jadwal Pelaksanaan Kegiatan',
      data: documents.find(
        (e) => e.type === PembongkaranInstalasiPerairanDocumentType.LamaPelaksanaan,
      ),
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.None,
      uploadType: UploadType.Document,
      documentType: PembongkaranInstalasiPerairanDocumentType.LamaPelaksanaan,
      isRequired: true,
      uploadFn: uploadFn,
      downloadFn: downloadFn,
    },
    {
      title: 'Metode Kerja dan Analisa Teknis',
      data: documents.find((e) => e.type === PembongkaranInstalasiPerairanDocumentType.MetodeKerja),
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.None,
      uploadType: UploadType.Document,
      documentType: PembongkaranInstalasiPerairanDocumentType.MetodeKerja,
      isRequired: true,
      uploadFn: uploadFn,
      downloadFn: downloadFn,
    },
    {
      title:
        'Standar Operasional Prosedur (SOP) Membongkar Yang Sudah Disetujui Instalasi Pembina Pemilik Bangunan atau Instalasi pipa/kabel',
      data: documents.find(
        (e) => e.type === PembongkaranInstalasiPerairanDocumentType.SOPPembongkaran,
      ),
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.None,
      uploadType: UploadType.Document,
      documentType: PembongkaranInstalasiPerairanDocumentType.SOPPembongkaran,
      isRequired: true,
      uploadFn: uploadFn,
      downloadFn: downloadFn,
    },
    {
      title: 'Lokasi Penyimpanan Hasil Pembongkaran Bangunan atau Instalasi',
      data: documents.find(
        (e) =>
          e.type === PembongkaranInstalasiPerairanDocumentType.LokasiPenyimpananHasilPembongkaran,
      ),
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.None,
      uploadType: UploadType.Document,
      documentType: PembongkaranInstalasiPerairanDocumentType.LokasiPenyimpananHasilPembongkaran,
      isRequired: true,
      uploadFn: uploadFn,
      downloadFn: downloadFn,
    },
    {
      title:
        'Berita Acara Rapat Koordinasi/Finalisasi Rencana Pembongkaran Bangunan atau Instalasi Pipa atau Kabel Bawah Air',
      data: documents.find(
        (e) => e.type === PembongkaranInstalasiPerairanDocumentType.BARapatKoordinasi,
      ),
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.None,
      uploadType: UploadType.Document,
      documentType: PembongkaranInstalasiPerairanDocumentType.BARapatKoordinasi,
      isRequired: true,
      uploadFn: uploadFn,
      downloadFn: downloadFn,
    },
    {
      title:
        'Rekomendasi dari Pemda setempat, dalam hal Landing Point (Pendaratan) Kabel atau Pipa',
      data: documents.find(
        (e) => e.type === PembongkaranInstalasiPerairanDocumentType.RekomendasiPemda,
      ),
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.None,
      uploadType: UploadType.Document,
      documentType: PembongkaranInstalasiPerairanDocumentType.RekomendasiPemda,
      isRequired: false,
      uploadFn: uploadFn,
      downloadFn: downloadFn,
    },
    {
      title: 'Berita Acara Hasil Peninjauan Risk Assesment dari Tim Teknis Terpadu Kemenhub',
      data: documents.find(
        (e) => e.type === PembongkaranInstalasiPerairanDocumentType.BARiskAssessment,
      ),
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.None,
      uploadType: UploadType.Document,
      documentType: PembongkaranInstalasiPerairanDocumentType.BARiskAssessment,
      isRequired: false,
      uploadFn: uploadFn,
      downloadFn: downloadFn,
    },
    {
      title: 'Dokumen Lainnya',
      data: documents.find((e) => e.type === PembongkaranInstalasiPerairanDocumentType.Lainnya),
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.None,
      uploadType: UploadType.Document,
      documentType: PembongkaranInstalasiPerairanDocumentType.Lainnya,
      isRequired: false,
      uploadFn: uploadFn,
      downloadFn: downloadFn,
    },
    {
      title: 'Surat Ijin',
      data: documents.find((e) => e.type === PembongkaranInstalasiPerairanDocumentType.SuratIjin),
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.None,
      uploadType: UploadType.Document,
      documentType: PembongkaranInstalasiPerairanDocumentType.SuratIjin,
      isRequired: false,
      uploadFn: null,
      downloadFn: downloadFn,
    },
    {
      title: 'Invoice',
      data: documents.find((e) => e.type === PembongkaranInstalasiPerairanDocumentType.Invoice),
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.None,
      uploadType: UploadType.Document,
      documentType: PembongkaranInstalasiPerairanDocumentType.Invoice,
      isRequired: false,
      uploadFn: null,
      downloadFn: downloadFn,
    },
    {
      title: 'Kwitansi',
      data: documents.find((e) => e.type === PembongkaranInstalasiPerairanDocumentType.Receipt),
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.None,
      uploadType: UploadType.Document,
      documentType: PembongkaranInstalasiPerairanDocumentType.Receipt,
      isRequired: false,
      uploadFn: null,
      downloadFn: downloadFn,
    },
    {
      title: 'Surat Izin Usaha Pokok (NIB Bersertifikat)',
      data: documents.find(
        (e) => e.type === PembongkaranInstalasiPerairanDocumentType.IzinUsahaPokok,
      ),
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.None,
      uploadType: UploadType.Document,
      documentType: PembongkaranInstalasiPerairanDocumentType.IzinUsahaPokok,
      isRequired: true,
      uploadFn: uploadFn,
      downloadFn: downloadFn,
    },
  ];

  let newConfigs = filterDocumentUploadConfigurations<PembongkaranInstalasiPerairanDocumentType>(
    configs,
    documents,
    includes,
  );
  return newConfigs;
}

export function getPembongkaranInstalasiPerairanDocumentPersyaratanTypes(): PembongkaranInstalasiPerairanDocumentType[] {
  return [
    PembongkaranInstalasiPerairanDocumentType.SuratPermohonan,
    PembongkaranInstalasiPerairanDocumentType.SuratPenunjukan,
    PembongkaranInstalasiPerairanDocumentType.SuratTidakKeberatanPersilanganPipa,
    PembongkaranInstalasiPerairanDocumentType.IzinUsahaPokok,
  ];
}

export function getPembongkaranInstalasiPerairanDocumentSuratPernyataanTypes(): PembongkaranInstalasiPerairanDocumentType[] {
  return [
    PembongkaranInstalasiPerairanDocumentType.PemohonAsPenanggungJawab,
    PembongkaranInstalasiPerairanDocumentType.BersediaBongkar,
  ];
}

export function getPembongkaranInstalasiPerairanDocumentHasilSurveyTypes(): PembongkaranInstalasiPerairanDocumentType[] {
  return [
    PembongkaranInstalasiPerairanDocumentType.PosisiGeografis,
    PembongkaranInstalasiPerairanDocumentType.Bathimetry,
    PembongkaranInstalasiPerairanDocumentType.Hidrografy,
    PembongkaranInstalasiPerairanDocumentType.KondisiLapisanDasar,
  ];
}

export function getPembongkaranInstalasiPerairanDocumentTeknisTypes(): PembongkaranInstalasiPerairanDocumentType[] {
  return [
    PembongkaranInstalasiPerairanDocumentType.GambarDesainBangunan,
    PembongkaranInstalasiPerairanDocumentType.LamaPelaksanaan,
    PembongkaranInstalasiPerairanDocumentType.MetodeKerja,
    PembongkaranInstalasiPerairanDocumentType.SOPPembongkaran,
    PembongkaranInstalasiPerairanDocumentType.LokasiPenyimpananHasilPembongkaran,
  ];
}

export function getPembongkaranInstalasiPerairanDocumentDataPendukungTypes(): PembongkaranInstalasiPerairanDocumentType[] {
  return [
    PembongkaranInstalasiPerairanDocumentType.BARapatKoordinasi,
    PembongkaranInstalasiPerairanDocumentType.RekomendasiPemda,
    PembongkaranInstalasiPerairanDocumentType.BARiskAssessment,
  ];
}

export function getPembongkaranInstalasiPerairanDokumentLainnyaTypes(): PembongkaranInstalasiPerairanDocumentType[] {
  return [PembongkaranInstalasiPerairanDocumentType.Lainnya];
}

export function getPembongkaranInstalasiPerairanDocumentTypesGeneratedTypes(): PembongkaranInstalasiPerairanDocumentType[] {
  return [
    PembongkaranInstalasiPerairanDocumentType.Invoice,
    PembongkaranInstalasiPerairanDocumentType.Receipt,
    PembongkaranInstalasiPerairanDocumentType.SuratIjin,
  ];
}
