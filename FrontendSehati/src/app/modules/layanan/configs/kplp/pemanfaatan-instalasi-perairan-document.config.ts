import { PemanfaatanInstalasiPerairanDocument } from '@app/core/models/gen/pemanfaatanInstalasiPerairanDocument';
import { PemanfaatanInstalasiPerairanDocumentType } from '@app/core/models/gen/pemanfaatanInstalasiPerairanDocumentType';
import { UploadType } from '@app/core/models/gen/uploadType';
import { PemanfaatanInstalasiPerairanService } from '@app/core/services/sehati/pemanfaatanInstalasiPerairan.service';
import {
  DocumentInfoType,
  DocumentUploadConfiguration,
} from '@app/modules/shared-layanan/components/document-upload/document-upload-configuration';
import { filterDocumentUploadConfigurations } from '../../helpers/document-config-filter';

export function getPemanfaatanInstalasiPerairanDocumentConfigurations(
  service: PemanfaatanInstalasiPerairanService,
  documents: PemanfaatanInstalasiPerairanDocument[] = [],
  includes: PemanfaatanInstalasiPerairanDocumentType[] = [],
): DocumentUploadConfiguration<PemanfaatanInstalasiPerairanDocumentType>[] {
  let uploadFn = service.uploadFileAsync.bind(service);
  let downloadFn = service.downloadAsync.bind(service);

  let configs = [
    {
      title: 'Surat Permohonan',
      data: documents.find(
        (e) => e.type === PemanfaatanInstalasiPerairanDocumentType.SuratPermohonan,
      ),
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.None,
      uploadType: UploadType.Document,
      documentType: PemanfaatanInstalasiPerairanDocumentType.SuratPermohonan,
      isRequired: true,
      uploadFn: uploadFn,
      downloadFn: downloadFn,
    },
    {
      title: 'Surat Penunjukkan/Kuasa Direksi/Pimpinan perusahaan bila dikuasakan',
      data: documents.find(
        (e) => e.type === PemanfaatanInstalasiPerairanDocumentType.SuratPenunjukan,
      ),
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.None,
      uploadType: UploadType.Document,
      documentType: PemanfaatanInstalasiPerairanDocumentType.SuratPenunjukan,
      isRequired: true,
      uploadFn: uploadFn,
      downloadFn: downloadFn,
    },
    {
      title: 'Salinan surat izin membangun bangunan atau instalasi pipa atau kabel',
      data: documents.find(
        (e) => e.type === PemanfaatanInstalasiPerairanDocumentType.CopySuratIzinMembangunPipaKabel,
      ),
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.None,
      uploadType: UploadType.Document,
      documentType: PemanfaatanInstalasiPerairanDocumentType.CopySuratIzinMembangunPipaKabel,
      isRequired: true,
      uploadFn: uploadFn,
      downloadFn: downloadFn,
    },
    {
      title: 'Hasil uji kelayakan bangunan atau instalasi pipa atau kabel',
      data: documents.find(
        (e) => e.type === PemanfaatanInstalasiPerairanDocumentType.UjiKelayakanPipaKabel,
      ),
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.None,
      uploadType: UploadType.Document,
      documentType: PemanfaatanInstalasiPerairanDocumentType.UjiKelayakanPipaKabel,
      isRequired: true,
      uploadFn: uploadFn,
      downloadFn: downloadFn,
    },
    {
      title:
        'Hasil Study Risk Assessment (SRA) yang telah dievakuasi oleh tim terpadu Kementerian Perhubungan',
      data: documents.find(
        (e) => e.type === PemanfaatanInstalasiPerairanDocumentType.SuratRiskAssessment,
      ),
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.None,
      uploadType: UploadType.Document,
      documentType: PemanfaatanInstalasiPerairanDocumentType.SuratRiskAssessment,
      isRequired: true,
      uploadFn: uploadFn,
      downloadFn: downloadFn,
    },
    {
      title: 'Untuk bangunan, pipa migas, kabel Kementerian ESDM',
      data: documents.find((e) => e.type === PemanfaatanInstalasiPerairanDocumentType.KabelEsdm),
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.None,
      uploadType: UploadType.Document,
      documentType: PemanfaatanInstalasiPerairanDocumentType.KabelEsdm,
      isRequired: false,
      uploadFn: uploadFn,
      downloadFn: downloadFn,
    },
    {
      title: 'Untuk Kabel Komunikasi (SKKL) Kementerian Komunikasi dan Informatika',
      data: documents.find((e) => e.type === PemanfaatanInstalasiPerairanDocumentType.KabelKominfo),
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.None,
      uploadType: UploadType.Document,
      documentType: PemanfaatanInstalasiPerairanDocumentType.KabelKominfo,
      isRequired: false,
      uploadFn: uploadFn,
      downloadFn: downloadFn,
    },
    {
      title:
        'Berita acara rapat koordinasi/finalisasi rencana pembongkaran bangunan atau instalasi pipa atau kabel bawah air',
      data: documents.find(
        (e) => e.type === PemanfaatanInstalasiPerairanDocumentType.BaKoordinasiPembokaran,
      ),
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.None,
      uploadType: UploadType.Document,
      documentType: PemanfaatanInstalasiPerairanDocumentType.BaKoordinasiPembokaran,
      isRequired: true,
      uploadFn: uploadFn,
      downloadFn: downloadFn,
    },
    {
      title: 'Dokumen Pendukung',
      data: documents.find((e) => e.type === PemanfaatanInstalasiPerairanDocumentType.Lainnya),
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.None,
      uploadType: UploadType.Document,
      documentType: PemanfaatanInstalasiPerairanDocumentType.Lainnya,
      isRequired: false,
      uploadFn: uploadFn,
      downloadFn: downloadFn,
    },
    {
      title: 'Surat Ijin',
      data: documents.find((e) => e.type === PemanfaatanInstalasiPerairanDocumentType.SuratIjin),
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.None,
      uploadType: UploadType.Document,
      documentType: PemanfaatanInstalasiPerairanDocumentType.SuratIjin,
      isRequired: false,
      uploadFn: null,
      downloadFn: downloadFn,
    },
    {
      title: 'Invoice',
      data: documents.find((e) => e.type === PemanfaatanInstalasiPerairanDocumentType.Invoice),
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.None,
      uploadType: UploadType.Document,
      documentType: PemanfaatanInstalasiPerairanDocumentType.Invoice,
      isRequired: false,
      uploadFn: null,
      downloadFn: downloadFn,
    },
    {
      title: 'Kwitansi',
      data: documents.find((e) => e.type === PemanfaatanInstalasiPerairanDocumentType.Receipt),
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.None,
      uploadType: UploadType.Document,
      documentType: PemanfaatanInstalasiPerairanDocumentType.Receipt,
      isRequired: false,
      uploadFn: null,
      downloadFn: downloadFn,
    },
    {
      title: 'Surat Izin Usaha Pokok (NIB Bersertifikat)',
      data: documents.find(
        (e) => e.type === PemanfaatanInstalasiPerairanDocumentType.IzinUsahaPokok,
      ),
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.None,
      uploadType: UploadType.Document,
      documentType: PemanfaatanInstalasiPerairanDocumentType.IzinUsahaPokok,
      isRequired: true,
      uploadFn: uploadFn,
      downloadFn: downloadFn,
    },
  ];

  let newConfigs = filterDocumentUploadConfigurations<PemanfaatanInstalasiPerairanDocumentType>(
    configs,
    documents,
    includes,
  );
  return newConfigs;
}

export function getPemanfaatanInstalasiPerairanDokumenPersyaratanTypes(): PemanfaatanInstalasiPerairanDocumentType[] {
  return [
    PemanfaatanInstalasiPerairanDocumentType.SuratPermohonan,
    PemanfaatanInstalasiPerairanDocumentType.SuratPenunjukan,
    PemanfaatanInstalasiPerairanDocumentType.CopySuratIzinMembangunPipaKabel,
    PemanfaatanInstalasiPerairanDocumentType.IzinUsahaPokok,
  ];
}

export function getPemanfaatanInstalasiPerairanDokumenTeknisTypes(): PemanfaatanInstalasiPerairanDocumentType[] {
  return [
    PemanfaatanInstalasiPerairanDocumentType.UjiKelayakanPipaKabel,
    PemanfaatanInstalasiPerairanDocumentType.SuratRiskAssessment,
  ];
}

export function getPemanfaatanInstalasiPerairanDokumenRekomendasiTypes(): PemanfaatanInstalasiPerairanDocumentType[] {
  return [
    PemanfaatanInstalasiPerairanDocumentType.KabelEsdm,
    PemanfaatanInstalasiPerairanDocumentType.KabelKominfo,
  ];
}

export function getPemanfaatanInstalasiPerairanDataDukungTypes(): PemanfaatanInstalasiPerairanDocumentType[] {
  return [PemanfaatanInstalasiPerairanDocumentType.BaKoordinasiPembokaran];
}

export function getPemanfaatanInstalasiPerairanDokumenLainnyaTypes(): PemanfaatanInstalasiPerairanDocumentType[] {
  return [PemanfaatanInstalasiPerairanDocumentType.Lainnya];
}

export function getPemanfaatanInstalasiPerairanGeneratedTypes(): PemanfaatanInstalasiPerairanDocumentType[] {
  return [
    PemanfaatanInstalasiPerairanDocumentType.Invoice,
    PemanfaatanInstalasiPerairanDocumentType.Receipt,
    PemanfaatanInstalasiPerairanDocumentType.SuratIjin,
  ];
}
