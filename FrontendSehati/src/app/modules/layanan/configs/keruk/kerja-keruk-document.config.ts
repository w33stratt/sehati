import { KerjaKerukDocument } from '@app/core/models/gen/kerjaKerukDocument';
import { KerjaKerukDocumentType } from '@app/core/models/gen/kerjaKerukDocumentType';
import { UploadType } from '@app/core/models/gen/uploadType';
import { KerjaKerukService } from '@app/core/services/sehati/kerjaKeruk.service';
import {
  DocumentInfoType,
  DocumentUploadConfiguration,
} from '@app/modules/shared-layanan/components/document-upload/document-upload-configuration';
import { filterDocumentUploadConfigurations } from '../../helpers/document-config-filter';

export function getKerjaKerukDocumentConfigurations(
  service: KerjaKerukService,
  documents: KerjaKerukDocument[] = [],
  includes: KerjaKerukDocumentType[] = [],
): DocumentUploadConfiguration<KerjaKerukDocumentType>[] {
  let uploadFn = service.uploadFileAsync.bind(service);
  let downloadFn = service.downloadAsync.bind(service);

  let configs = [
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
      title: 'Peta Pengukuran Kedalaman Awal (Predredge sounding) lokasi Keruk',
      data: documents.find((e) => e.type === KerjaKerukDocumentType.PetaKedalaman),
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.None,
      uploadType: UploadType.Document,
      documentType: KerjaKerukDocumentType.PetaKedalaman,
      isRequired: true,
      uploadFn: uploadFn,
      downloadFn: downloadFn,
    },
    {
      title: 'Profil/Potongan Melintang dan Volume Kegiatan Kerja Keruk',
      data: documents.find((e) => e.type === KerjaKerukDocumentType.ProfilPotongan),
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.None,
      uploadType: UploadType.Document,
      documentType: KerjaKerukDocumentType.ProfilPotongan,
      isRequired: true,
      uploadFn: uploadFn,
      downloadFn: downloadFn,
    },
    {
      title: 'Alinyemen',
      data: documents.find((e) => e.type === KerjaKerukDocumentType.AlinyemenAlurPelayaran),
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.None,
      uploadType: UploadType.Document,
      documentType: KerjaKerukDocumentType.AlinyemenAlurPelayaran,
      isRequired: true,
      uploadFn: uploadFn,
      downloadFn: downloadFn,
    },
    {
      title: 'Kemiringan (Slope)',
      data: documents.find((e) => e.type === KerjaKerukDocumentType.KemiringanAlurPelayaran),
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.None,
      uploadType: UploadType.Document,
      documentType: KerjaKerukDocumentType.KemiringanAlurPelayaran,
      isRequired: true,
      uploadFn: uploadFn,
      downloadFn: downloadFn,
    },
    {
      title: 'Hasil Penyelidikan Tanah Daerah Yang Akan Dikeruk',
      data: documents.find((e) => e.type === KerjaKerukDocumentType.HasilPenyelidikanTanah),
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.None,
      uploadType: UploadType.Document,
      documentType: KerjaKerukDocumentType.HasilPenyelidikanTanah,
      isRequired: true,
      uploadFn: uploadFn,
      downloadFn: downloadFn,
    },
    {
      title: 'Hasil Pengamatan Arus Untuk Lokasi Pembuangan Hasil Pengerukan di laut',
      data: documents.find((e) => e.type === KerjaKerukDocumentType.HasilPengamatanArus),
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.None,
      uploadType: UploadType.Document,
      documentType: KerjaKerukDocumentType.HasilPengamatanArus,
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
      title: 'Dokumen Lingkungan yang Telah Disahkan oleh Pejabat yang Berwenang',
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
      title:
        'Persetujuan Usaha Pertambangan Dari Instansi Yang Berwenang untuk Kegiatan Kerja Keruk Dalam Rangka Penambangan',
      data: documents.find((e) => e.type === KerjaKerukDocumentType.PersetujuanUsahaPertambangan),
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.None,
      uploadType: UploadType.Document,
      documentType: KerjaKerukDocumentType.PersetujuanUsahaPertambangan,
      isRequired: false,
      uploadFn: uploadFn,
      downloadFn: downloadFn,
    },
    {
      title:
        'Pertimbangan Terhadap Aspek Keselamatan dan Keamanan Pelayaran Dari Syahbandar bersama-sama dengan Distrik Navigasi Setempat',
      data: documents.find((e) => e.type === KerjaKerukDocumentType.PertimbanganAspekKeselamatan),
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.None,
      uploadType: UploadType.Document,
      documentType: KerjaKerukDocumentType.PertimbanganAspekKeselamatan,
      isRequired: true,
      uploadFn: uploadFn,
      downloadFn: downloadFn,
    },
    {
      title:
        'Peta Laut yang Menggambarkan Lokasi Kegiatan kerja keruk dan lokasi Pembuangan Material Hasil Pengerukan',
      data: documents.find((e) => e.type === KerjaKerukDocumentType.PetaLautKerjaKeruk),
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.None,
      uploadType: UploadType.Document,
      documentType: KerjaKerukDocumentType.PetaLautKerjaKeruk,
      isRequired: true,
      uploadFn: uploadFn,
      downloadFn: downloadFn,
    },
    {
      title: 'Proposal Rencana Kegiatan Kerja Keruk',
      data: documents.find((e) => e.type === KerjaKerukDocumentType.ProposalRencanaKerjaKeruk),
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.None,
      uploadType: UploadType.Document,
      documentType: KerjaKerukDocumentType.ProposalRencanaKerjaKeruk,
      isRequired: true,
      uploadFn: uploadFn,
      downloadFn: downloadFn,
    },
    {
      title:
        'Dokumen Legalitas Status Pemilik Kegiatan (Izin Tersus, Izin TUKS, Dokumen Perjanjian Konsesi)',
      data: documents.find((e) => e.type === KerjaKerukDocumentType.DokumenLegalitasStatusPemilik),
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.None,
      uploadType: UploadType.Document,
      documentType: KerjaKerukDocumentType.DokumenLegalitasStatusPemilik,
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
  ];

  let newConfigs = filterDocumentUploadConfigurations<KerjaKerukDocumentType>(
    configs,
    documents,
    includes,
  );
  return newConfigs;
}

export function getKerjaKerukDocumentBeritaAcara(): KerjaKerukDocumentType[] {
  return [KerjaKerukDocumentType.DokumenBeritaAcara];
}
export function getKerjaKerukSuratPermohonan(): KerjaKerukDocumentType[] {
  return [KerjaKerukDocumentType.SuratPermohonan];
}

export function getKerjaKerukDokumenPersyaratanAdministrasi(): KerjaKerukDocumentType[] {
  return [KerjaKerukDocumentType.IzinUsahaPokok];
}

export function getKerjaKerukPersyaratanTeknis(): KerjaKerukDocumentType[] {
  return [
    KerjaKerukDocumentType.PetaKedalaman,
    KerjaKerukDocumentType.ProfilPotongan,
    KerjaKerukDocumentType.AlinyemenAlurPelayaran,
    KerjaKerukDocumentType.KemiringanAlurPelayaran,
    KerjaKerukDocumentType.HasilPenyelidikanTanah,
    KerjaKerukDocumentType.HasilPengamatanArus,
  ];
}

export function getKerjaKerukDokumenPersyaratan(): KerjaKerukDocumentType[] {
  return [
    KerjaKerukDocumentType.KontrakKerja,
    KerjaKerukDocumentType.DokumenLingkungan,
    KerjaKerukDocumentType.PersetujuanUsahaPertambangan,
    KerjaKerukDocumentType.PertimbanganAspekKeselamatan,
    KerjaKerukDocumentType.PetaLautKerjaKeruk,
    KerjaKerukDocumentType.ProposalRencanaKerjaKeruk,
    KerjaKerukDocumentType.DokumenLegalitasStatusPemilik,
    KerjaKerukDocumentType.DokumenPendukungLainnya,
  ];
}

export function getKerjaKerukGenerated(): KerjaKerukDocumentType[] {
  return [
    KerjaKerukDocumentType.Invoice,
    KerjaKerukDocumentType.Receipt,
    KerjaKerukDocumentType.SuratIjin,
  ];
}
