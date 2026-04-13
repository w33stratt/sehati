import { PembangunanInstalasiPerairanDocument } from '@app/core/models/gen/pembangunanInstalasiPerairanDocument';
import { PembangunanInstalasiPerairanDocumentType } from '@app/core/models/gen/pembangunanInstalasiPerairanDocumentType';
import { UploadType } from '@app/core/models/gen/uploadType';
import { PembangunanInstalasiPerairanService } from '@app/core/services/sehati/pembangunanInstalasiPerairan.service';
import {
  DocumentInfoType,
  DocumentUploadConfiguration,
} from '@app/modules/shared-layanan/components/document-upload/document-upload-configuration';
import { filterDocumentUploadConfigurations } from '../../helpers/document-config-filter';

export function getPembangunanInstalasiPerairanDocumentConfigurations(
  service: PembangunanInstalasiPerairanService,
  documents: PembangunanInstalasiPerairanDocument[] = [],
  includes: PembangunanInstalasiPerairanDocumentType[] = [],
): DocumentUploadConfiguration<PembangunanInstalasiPerairanDocumentType>[] {
  let uploadFn = service.uploadFileAsync.bind(service);
  let downloadFn = service.downloadAsync.bind(service);

  let configs = [
    {
      title: 'Surat Permohonan',
      data: documents.find(
        (e) => e.type === PembangunanInstalasiPerairanDocumentType.SuratPermohonan,
      ),
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.None,
      uploadType: UploadType.Document,
      documentType: PembangunanInstalasiPerairanDocumentType.SuratPermohonan,
      isRequired: true,
      uploadFn: uploadFn,
      downloadFn: downloadFn,
    },
    {
      title: 'Copy Akta Pendirian Perusahaan dari Notaris',
      data: documents.find(
        (e) => e.type === PembangunanInstalasiPerairanDocumentType.CopyAktaPendirian,
      ),
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.None,
      uploadType: UploadType.Document,
      documentType: PembangunanInstalasiPerairanDocumentType.CopyAktaPendirian,
      isRequired: true,
      uploadFn: uploadFn,
      downloadFn: downloadFn,
    },
    {
      title: 'Copy NPWP',
      data: documents.find((e) => e.type === PembangunanInstalasiPerairanDocumentType.CopyNPWP),
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.None,
      uploadType: UploadType.Document,
      documentType: PembangunanInstalasiPerairanDocumentType.CopyNPWP,
      isRequired: true,
      uploadFn: uploadFn,
      downloadFn: downloadFn,
    },
    {
      title: 'Copy Surat Keterangan Domisili Perusahaan',
      data: documents.find(
        (e) => e.type === PembangunanInstalasiPerairanDocumentType.CopyKeteranganDomisili,
      ),
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.None,
      uploadType: UploadType.Document,
      documentType: PembangunanInstalasiPerairanDocumentType.CopyKeteranganDomisili,
      isRequired: true,
      uploadFn: uploadFn,
      downloadFn: downloadFn,
    },
    {
      title: 'Berita Acara Peninjauan Lokasi Tim Terpadu',
      data: documents.find((e) => e.type === PembangunanInstalasiPerairanDocumentType.BAPeninjauan),
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.None,
      uploadType: UploadType.Document,
      documentType: PembangunanInstalasiPerairanDocumentType.BAPeninjauan,
      isRequired: true,
      uploadFn: uploadFn,
      downloadFn: downloadFn,
    },
    {
      title: 'Surat Penunjukan/Kuasa Direksi/Pimpinan Perusahaan Bila Dikuasakan',
      data: documents.find(
        (e) => e.type === PembangunanInstalasiPerairanDocumentType.SuratPenunjukan,
      ),
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.None,
      uploadType: UploadType.Document,
      documentType: PembangunanInstalasiPerairanDocumentType.SuratPenunjukan,
      isRequired: true,
      uploadFn: uploadFn,
      downloadFn: downloadFn,
    },
    {
      title: 'Pemohon Sebagai Penanggung Jawab',
      data: documents.find(
        (e) => e.type === PembangunanInstalasiPerairanDocumentType.PemohonAsPenanggungJawab,
      ),
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.None,
      uploadType: UploadType.Document,
      documentType: PembangunanInstalasiPerairanDocumentType.PemohonAsPenanggungJawab,
      isRequired: true,
      uploadFn: uploadFn,
      downloadFn: downloadFn,
    },
    {
      title:
        'Bersedia Melakukan Pembongkaran Jika Sudah Tidak Digunakan Lagi dan Wajib Menempatkan Uang di Bank Pemerintah sebagai Jaminan untuk Biaya Pembongkaran Instalasi Pipa/kabel/ Kabel Saluran Udara',
      data: documents.find(
        (e) => e.type === PembangunanInstalasiPerairanDocumentType.BersediaBongkar,
      ),
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.None,
      uploadType: UploadType.Document,
      documentType: PembangunanInstalasiPerairanDocumentType.BersediaBongkar,
      isRequired: true,
      uploadFn: uploadFn,
      downloadFn: downloadFn,
    },
    {
      title:
        'Lama Waktu Pemanfaatan dan Bersedia Bertanggung Jawab Jika Terjadi Kerugian Terhadap Pihak Lain Akibat Pelaksanaan Pembangunan Pipa/Kabel dan Keberadaan Pipa/Kabel',
      data: documents.find(
        (e) => e.type === PembangunanInstalasiPerairanDocumentType.LamaPemanfaatan,
      ),
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.None,
      uploadType: UploadType.Document,
      documentType: PembangunanInstalasiPerairanDocumentType.LamaPemanfaatan,
      isRequired: true,
      uploadFn: uploadFn,
      downloadFn: downloadFn,
    },
    {
      title:
        'Bukti Kerjasama (Kontrak Kerja) antara Pemilik dengan Representatif di Indonesia atau Bukti Penunjukan Perusahaan Nasional sebagai Representatif di Indonesia yang Bertanggung Jawab atas Instalasi Pipa atau Kabel Sesuai Jangka Waktu Pemanfaatan Pipa atau Kabel',
      data: documents.find(
        (e) => e.type === PembangunanInstalasiPerairanDocumentType.BuktiKerjasama,
      ),
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.None,
      uploadType: UploadType.Document,
      documentType: PembangunanInstalasiPerairanDocumentType.BuktiKerjasama,
      isRequired: false,
      uploadFn: uploadFn,
      downloadFn: downloadFn,
    },
    {
      title:
        'Surat Tidak Keberatan/Rekomendasi Dari Instansi Terkait Sesuai Ketentuan Perundang-Undangan',
      data: documents.find(
        (e) => e.type === PembangunanInstalasiPerairanDocumentType.SuratTidakKeberatan,
      ),
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.None,
      uploadType: UploadType.Document,
      documentType: PembangunanInstalasiPerairanDocumentType.SuratTidakKeberatan,
      isRequired: false,
      uploadFn: uploadFn,
      downloadFn: downloadFn,
    },
    {
      title: 'Posisi Geografis Jalur Bangunan/Instalasi',
      data: documents.find(
        (e) => e.type === PembangunanInstalasiPerairanDocumentType.PosisiGeografis,
      ),
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.None,
      uploadType: UploadType.Document,
      documentType: PembangunanInstalasiPerairanDocumentType.PosisiGeografis,
      isRequired: true,
      uploadFn: uploadFn,
      downloadFn: downloadFn,
    },
    {
      title: 'Data Bathimetry',
      data: documents.find((e) => e.type === PembangunanInstalasiPerairanDocumentType.Bathimetry),
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.None,
      uploadType: UploadType.Document,
      documentType: PembangunanInstalasiPerairanDocumentType.Bathimetry,
      isRequired: true,
      uploadFn: uploadFn,
      downloadFn: downloadFn,
    },
    {
      title: 'Data Hidrografy',
      data: documents.find((e) => e.type === PembangunanInstalasiPerairanDocumentType.Hidrografy),
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.None,
      uploadType: UploadType.Document,
      documentType: PembangunanInstalasiPerairanDocumentType.Hidrografy,
      isRequired: true,
      uploadFn: uploadFn,
      downloadFn: downloadFn,
    },
    {
      title: 'Data Jenis dan Kondisi Lapisan Dasar Perairan (Sub Soil)',
      data: documents.find(
        (e) => e.type === PembangunanInstalasiPerairanDocumentType.KondisiLapisanDasar,
      ),
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.None,
      uploadType: UploadType.Document,
      documentType: PembangunanInstalasiPerairanDocumentType.KondisiLapisanDasar,
      isRequired: true,
      uploadFn: uploadFn,
      downloadFn: downloadFn,
    },
    {
      title: 'Titik Koordinat Pendaratan (Landing Point)',
      data: documents.find(
        (e) => e.type === PembangunanInstalasiPerairanDocumentType.KondisiLapisanDasar,
      ),
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.None,
      uploadType: UploadType.Document,
      documentType: PembangunanInstalasiPerairanDocumentType.KoordinatPendaratan,
      isRequired: true,
      uploadFn: uploadFn,
      downloadFn: downloadFn,
    },
    {
      title: 'Jalur Titik Koordinat Instalasi',
      data: documents.find(
        (e) => e.type === PembangunanInstalasiPerairanDocumentType.KoordinatInstalasi,
      ),
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.None,
      uploadType: UploadType.Document,
      documentType: PembangunanInstalasiPerairanDocumentType.KoordinatInstalasi,
      isRequired: false,
      uploadFn: uploadFn,
      downloadFn: downloadFn,
    },
    {
      title: 'Perhitungan Teknis dan Gambar Desain Bangunan/Instalasi',
      data: documents.find(
        (e) => e.type === PembangunanInstalasiPerairanDocumentType.PerhitunganTeknis,
      ),
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.None,
      uploadType: UploadType.Document,
      documentType: PembangunanInstalasiPerairanDocumentType.PerhitunganTeknis,
      isRequired: true,
      uploadFn: uploadFn,
      downloadFn: downloadFn,
    },
    {
      title: 'Lama Waktu dan Jadwal Pelaksanaan Kegiatan',
      data: documents.find(
        (e) => e.type === PembangunanInstalasiPerairanDocumentType.LamaPelaksanaan,
      ),
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.None,
      uploadType: UploadType.Document,
      documentType: PembangunanInstalasiPerairanDocumentType.LamaPelaksanaan,
      isRequired: true,
      uploadFn: uploadFn,
      downloadFn: downloadFn,
    },
    {
      title: 'Metode Kerja dan Analisa Teknis',
      data: documents.find((e) => e.type === PembangunanInstalasiPerairanDocumentType.MetodeKerja),
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.None,
      uploadType: UploadType.Document,
      documentType: PembangunanInstalasiPerairanDocumentType.MetodeKerja,
      isRequired: true,
      uploadFn: uploadFn,
      downloadFn: downloadFn,
    },
    {
      title: 'Rekomendasi Aspek Keselamatan Pelayaran dari Penyelenggara Pelabuhan (KSOP/UPP)',
      data: documents.find(
        (e) => e.type === PembangunanInstalasiPerairanDocumentType.RekomendasiKeselamatan,
      ),
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.None,
      uploadType: UploadType.Document,
      documentType: PembangunanInstalasiPerairanDocumentType.RekomendasiKeselamatan,
      isRequired: true,
      uploadFn: uploadFn,
      downloadFn: downloadFn,
    },
    {
      title: 'Rekomendasi dari Distrik Navigasi Setempat',
      data: documents.find(
        (e) => e.type === PembangunanInstalasiPerairanDocumentType.RekomendasiDistrik,
      ),
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.None,
      uploadType: UploadType.Document,
      documentType: PembangunanInstalasiPerairanDocumentType.RekomendasiDistrik,
      isRequired: true,
      uploadFn: uploadFn,
      downloadFn: downloadFn,
    },
    {
      title: 'Dokumen Studi Lingkungan yang Mendapat Pengesahan Pejabat yang Berwenang',
      data: documents.find(
        (e) => e.type === PembangunanInstalasiPerairanDocumentType.StudiLingkungan,
      ),
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.None,
      uploadType: UploadType.Document,
      documentType: PembangunanInstalasiPerairanDocumentType.StudiLingkungan,
      isRequired: true,
      uploadFn: uploadFn,
      downloadFn: downloadFn,
    },
    {
      title:
        'Surat Tidak Keberatan Atas Persilangan Pipa atau Kabel yang Telah Terpasang (existing), Pemilik Konsesi (jika melintasi wilayah konsesi), daerah konservasi (jika melintasi) dan Latihan Militer',
      data: documents.find(
        (e) =>
          e.type === PembangunanInstalasiPerairanDocumentType.SuratTidakKeberatanPersilanganPipa,
      ),
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.None,
      uploadType: UploadType.Document,
      documentType: PembangunanInstalasiPerairanDocumentType.SuratTidakKeberatanPersilanganPipa,
      isRequired: false,
      uploadFn: uploadFn,
      downloadFn: downloadFn,
    },
    {
      title:
        'Tidak Dapat Memenuhi Persyaratan Penempatan : Di luar Wajib Alur Pelayaran Yang Telah ditetapkan Menteri, Di luar Daerah Wajib Pandu, dan Ditempatkan Sejajar dengan Instalasi Yang Telah Terpasang',
      data: documents.find(
        (e) => e.type === PembangunanInstalasiPerairanDocumentType.TidakMemenuhiSyaratPenempatan,
      ),
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.None,
      uploadType: UploadType.Document,
      documentType: PembangunanInstalasiPerairanDocumentType.TidakMemenuhiSyaratPenempatan,
      isRequired: false,
      uploadFn: uploadFn,
      downloadFn: downloadFn,
    },
    {
      title:
        'Tidak Dapat Memenuhi Persyaratan Pemendaman : Dasar Perairan Keras (Batu atau Karang) Persilangan dengan Instalasi Terpasang (Existing) Pengaruh Daya Hantar Daerah Lain Sesuai Ketentuan Peraturan Perundang-undangan',
      data: documents.find(
        (e) => e.type === PembangunanInstalasiPerairanDocumentType.TidakMemenuhiSyaratPemendaman,
      ),
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.None,
      uploadType: UploadType.Document,
      documentType: PembangunanInstalasiPerairanDocumentType.TidakMemenuhiSyaratPemendaman,
      isRequired: false,
      uploadFn: uploadFn,
      downloadFn: downloadFn,
    },
    {
      title:
        'Rekomendasi dari Pemda Setempat, dalam hal Landing Point (Pendaratan) Kabel atau Pipa',
      data: documents.find(
        (e) => e.type === PembangunanInstalasiPerairanDocumentType.RekomendasiPemda,
      ),
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.None,
      uploadType: UploadType.Document,
      documentType: PembangunanInstalasiPerairanDocumentType.RekomendasiPemda,
      isRequired: false,
      uploadFn: uploadFn,
      downloadFn: downloadFn,
    },
    {
      title: ' Berita Acara Hasil Peninjauan Lapangan',
      data: documents.find(
        (e) => e.type === PembangunanInstalasiPerairanDocumentType.BAPeninjauanLapangan,
      ),
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.None,
      uploadType: UploadType.Document,
      documentType: PembangunanInstalasiPerairanDocumentType.BAPeninjauanLapangan,
      isRequired: false,
      uploadFn: uploadFn,
      downloadFn: downloadFn,
    },

    {
      title: 'Dokumen Pendukung',
      data: documents.find((e) => e.type === PembangunanInstalasiPerairanDocumentType.Lainnya),
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.None,
      uploadType: UploadType.Document,
      documentType: PembangunanInstalasiPerairanDocumentType.Lainnya,
      isRequired: false,
      uploadFn: uploadFn,
      downloadFn: downloadFn,
    },
    {
      title: 'Surat Ijin',
      data: documents.find((e) => e.type === PembangunanInstalasiPerairanDocumentType.SuratIjin),
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.None,
      uploadType: UploadType.Document,
      documentType: PembangunanInstalasiPerairanDocumentType.SuratIjin,
      isRequired: false,
      uploadFn: null,
      downloadFn: downloadFn,
    },
    {
      title: 'Invoice',
      data: documents.find((e) => e.type === PembangunanInstalasiPerairanDocumentType.Invoice),
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.None,
      uploadType: UploadType.Document,
      documentType: PembangunanInstalasiPerairanDocumentType.Invoice,
      isRequired: false,
      uploadFn: null,
      downloadFn: downloadFn,
    },
    {
      title: 'Kwitansi',
      data: documents.find((e) => e.type === PembangunanInstalasiPerairanDocumentType.Receipt),
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.None,
      uploadType: UploadType.Document,
      documentType: PembangunanInstalasiPerairanDocumentType.Receipt,
      isRequired: false,
      uploadFn: null,
      downloadFn: downloadFn,
    },
    {
      title: 'Surat Izin Usaha Pokok (NIB Bersertifikat)',
      data: documents.find(
        (e) => e.type === PembangunanInstalasiPerairanDocumentType.IzinUsahaPokok,
      ),
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.None,
      uploadType: UploadType.Document,
      documentType: PembangunanInstalasiPerairanDocumentType.IzinUsahaPokok,
      isRequired: true,
      uploadFn: uploadFn,
      downloadFn: downloadFn,
    },
  ];

  let newConfigs = filterDocumentUploadConfigurations<PembangunanInstalasiPerairanDocumentType>(
    configs,
    documents,
    includes,
  );
  return newConfigs;
}

export function getAllSPembangunanInstalasiPerairanDocumentType(): PembangunanInstalasiPerairanDocumentType[] {
  return [
    PembangunanInstalasiPerairanDocumentType.SuratPermohonan,
    PembangunanInstalasiPerairanDocumentType.CopyNPWP,
    PembangunanInstalasiPerairanDocumentType.CopyAktaPendirian,
    PembangunanInstalasiPerairanDocumentType.CopyKeteranganDomisili,
    PembangunanInstalasiPerairanDocumentType.BAPeninjauan,
    PembangunanInstalasiPerairanDocumentType.SuratPenunjukan,
    PembangunanInstalasiPerairanDocumentType.IzinUsahaPokok,
    PembangunanInstalasiPerairanDocumentType.PemohonAsPenanggungJawab,
    PembangunanInstalasiPerairanDocumentType.BersediaBongkar,
    PembangunanInstalasiPerairanDocumentType.LamaPemanfaatan,
    PembangunanInstalasiPerairanDocumentType.MetodeKerja,
    PembangunanInstalasiPerairanDocumentType.BuktiKerjasama,
    PembangunanInstalasiPerairanDocumentType.SuratTidakKeberatan,
    PembangunanInstalasiPerairanDocumentType.PosisiGeografis,
    PembangunanInstalasiPerairanDocumentType.Bathimetry,
    PembangunanInstalasiPerairanDocumentType.Hidrografy,
    PembangunanInstalasiPerairanDocumentType.KondisiLapisanDasar,
    PembangunanInstalasiPerairanDocumentType.KoordinatPendaratan,
    PembangunanInstalasiPerairanDocumentType.KoordinatInstalasi,
    PembangunanInstalasiPerairanDocumentType.PerhitunganTeknis,
    PembangunanInstalasiPerairanDocumentType.LamaPelaksanaan,
    PembangunanInstalasiPerairanDocumentType.MetodeKerja,
    PembangunanInstalasiPerairanDocumentType.RekomendasiKeselamatan,
    PembangunanInstalasiPerairanDocumentType.RekomendasiDistrik,
    PembangunanInstalasiPerairanDocumentType.StudiLingkungan,
    PembangunanInstalasiPerairanDocumentType.SuratTidakKeberatanPersilanganPipa,
    PembangunanInstalasiPerairanDocumentType.TidakMemenuhiSyaratPenempatan,
    PembangunanInstalasiPerairanDocumentType.TidakMemenuhiSyaratPemendaman,
    PembangunanInstalasiPerairanDocumentType.RekomendasiPemda,
    PembangunanInstalasiPerairanDocumentType.BAPeninjauanLapangan,
    PembangunanInstalasiPerairanDocumentType.Lainnya,
    PembangunanInstalasiPerairanDocumentType.SuratIjin,
  ];
}

export function getSPembangunanInstalasiPerairanDokumenPersyaratanTypes(): PembangunanInstalasiPerairanDocumentType[] {
  return [
    PembangunanInstalasiPerairanDocumentType.SuratPermohonan,
    PembangunanInstalasiPerairanDocumentType.CopyNPWP,
    PembangunanInstalasiPerairanDocumentType.CopyAktaPendirian,
    PembangunanInstalasiPerairanDocumentType.CopyKeteranganDomisili,
    PembangunanInstalasiPerairanDocumentType.BAPeninjauan,
    PembangunanInstalasiPerairanDocumentType.SuratPenunjukan,
    PembangunanInstalasiPerairanDocumentType.IzinUsahaPokok,
  ];
}

export function getPembangunanInstalasiPerairanDokumenSuratPernyataanTypes(): PembangunanInstalasiPerairanDocumentType[] {
  return [
    PembangunanInstalasiPerairanDocumentType.PemohonAsPenanggungJawab,
    PembangunanInstalasiPerairanDocumentType.BersediaBongkar,
    PembangunanInstalasiPerairanDocumentType.LamaPemanfaatan,
  ];
}

export function getPembangunanInstalasiPerairanDokumenUntukIzinMembangunTypes(): PembangunanInstalasiPerairanDocumentType[] {
  return [
    PembangunanInstalasiPerairanDocumentType.BuktiKerjasama,
    PembangunanInstalasiPerairanDocumentType.SuratTidakKeberatan,
  ];
}

export function getPembangunanInstalasiPerairanDokumenHasilSurveyTypes(): PembangunanInstalasiPerairanDocumentType[] {
  return [
    PembangunanInstalasiPerairanDocumentType.PosisiGeografis,
    PembangunanInstalasiPerairanDocumentType.Bathimetry,
    PembangunanInstalasiPerairanDocumentType.Hidrografy,
    PembangunanInstalasiPerairanDocumentType.KondisiLapisanDasar,
    PembangunanInstalasiPerairanDocumentType.KoordinatPendaratan,
    PembangunanInstalasiPerairanDocumentType.KoordinatInstalasi,
  ];
}

export function getPembangunanInstalasiPerairanDokumenTeknisTypes(): PembangunanInstalasiPerairanDocumentType[] {
  return [
    PembangunanInstalasiPerairanDocumentType.PerhitunganTeknis,
    PembangunanInstalasiPerairanDocumentType.LamaPelaksanaan,
    PembangunanInstalasiPerairanDocumentType.MetodeKerja,
    PembangunanInstalasiPerairanDocumentType.RekomendasiKeselamatan,
    PembangunanInstalasiPerairanDocumentType.RekomendasiDistrik,
    PembangunanInstalasiPerairanDocumentType.StudiLingkungan,
    PembangunanInstalasiPerairanDocumentType.SuratTidakKeberatanPersilanganPipa,
  ];
}

export function getPembangunanInstalasiPerairanDokumenHasilKajianTypes(): PembangunanInstalasiPerairanDocumentType[] {
  return [
    PembangunanInstalasiPerairanDocumentType.TidakMemenuhiSyaratPenempatan,
    PembangunanInstalasiPerairanDocumentType.TidakMemenuhiSyaratPemendaman,
  ];
}

export function getPembangunanInstalasiPerairanDokumenDataPendukungTypes(): PembangunanInstalasiPerairanDocumentType[] {
  return [
    PembangunanInstalasiPerairanDocumentType.RekomendasiPemda,
    PembangunanInstalasiPerairanDocumentType.BAPeninjauanLapangan,
  ];
}

export function getPembangunanInstalasiPerairanDokumenLainnyaTypes(): PembangunanInstalasiPerairanDocumentType[] {
  return [PembangunanInstalasiPerairanDocumentType.Lainnya];
}

export function getPembangunanInstalasiPerairanGeneratedTypes(): PembangunanInstalasiPerairanDocumentType[] {
  return [
    PembangunanInstalasiPerairanDocumentType.Invoice,
    PembangunanInstalasiPerairanDocumentType.Receipt,
    PembangunanInstalasiPerairanDocumentType.SuratIjin,
  ];
}

export enum PembangunanInstalasiPerairanDocumentTypeEnabledProperties {
  None = 0,
  SuratPermohonan = 30,
  CopyNPWP = 40,
  CopyAktaPendirian = 50,
  CopyKeteranganDomisili = 60,
  BAPeninjauan = 70,
  SuratPenunjukan = 80,
  PemohonAsPenanggungJawab = 90,
  BersediaBongkar = 100,
  LamaPemanfaatan = 110,
  BuktiKerjasama = 120,
  SuratTidakKeberatan = 130,
  PosisiGeografis = 140,
  Bathimetry = 150,
  Hidrografy = 160,
  KondisiLapisanDasar = 170,
  KoordinatPendaratan = 180,
  KoordinatInstalasi = 190,
  PerhitunganTeknis = 200,
  LamaPelaksanaan = 210,
  MetodeKerja = 220,
  RekomendasiKeselamatan = 230,
  RekomendasiDistrik = 240,
  StudiLingkungan = 250,
  SuratTidakKeberatanPersilanganPipa = 260,
  TidakMemenuhiSyaratPenempatan = 270,
  TidakMemenuhiSyaratPemendaman = 280,
  RekomendasiPemda = 290,
  BAPeninjauanLapangan = 300,
  SuratIjin = 900,
  Lainnya = 999,
}
