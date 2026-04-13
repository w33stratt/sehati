import { UploadType } from '@app/core/models/gen/uploadType';
import {
  DocumentInfoType,
  DocumentUploadConfiguration,
} from '@app/modules/shared-layanan/components/document-upload/document-upload-configuration';
import { filterDocumentUploadConfigurations } from '../../helpers/document-config-filter';
import { PemanfaatanGarisPantaiDocumentType } from '@app/core/models/gen/pemanfaatanGarisPantaiDocumentType';

export function getPemanfaatanGarisPantaiConfigurations(
  service: any,
  documents: any[] = [],
  includes: any[] = []
): DocumentUploadConfiguration<any>[] {
  let uploadFn = service.uploadFileAsync.bind(service);
  let downloadFn = service.downloadAsync.bind(service);

  let configs: DocumentUploadConfiguration<any>[] = [
    {
      title: 'IUP (Izin Usaha Pokok)',
      data: null,
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType:
        DocumentInfoType.Number |
        DocumentInfoType.Date |
        DocumentInfoType.Issuer |
        DocumentInfoType.Description |
        DocumentInfoType.ExpiredDate,
      uploadType: UploadType.Document,
      documentType: PemanfaatanGarisPantaiDocumentType.IzinUsahaPokok,
      isRequired: true,
      uploadFn: uploadFn,
      downloadFn: downloadFn,
    },
    {
      title: 'Surat Permohonan',
      data: null,
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.None,
      uploadType: UploadType.Document,
      documentType:
        PemanfaatanGarisPantaiDocumentType.SuratPermohonanPenyelenggaraPelabuhan,
      isRequired: true,
      uploadFn: uploadFn,
      downloadFn: downloadFn,
    },
    {
      title: 'Data Administrasi Badan Usaha (NIB)',
      data: null,
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.None,
      uploadType: UploadType.Document,
      documentType:
        PemanfaatanGarisPantaiDocumentType.DataAdministrasiBadanUsaha,
      isRequired: true,
      uploadFn: uploadFn,
      downloadFn: downloadFn,
    },
    {
      title: 'Akta Pendirian Perusahaan',
      data: null,
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.None,
      uploadType: UploadType.Document,
      documentType: PemanfaatanGarisPantaiDocumentType.AktaPendirianPerusahaan,
      isRequired: true,
      uploadFn: uploadFn,
      downloadFn: downloadFn,
    },
    {
      title: 'Gambar Tata Letak Fasilitas',
      data: null,
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.None,
      uploadType: UploadType.Document,
      documentType: PemanfaatanGarisPantaiDocumentType.GambarTataLetakFasilitas,
      isRequired: true,
      uploadFn: uploadFn,
      downloadFn: downloadFn,
    },
    {
      title: 'Dokumen Lingkungan Hidup',
      data: null,
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.None,
      uploadType: UploadType.Document,
      documentType: PemanfaatanGarisPantaiDocumentType.DokumenLingkunganHidup,
      isRequired: true,
      uploadFn: uploadFn,
      downloadFn: downloadFn,
    },
    {
      title: 'Rekomendasi Keselamatan Pelayaran',
      data: null,
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.None,
      uploadType: UploadType.Document,
      documentType:
        PemanfaatanGarisPantaiDocumentType.RekomendasiKeselamatanPelayaran,
      isRequired: true,
      uploadFn: uploadFn,
      downloadFn: downloadFn,
    },
    {
      title: 'Penetapan Tempat Penimbunan Kayu (TPK)',
      data: null,
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.None,
      uploadType: UploadType.Document,
      documentType: PemanfaatanGarisPantaiDocumentType.PenetapanTPK,
      isRequired: true,
      uploadFn: uploadFn,
      downloadFn: downloadFn,
    },
    {
      title: 'Dokumen Proyek yang Memanfaatkan Garis Pantai',
      data: null,
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.None,
      uploadType: UploadType.Document,
      documentType:
        PemanfaatanGarisPantaiDocumentType.DokumenProyekMemanfaatkanGarisPantai,
      isRequired: true,
      uploadFn: uploadFn,
      downloadFn: downloadFn,
    },
    {
      title: 'Izin Persetujuan Bangunan Gedung',
      data: null,
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.None,
      uploadType: UploadType.Document,
      documentType:
        PemanfaatanGarisPantaiDocumentType.IzinPersetujuanBangunanGedung,
      isRequired: false,
      uploadFn: uploadFn,
      downloadFn: downloadFn,
    },
    {
      title: 'Surat Ijin',
      data: null,
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.None,
      uploadType: UploadType.Document,
      documentType: PemanfaatanGarisPantaiDocumentType.SuratIjin,
      isRequired: false,
      uploadFn: uploadFn,
      downloadFn: downloadFn,
    },
  ];

  let newConfigs = filterDocumentUploadConfigurations<any>(
    configs,
    documents,
    includes
  );
  return newConfigs;
}
