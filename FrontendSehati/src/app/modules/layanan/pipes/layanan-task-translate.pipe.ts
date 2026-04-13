import { Pipe, PipeTransform } from "@angular/core";
import { BeritaAcaraPembangunanTersusTask } from "@app/core/models/gen/beritaAcaraPembangunanTersusTask";
import { BeritaAcaraPembangunanTuksTask } from "@app/core/models/gen/beritaAcaraPembangunanTuksTask";
import { BeritaAcaraPengembanganTersusTask } from "@app/core/models/gen/beritaAcaraPengembanganTersusTask";
import { BeritaAcaraPengembanganTuksTask } from "@app/core/models/gen/beritaAcaraPengembanganTuksTask";
import { BeritaAcaraPengoperasianTersusTask } from "@app/core/models/gen/beritaAcaraPengoperasianTersusTask";
import { BeritaAcaraPengoperasianTuksTask } from "@app/core/models/gen/beritaAcaraPengoperasianTuksTask";
import { BeritaAcaraPenyesuaianTersusTask } from "@app/core/models/gen/beritaAcaraPenyesuaianTersusTask";
import { BeritaAcaraPenyesuaianTuksTask } from "@app/core/models/gen/beritaAcaraPenyesuaianTuksTask";
import { BeritaAcaraPerpanjanganPembangunanTersusTask } from "@app/core/models/gen/beritaAcaraPerpanjanganPembangunanTersusTask";
import { BeritaAcaraPerpanjanganPembangunanTuksTask } from "@app/core/models/gen/beritaAcaraPerpanjanganPembangunanTuksTask";
import { BeritaAcaraPerpanjanganPengembanganTersusTask } from "@app/core/models/gen/beritaAcaraPerpanjanganPengembanganTersusTask";
import { BeritaAcaraPerpanjanganPengembanganTuksTask } from "@app/core/models/gen/beritaAcaraPerpanjanganPengembanganTuksTask";
import { BeritaAcaraPerpanjanganPengoperasianTersusTask } from "@app/core/models/gen/beritaAcaraPerpanjanganPengoperasianTersusTask";
import { BeritaAcaraPerpanjanganPengoperasianTuksTask } from "@app/core/models/gen/beritaAcaraPerpanjanganPengoperasianTuksTask";
import { KerjaKerukReklamasiTask } from "@app/core/models/gen/kerjaKerukReklamasiTask";
import { KerjaKerukTask } from "@app/core/models/gen/kerjaKerukTask";
import { KerjaReklamasiTask } from "@app/core/models/gen/kerjaReklamasiTask";
import { PemanfaatanGarisPantaiTask } from "@app/core/models/gen/pemanfaatanGarisPantaiTask";
import { PemanfaatanInstalasiPerairanTask } from "@app/core/models/gen/pemanfaatanInstalasiPerairanTask";
import { PembangunanInstalasiPerairanTask } from "@app/core/models/gen/pembangunanInstalasiPerairanTask";
import { PembangunanTersusTask } from "@app/core/models/gen/pembangunanTersusTask";
import { PembangunanTuksTask } from "@app/core/models/gen/pembangunanTuksTask";
import { PembongkaranInstalasiPerairanTask } from "@app/core/models/gen/pembongkaranInstalasiPerairanTask";
import { PengembanganTersusTask } from "@app/core/models/gen/pengembanganTersusTask";
import { PengembanganTuksTask } from "@app/core/models/gen/pengembanganTuksTask";
import { PengoperasianTersusTask } from "@app/core/models/gen/pengoperasianTersusTask";
import { PengoperasianTuksTask } from "@app/core/models/gen/pengoperasianTuksTask";
import { PenyesuaianTersusTask } from "@app/core/models/gen/penyesuaianTersusTask";
import { PenyesuaianTuksTask } from "@app/core/models/gen/penyesuaianTuksTask";
import { PerpanjanganKerjaKerukReklamasiTask } from "@app/core/models/gen/perpanjanganKerjaKerukReklamasiTask";
import { PerpanjanganKerjaKerukTask } from "@app/core/models/gen/perpanjanganKerjaKerukTask";
import { PerpanjanganKerjaReklamasiTask } from "@app/core/models/gen/perpanjanganKerjaReklamasiTask";
import { PerpanjanganPembangunanTersusTask } from "@app/core/models/gen/perpanjanganPembangunanTersusTask";
import { PerpanjanganPembangunanTuksTask } from "@app/core/models/gen/perpanjanganPembangunanTuksTask";
import { PerpanjanganPengembanganTersusTask } from "@app/core/models/gen/perpanjanganPengembanganTersusTask";
import { PerpanjanganPengembanganTuksTask } from "@app/core/models/gen/perpanjanganPengembanganTuksTask";
import { PerpanjanganPengoperasianTersusTask } from "@app/core/models/gen/perpanjanganPengoperasianTersusTask";
import { PerpanjanganPengoperasianTuksTask } from "@app/core/models/gen/perpanjanganPengoperasianTuksTask";
import { RsoTask } from "@app/core/models/gen/rsoTask";
import { SalvageTask } from "@app/core/models/gen/salvageTask";
import { SiukakTask } from "@app/core/models/gen/siukakTask";
import { SuttTask } from "@app/core/models/gen/suttTask";

@Pipe({
  name: 'layananTaskTranslate',
  pure: true
})
export class LayananTaskTranslatePipe implements PipeTransform {
  transform(item: string): string {
    if (item == null)
      return '';

    let translate = '';

    switch (item) {
      //#region ------------ BeritaAcaraPembangunanTersusTask -------------------
      case BeritaAcaraPembangunanTersusTask.AssignAuditDate:
        translate = 'Penentuan Tanggal Peninjauan';
        break;
      case BeritaAcaraPembangunanTersusTask.PortAuthorityVerification:
        translate = 'Verifikasi Penyelenggara Pelabuhan';
        break;
      case BeritaAcaraPembangunanTersusTask.NavigationDistrictVerification:
        translate = 'Verifikasi Distrik Navigasi';
        break;
      case BeritaAcaraPembangunanTersusTask.PortAuthorityApproval:
        translate = 'Persetujuan Final';
        break;
      //#endregion ------------ BeritaAcaraPembangunanTersusTask ----------------

      //#region ------------ PembangunanTersusTask -------------------
      case PembangunanTersusTask.EvaluatorApproval:
        translate = 'Verifikasi Evaluator';
        break;
      case PembangunanTersusTask.CoordinatorApproval:
        translate = 'Verifikasi Koordinator';
        break;
      case PembangunanTersusTask.KasubditApproval:
        translate = 'Verifikasi Kepala Sub Direktorat';
        break;
      case PembangunanTersusTask.DirekturApproval:
        translate = 'Verifikasi Direktur';
        break;
      case PembangunanTersusTask.KabagHukumApproval:
        translate = 'Verifikasi Kabag Hukum';
        break;
      case PembangunanTersusTask.DirjenApproval:
        translate = 'Persetujuan Dirjen';
        break;
      //#endregion ------------ PembangunanTersusTask ----------------

      //#region ------------ BeritaAcaraPengoperasianTersusTask -------------------
      case BeritaAcaraPengoperasianTersusTask.AssignAuditDate:
        translate = 'Penentuan Tanggal Peninjauan'
        break;
      case BeritaAcaraPengoperasianTersusTask.PortAuthorityVerification:
        translate = 'Verifikasi Penyelenggara Pelabuhan'
        break;
      case BeritaAcaraPengoperasianTersusTask.PortAuthorityApproval:
        translate = 'Persetujuan Final'
        break;
      //#endregion ------------ BeritaAcaraPengoperasianTersusTask ----------------

      //#region ------------ PengoperasianTersusTask -------------------
      case PengoperasianTersusTask.EvaluatorApproval:
        translate = 'Verifikasi Evaluator'
        break;
      case PengoperasianTersusTask.CoordinatorApproval:
        translate = 'Verifikasi Koordinator'
        break;
      case PengoperasianTersusTask.KasubditApproval:
        translate = 'Verifikasi Kepala Sub Direktorat'
        break;
      case PengoperasianTersusTask.KabagHukumApproval:
        translate = 'Verifikasi Kabag Hukum'
        break;
      case PengoperasianTersusTask.DirekturApproval:
        translate = 'Persetujuan Direktur'
        break;
      //#endregion ------------ PengoperasianTersusTask ----------------

      //#region ------------ BeritaAcaraPengembanganTersusTask -------------------
      case BeritaAcaraPengembanganTersusTask.AssignAuditDate:
        translate = 'Penentuan Tanggal Audit'
        break;
      case BeritaAcaraPengembanganTersusTask.PortAuthorityVerification:
        translate = 'Verifikasi Penyelenggara Pelabuhan'
        break;
      case BeritaAcaraPengembanganTersusTask.NavigationDistrictVerification:
        translate = 'Verifikasi Distrik Navigasi'
        break;
      case BeritaAcaraPengembanganTersusTask.PortAuthorityApproval:
        translate = 'Persetujuan Final'
        break;
      //#endregion ------------ BeritaAcaraPengembanganTersusTask ----------------

      //#region ------------ PengembanganTersusTask -------------------
      case PengembanganTersusTask.EvaluatorApproval:
        translate = 'Verifikasi Evaluator'
        break;
      case PengembanganTersusTask.CoordinatorApproval:
        translate = 'Verifikasi Koordinator'
        break;
      case PengembanganTersusTask.KasubditApproval:
        translate = 'Verifikasi Kepala Sub Direktorat'
        break;
      case PengembanganTersusTask.DirekturApproval:
        translate = 'Verifikasi Direktur'
        break;
      case PengembanganTersusTask.KabagHukumApproval:
        translate = 'Verifikasi Kabag Hukum'
        break;
      case PengembanganTersusTask.DirjenApproval:
        translate = 'Persetujuan Dirjen'
        break;
      //#endregion ------------ PengembanganTersusTask ----------------

      //#region ------------ BeritaAcaraPerpanjanganPengoperasianTersusTask -------------------
      case BeritaAcaraPerpanjanganPengoperasianTersusTask.AssignAuditDate:
        translate = 'Penentuan Tanggal Peninjauan'
        break;
      case BeritaAcaraPerpanjanganPengoperasianTersusTask.PortAuthorityVerification:
        translate = 'Verifikasi Penyelenggara Pelabuhan'
        break;
      case BeritaAcaraPerpanjanganPengoperasianTersusTask.PortAuthorityApproval:
        translate = 'Persetujuan Final'
        break;
      //#endregion ------------ BeritaAcaraPerpanjanganPengoperasianTersusTask ----------------

      //#region ------------ PerpanjanganPengoperasianTersusTask -------------------
      case PerpanjanganPengoperasianTersusTask.EvaluatorApproval:
        translate = 'Verifikasi Evaluator'
        break;
      case PerpanjanganPengoperasianTersusTask.CoordinatorApproval:
        translate = 'Verifikasi Koordinator'
        break;
      case PerpanjanganPengoperasianTersusTask.KasubditApproval:
        translate = 'Verifikasi Kepala Sub Direktorat'
        break;
      case PerpanjanganPengoperasianTersusTask.KabagHukumApproval:
        translate = 'Verifikasi Kabag Hukum'
        break;
      case PerpanjanganPengoperasianTersusTask.DirekturApproval:
        translate = 'Persetujuan Direktur'
        break;
      //#endregion ------------ PerpanjanganPengoperasianTersusTask ----------------

      //#region ------------ BeritaAcaraPerpanjanganPembangunanTersusTask -------------------
      case BeritaAcaraPerpanjanganPembangunanTersusTask.AssignAuditDate:
        translate = 'Penentuan Tanggal Peninjauan'
        break;
      case BeritaAcaraPerpanjanganPembangunanTersusTask.PortAuthorityVerification:
        translate = 'Verifikasi Penyelenggara Pelabuhan'
        break;
      case BeritaAcaraPerpanjanganPembangunanTersusTask.NavigationDistrictVerification:
        translate = 'Verifikasi Distrik Navigasi'
        break;
      case BeritaAcaraPerpanjanganPembangunanTersusTask.PortAuthorityApproval:
        translate = 'Persetujuan Final'
        break;
      //#endregion ------------ BeritaAcaraPerpanjanganPembangunanTersusTask ----------------

      //#region ------------ PerpanjanganPembangunanTersusTask -------------------
      case PerpanjanganPembangunanTersusTask.EvaluatorApproval:
        translate = 'Verifikasi Evaluator'
        break;
      case PerpanjanganPembangunanTersusTask.CoordinatorApproval:
        translate = 'Verifikasi Koordinator'
        break;
      case PerpanjanganPembangunanTersusTask.KasubditApproval:
        translate = 'Verifikasi Kepala Sub Direktorat'
        break;
      case PerpanjanganPembangunanTersusTask.DirekturApproval:
        translate = 'Verifikasi Direktur'
        break;
      case PerpanjanganPembangunanTersusTask.KabagHukumApproval:
        translate = 'Verifikasi Kabag Hukum'
        break;
      case PerpanjanganPembangunanTersusTask.DirjenApproval:
        translate = 'Persetujuan Dirjen'
        break;
      //#endregion ------------ PerpanjanganPembangunanTersusTask ----------------

      //#region ------------ BeritaAcaraPerpanjanganPengembanganTersusTask -------------------
      case BeritaAcaraPerpanjanganPengembanganTersusTask.AssignAuditDate:
        translate = 'Penentuan Tanggal Peninjauan'
        break;
      case BeritaAcaraPerpanjanganPengembanganTersusTask.PortAuthorityVerification:
        translate = 'Verifikasi Penyelenggara Pelabuhan'
        break;
      case BeritaAcaraPerpanjanganPengembanganTersusTask.NavigationDistrictVerification:
        translate = 'Verifikasi Distrik Navigasi'
        break;
      case BeritaAcaraPerpanjanganPengembanganTersusTask.PortAuthorityApproval:
        translate = 'Persetujuan Final'
        break;
      //#endregion ------------ BeritaAcaraPerpanjanganPengembanganTersusTask ----------------

      //#region ------------ PerpanjanganPengembanganTersusTask -------------------
      case PerpanjanganPengembanganTersusTask.EvaluatorApproval:
        translate = 'Verifikasi Evaluator'
        break;
      case PerpanjanganPengembanganTersusTask.CoordinatorApproval:
        translate = 'Verifikasi Koordinator'
        break;
      case PerpanjanganPengembanganTersusTask.KasubditApproval:
        translate = 'Verifikasi Kepala Sub Direktorat'
        break;
      case PerpanjanganPengembanganTersusTask.DirekturApproval:
        translate = 'Verifikasi Direktur'
        break;
      case PerpanjanganPengembanganTersusTask.KabagHukumApproval:
        translate = 'Verifikasi Kabag Hukum'
        break;
      case PerpanjanganPengembanganTersusTask.DirjenApproval:
        translate = 'Persetujuan Dirjen'
        break;
      //#endregion ------------ PerpanjanganPengembanganTersusTask ----------------

      //#region ------------ BeritaAcaraPenyesuaianTersusTask -------------------
      case BeritaAcaraPenyesuaianTersusTask.AssignAuditDate:
        translate = 'Penentuan Tanggal Peninjauan'
        break;
      case BeritaAcaraPenyesuaianTersusTask.PortAuthorityVerification:
        translate = 'Verifikasi Penyelenggara Pelabuhan'
        break;
      case BeritaAcaraPenyesuaianTersusTask.NavigationDistrictVerification:
        translate = 'Verifikasi Distrik Navigasi'
        break;
      case BeritaAcaraPenyesuaianTersusTask.PortAuthorityApproval:
        translate = 'Persetujuan Final'
        break;
      //#endregion ------------ BeritaAcaraPenyesuaianTersusTask ----------------

      //#region ------------ PenyesuaianTersusTask -------------------
      case PenyesuaianTersusTask.EvaluatorApproval:
        translate = 'Verifikasi Evaluator'
        break;
      case PenyesuaianTersusTask.CoordinatorApproval:
        translate = 'Verifikasi Koordinator'
        break;
      case PenyesuaianTersusTask.KasubditApproval:
        translate = 'Verifikasi Kepala Sub Direktorat'
        break;
      case PenyesuaianTersusTask.KabagHukumApproval:
        translate = 'Verifikasi Kabag Hukum'
        break;
      case PenyesuaianTersusTask.DirekturApproval:
        translate = 'Persetujuan Direktur'
        break;
      // pemindahan nya buat baru?
      //#endregion ------------ PenyesuaianTersusTask ----------------

      //#region ------------ BeritaAcaraPembangunanTuksTask -------------------
      case BeritaAcaraPembangunanTuksTask.AssignAuditDate:
        translate = 'Penentuan Tanggal Peninjauan';
        break;
      case BeritaAcaraPembangunanTuksTask.PortAuthorityVerification:
        translate = 'Verifikasi Penyelenggara Pelabuhan';
        break;
      case BeritaAcaraPembangunanTuksTask.NavigationDistrictVerification:
        translate = 'Verifikasi Distrik Navigasi';
        break;
      case BeritaAcaraPembangunanTuksTask.PortAuthorityApproval:
        translate = 'Persetujuan Final';
        break;
      //#endregion ------------ BeritaAcaraPembangunanTuksTask ----------------

      //#region ------------ PembangunanTuksTask -------------------
      case PembangunanTuksTask.EvaluatorApproval:
        translate = 'Verifikasi Evaluator';
        break;
      case PembangunanTuksTask.CoordinatorApproval:
        translate = 'Verifikasi Koordinator';
        break;
      case PembangunanTuksTask.KasubditApproval:
        translate = 'Verifikasi Kepala Sub Direktorat';
        break;
      case PembangunanTuksTask.DirekturApproval:
        translate = 'Verifikasi Direktur';
        break;
      case PembangunanTuksTask.KabagHukumApproval:
        translate = 'Verifikasi Kabag Hukum';
        break;
      case PembangunanTuksTask.DirjenApproval:
        translate = 'Persetujuan Dirjen';
        break;
      //#endregion ------------ PembangunanTuksTask ----------------

      //#region ------------ BeritaAcaraPengoperasianTuksTask -------------------
      case BeritaAcaraPengoperasianTuksTask.AssignAuditDate:
        translate = 'Penentuan Tanggal Peninjauan'
        break;
      case BeritaAcaraPengoperasianTuksTask.PortAuthorityVerification:
        translate = 'Verifikasi Penyelenggara Pelabuhan'
        break;
      case BeritaAcaraPengoperasianTuksTask.PortAuthorityApproval:
        translate = 'Persetujuan Final'
        break;
      //#endregion ------------ BeritaAcaraPengoperasianTuksTask ----------------

      //#region ------------ PengoperasianTuksTask -------------------
      case PengoperasianTuksTask.EvaluatorApproval:
        translate = 'Verifikasi Evaluator'
        break;
      case PengoperasianTuksTask.CoordinatorApproval:
        translate = 'Verifikasi Koordinator'
        break;
      case PengoperasianTuksTask.KasubditApproval:
        translate = 'Verifikasi Kepala Sub Direktorat'
        break;
      case PengoperasianTuksTask.KabagHukumApproval:
        translate = 'Verifikasi Kabag Hukum'
        break;
      case PengoperasianTuksTask.DirekturApproval:
        translate = 'Persetujuan Direktur'
        break;
      //#endregion ------------ PengoperasianTuksTask ----------------

      //#region ------------ BeritaAcaraPengembanganTuksTask -------------------
      case BeritaAcaraPengembanganTuksTask.AssignAuditDate:
        translate = 'Penentuan Tanggal Audit'
        break;
      case BeritaAcaraPengembanganTuksTask.PortAuthorityVerification:
        translate = 'Verifikasi Penyelenggara Pelabuhan'
        break;
      case BeritaAcaraPengembanganTuksTask.NavigationDistrictVerification:
        translate = 'Verifikasi Distrik Navigasi'
        break;
      case BeritaAcaraPengembanganTuksTask.PortAuthorityApproval:
        translate = 'Persetujuan Final'
        break;
      //#endregion ------------ BeritaAcaraPengembanganTuksTask ----------------

      //#region ------------ PengembanganTuksTask -------------------
      case PengembanganTuksTask.EvaluatorApproval:
        translate = 'Verifikasi Evaluator'
        break;
      case PengembanganTuksTask.CoordinatorApproval:
        translate = 'Verifikasi Koordinator'
        break;
      case PengembanganTuksTask.KasubditApproval:
        translate = 'Verifikasi Kepala Sub Direktorat'
        break;
      case PengembanganTuksTask.DirekturApproval:
        translate = 'Verifikasi Direktur'
        break;
      case PengembanganTuksTask.KabagHukumApproval:
        translate = 'Verifikasi Kabag Hukum'
        break;
      case PengembanganTuksTask.DirjenApproval:
        translate = 'Persetujuan Dirjen'
        break;
      //#endregion ------------ PengembanganTuksTask ----------------

      //#region ------------ BeritaAcaraPerpanjanganPengoperasianTuksTask -------------------
      case BeritaAcaraPerpanjanganPengoperasianTuksTask.AssignAuditDate:
        translate = 'Penentuan Tanggal Peninjauan'
        break;
      case BeritaAcaraPerpanjanganPengoperasianTuksTask.PortAuthorityVerification:
        translate = 'Verifikasi Penyelenggara Pelabuhan'
        break;
      case BeritaAcaraPerpanjanganPengoperasianTuksTask.PortAuthorityApproval:
        translate = 'Persetujuan Final'
        break;
      //#endregion ------------ BeritaAcaraPerpanjanganPengoperasianTuksTask ----------------

      //#region ------------ PerpanjanganPengoperasianTuksTask -------------------
      case PerpanjanganPengoperasianTuksTask.EvaluatorApproval:
        translate = 'Verifikasi Evaluator'
        break;
      case PerpanjanganPengoperasianTuksTask.CoordinatorApproval:
        translate = 'Verifikasi Koordinator'
        break;
      case PerpanjanganPengoperasianTuksTask.KasubditApproval:
        translate = 'Verifikasi Kepala Sub Direktorat'
        break;
      case PerpanjanganPengoperasianTuksTask.KabagHukumApproval:
        translate = 'Verifikasi Kabag Hukum'
        break;
      case PerpanjanganPengoperasianTuksTask.DirekturApproval:
        translate = 'Persetujuan Direktur'
        break;
      //#endregion ------------ PerpanjanganPengoperasianTuksTask ----------------

      //#region ------------ BeritaAcaraPerpanjanganPembangunanTuksTask -------------------
      case BeritaAcaraPerpanjanganPembangunanTuksTask.AssignAuditDate:
        translate = 'Penentuan Tanggal Peninjauan'
        break;
      case BeritaAcaraPerpanjanganPembangunanTuksTask.PortAuthorityVerification:
        translate = 'Verifikasi Penyelenggara Pelabuhan'
        break;
      case BeritaAcaraPerpanjanganPembangunanTuksTask.NavigationDistrictVerification:
        translate = 'Verifikasi Distrik Navigasi'
        break;
      case BeritaAcaraPerpanjanganPembangunanTuksTask.PortAuthorityApproval:
        translate = 'Persetujuan Final'
        break;
      //#endregion ------------ BeritaAcaraPerpanjanganPembangunanTuksTask ----------------

      //#region ------------ PerpanjanganPembangunanTuksTask -------------------
      case PerpanjanganPembangunanTuksTask.EvaluatorApproval:
        translate = 'Verifikasi Evaluator'
        break;
      case PerpanjanganPembangunanTuksTask.CoordinatorApproval:
        translate = 'Verifikasi Koordinator'
        break;
      case PerpanjanganPembangunanTuksTask.KasubditApproval:
        translate = 'Verifikasi Kepala Sub Direktorat'
        break;
      case PerpanjanganPembangunanTuksTask.DirekturApproval:
        translate = 'Verifikasi Direktur'
        break;
      case PerpanjanganPembangunanTuksTask.KabagHukumApproval:
        translate = 'Verifikasi Kabag Hukum'
        break;
      case PerpanjanganPembangunanTuksTask.DirjenApproval:
        translate = 'Persetujuan Dirjen'
        break;
      //#endregion ------------ PerpanjanganPembangunanTuksTask ----------------

      //#region ------------ BeritaAcaraPerpanjanganPengembanganTuksTask -------------------
      case BeritaAcaraPerpanjanganPengembanganTuksTask.AssignAuditDate:
        translate = 'Penentuan Tanggal Peninjauan'
        break;
      case BeritaAcaraPerpanjanganPengembanganTuksTask.PortAuthorityVerification:
        translate = 'Verifikasi Penyelenggara Pelabuhan'
        break;
      case BeritaAcaraPerpanjanganPengembanganTuksTask.NavigationDistrictVerification:
        translate = 'Verifikasi Distrik Navigasi'
        break;
      case BeritaAcaraPerpanjanganPengembanganTuksTask.PortAuthorityApproval:
        translate = 'Persetujuan Final'
        break;
      //#endregion ------------ BeritaAcaraPerpanjanganPengembanganTuksTask ----------------

      //#region ------------ PerpanjanganPengembanganTuksTask -------------------
      case PerpanjanganPengembanganTuksTask.EvaluatorApproval:
        translate = 'Verifikasi Evaluator'
        break;
      case PerpanjanganPengembanganTuksTask.CoordinatorApproval:
        translate = 'Verifikasi Koordinator'
        break;
      case PerpanjanganPengembanganTuksTask.KasubditApproval:
        translate = 'Verifikasi Kepala Sub Direktorat'
        break;
      case PerpanjanganPengembanganTuksTask.DirekturApproval:
        translate = 'Verifikasi Direktur'
        break;
      case PerpanjanganPengembanganTuksTask.KabagHukumApproval:
        translate = 'Verifikasi Kabag Hukum'
        break;
      case PerpanjanganPengembanganTuksTask.DirjenApproval:
        translate = 'Persetujuan Dirjen'
        break;
      //#endregion ------------ PerpanjanganPengembanganTuksTask ----------------

      //#region ------------ BeritaAcaraPenyesuaianTuksTask -------------------
      case BeritaAcaraPenyesuaianTuksTask.AssignAuditDate:
        translate = 'Penentuan Tanggal Peninjauan'
        break;
      case BeritaAcaraPenyesuaianTuksTask.PortAuthorityVerification:
        translate = 'Verifikasi Penyelenggara Pelabuhan'
        break;
      case BeritaAcaraPenyesuaianTuksTask.NavigationDistrictVerification:
        translate = 'Verifikasi Distrik Navigasi'
        break;
      case BeritaAcaraPenyesuaianTuksTask.PortAuthorityApproval:
        translate = 'Persetujuan Final'
        break;
      //#endregion ------------ BeritaAcaraPenyesuaianTuksTask ----------------

      //#region ------------ PenyesuaianTuksTask -------------------
      case PenyesuaianTuksTask.EvaluatorApproval:
        translate = 'Verifikasi Evaluator'
        break;
      case PenyesuaianTuksTask.CoordinatorApproval:
        translate = 'Verifikasi Koordinator'
        break;
      case PenyesuaianTuksTask.KasubditApproval:
        translate = 'Verifikasi Kepala Sub Direktorat'
        break;
      case PenyesuaianTuksTask.KabagHukumApproval:
        translate = 'Verifikasi Kabag Hukum'
        break;
      case PenyesuaianTuksTask.DirekturApproval:
        translate = 'Persetujuan Direktur'
        break;
      //#endregion ------------ PenyesuaianTuksTask ----------------

      //#region ------------ SiukakTask -------------------
      case SiukakTask.PtsaApproval:
        translate = 'Verifikasi PTSA'
        break;
      case SiukakTask.AssignEvaluator:
        translate = 'Penentuan Auditor'
        break;
      case SiukakTask.AssignAuditDate:
        translate = 'Penentuan Tanggal Peninjauan'
        break;
      case SiukakTask.EvaluatorVerification:
        translate = 'Verifikasi Auditor'
        break;
      case SiukakTask.KasiApproval:
        translate = 'Verifikasi Kasi'
        break;
      case SiukakTask.KasubditApproval:
        translate = 'Verifikasi Kasubdit'
        break;
      case SiukakTask.DirekturApproval:
        translate = 'Verifikasi Direktur'
        break;
      case SiukakTask.KabagHukumApproval:
        translate = 'Verifikasi Kabag Hukum'
        break;
      case SiukakTask.AssignPermitNumber:
        translate = 'Penentuan Nomor Izin'
        break;
      case SiukakTask.DirjenApproval:
        translate = 'Persetujuan Dirjen'
        break;
      case SiukakTask.DirjenSignature:
        translate = 'Tanda Tangan Elektrokik Dirjen'
        break;
      case SiukakTask.Finalize:
        translate = 'Finalisasi Izin'
        break;
      //#endregion ------------ SiukakTask ----------------

      //#region ------------ PemanfaatanGarisPantaiTask -------------------
      case PemanfaatanGarisPantaiTask.PortAuthorityVerification:
        translate = 'Verifikasi Penyelenggara'
        break;
      case PemanfaatanGarisPantaiTask.EvaluatorApproval:
        translate = 'Verifikasi Evaluator'
        break;
      case PemanfaatanGarisPantaiTask.CoordinatorApproval:
        translate = 'Verifikasi Koordinator'
        break;
      case PemanfaatanGarisPantaiTask.KasubditApproval:
        translate = 'Verifikasi Kasubdit'
        break;
      case PemanfaatanGarisPantaiTask.DirekturApproval:
        translate = 'Verifikasi Direktur'
        break;
      case PemanfaatanGarisPantaiTask.KabagHukumApproval:
        translate = 'Verifikasi Kabag Hukum'
        break;     
      case PemanfaatanGarisPantaiTask.DirjenApproval:
        translate = 'Persetujuan Dirjen'
        break;
      //#endregion ------------ PemanfaatanGarisPantaiTask ----------------

      //#region ------------ RsoTask -------------------
      case RsoTask.AssignAuditDate:
        translate = 'Penentuan Tanggal Presentasi'
        break;
      case RsoTask.PresentationUpload:
        translate = 'Unggah Berita Acara Presentasi'
        break;
      case RsoTask.EvaluatorApproval:
        translate = 'Verifikasi Evaluator'
        break;
      case RsoTask.CoordinatorApproval:
        translate = 'Verifikasi Koordinator'
        break;
      case RsoTask.KasubditApproval:
        translate = 'Verifikasi Kasubdit'
        break;
      case RsoTask.DirekturApproval:
        translate = 'Verifikasi Direktur'
        break;
      case RsoTask.KabagHukumApproval:
        translate = 'Verifikasi Kabag Hukum'
        break;
      case RsoTask.SesditApproval:
        translate = 'Verifikasi Sesdit'
        break;
      case RsoTask.DirjenApproval:
        translate = 'Persetujuan Dirjen'
        break;
      //#endregion ------------ RsoTask ----------------

      //#region ------------ SalvageTask -------------------
      case SalvageTask.EvaluatorApproval:
        translate = 'Verifikasi Evaluator'
        break;
      case SalvageTask.CoordinatorApproval:
        translate = 'Verifikasi Koordinator'
        break;
      case SalvageTask.KasubditApproval:
        translate = 'Verifikasi Kepala Sub Direktorat'
        break;
      case SalvageTask.DirekturApproval:
        translate = 'Persetujuan Direktur'
        break;
      //#endregion ------------ SalvageTask ----------------

      //#region ------------ PembangunanInstalasiPerairanTask -------------------
      case PembangunanInstalasiPerairanTask.EvaluatorApproval:
        translate = 'Verifikasi Evaluator'
        break;
      case PembangunanInstalasiPerairanTask.CoordinatorApproval:
        translate = 'Verifikasi Koordinator'
        break;
      case PembangunanInstalasiPerairanTask.KasubditApproval:
        translate = 'Verifikasi Kepala Sub Direktorat'
        break;
      case PembangunanInstalasiPerairanTask.DirekturApproval:
        translate = 'Verifikasi Direktur'
        break;
      case PembangunanInstalasiPerairanTask.KabagHukumApproval:
        translate = 'Verifikasi Kabag Hukum'
        break;
      case PembangunanInstalasiPerairanTask.SesditApproval:
        translate = 'Verifikasi Sekretaris Direktorat'
        break;
      case PembangunanInstalasiPerairanTask.DirjenApproval:
        translate = 'Persetujuan Dirjen'
        break;
      //#endregion ------------ PembangunanInstalasiPerairanTask ----------------

      //#region ------------ SuttTask -------------------
      case SuttTask.EvaluatorApproval:
        translate = 'Verifikasi Evaluator'
        break;
      case SuttTask.CoordinatorApproval:
        translate = 'Verifikasi Koordinator'
        break;
      case SuttTask.KasubditApproval:
        translate = 'Verifikasi Kepala Sub Direktorat'
        break;
      case SuttTask.DirekturApproval:
        translate = 'Verifikasi Direktur'
        break;
      case SuttTask.KabagHukumApproval:
        translate = 'Verifikasi Kabag Hukum'
        break;
      case SuttTask.SesditApproval:
        translate = 'Verifikasi Sekretaris Direktorat'
        break;
      case SuttTask.DirjenApproval:
        translate = 'Persetujuan Dirjen'
        break;
      //#endregion ------------ SuttTask ----------------

      //#region ------------ PemanfaatanInstalasiPerairanTask -------------------
      case PemanfaatanInstalasiPerairanTask.EvaluatorApproval:
        translate = 'Verifikasi Evaluator'
        break;
      case PemanfaatanInstalasiPerairanTask.CoordinatorApproval:
        translate = 'Verifikasi Koordinator'
        break;
      case PemanfaatanInstalasiPerairanTask.KasubditApproval:
        translate = 'Verifikasi Kepala Sub Direktorat'
        break;
      case PemanfaatanInstalasiPerairanTask.DirekturApproval:
        translate = 'Verifikasi Direktur'
        break;
      case PemanfaatanInstalasiPerairanTask.KabagHukumApproval:
        translate = 'Verifikasi Kabag Hukum'
        break;
      case PemanfaatanInstalasiPerairanTask.SesditApproval:
        translate = 'Verifikasi Sekretaris Direktorat'
        break;
      case PemanfaatanInstalasiPerairanTask.DirjenApproval:
        translate = 'Persetujuan Dirjen'
        break;
      //#endregion ------------ PemanfaatanInstalasiPerairanTask ----------------

      //#region ------------ PembongkaranInstalasiPerairanTask -------------------
      case PembongkaranInstalasiPerairanTask.EvaluatorApproval:
        translate = 'Verifikasi Evaluator'
        break;
      case PembongkaranInstalasiPerairanTask.CoordinatorApproval:
        translate = 'Verifikasi Koordinator'
        break;
      case PembongkaranInstalasiPerairanTask.KasubditApproval:
        translate = 'Verifikasi Kepala Sub Direktorat'
        break;
      case PembongkaranInstalasiPerairanTask.DirekturApproval:
        translate = 'Verifikasi Direktur'
        break;
      case PembongkaranInstalasiPerairanTask.KabagHukumApproval:
        translate = 'Verifikasi Kabag Hukum'
        break;
      case PembongkaranInstalasiPerairanTask.SesditApproval:
        translate = 'Verifikasi Sekretaris Direktorat'
        break;
      case PembongkaranInstalasiPerairanTask.DirjenApproval:
        translate = 'Persetujuan Dirjen'
        break;
      //#endregion ------------ PembongkaranInstalasiPerairanTask ----------------

      //#region ------------ KerjaKerukTask -------------------
      case KerjaKerukTask.AssignAuditDate:
        translate = 'Penentuan Tanggal Peninjauan'
        break;
      case KerjaKerukTask.EvaluatorApproval:
        translate = 'Verifikasi Evaluator'
        break;
      case KerjaKerukTask.CoordinatorApproval:
        translate = 'Verifikasi Koordinator'
        break;
      case KerjaKerukTask.KasubditApproval:
        translate = 'Verifikasi Kepala Sub Direktorat'
        break;
      case KerjaKerukTask.DirekturApproval:
        translate = 'Verifikasi Direktur'
        break;
      case KerjaKerukTask.KabagHukumApproval:
        translate = 'Verifikasi Kabag Hukum'
        break;
      case KerjaKerukTask.SesditApproval:
        translate = 'Verifikasi Sekretaris Direktorat'
        break;
      case KerjaKerukTask.DirjenApproval:
        translate = 'Persetujuan Dirjen'
        break;
      //#endregion ------------ KerjaKerukTask ----------------

      //#region ------------ KerjaReklamasiTask -------------------
      case KerjaReklamasiTask.AssignAuditDate:
        translate = 'Penentuan Tanggal Peninjauan'
        break;
      case KerjaReklamasiTask.EvaluatorApproval:
        translate = 'Verifikasi Evaluator'
        break;
      case KerjaReklamasiTask.CoordinatorApproval:
        translate = 'Verifikasi Koordinator'
        break;
      case KerjaReklamasiTask.KasubditApproval:
        translate = 'Verifikasi Kepala Sub Direktorat'
        break;
      case KerjaReklamasiTask.DirekturApproval:
        translate = 'Verifikasi Direktur'
        break;
      case KerjaReklamasiTask.KabagHukumApproval:
        translate = 'Verifikasi Kabag Hukum'
        break;
      case KerjaReklamasiTask.SesditApproval:
        translate = 'Verifikasi Sekretaris Direktorat'
        break;
      case KerjaReklamasiTask.DirjenApproval:
        translate = 'Persetujuan Dirjen'
        break;
      //#endregion ------------ KerjaReklamasiTask ----------------

      //#region ------------ KerjaKerukReklamasiTask -------------------
      case KerjaKerukReklamasiTask.AssignAuditDate:
        translate = 'Penentuan Tanggal Peninjauan'
        break;
      case KerjaKerukReklamasiTask.EvaluatorApproval:
        translate = 'Verifikasi Evaluator'
        break;
      case KerjaKerukReklamasiTask.CoordinatorApproval:
        translate = 'Verifikasi Koordinator'
        break;
      case KerjaKerukReklamasiTask.KasubditApproval:
        translate = 'Verifikasi Kepala Sub Direktorat'
        break;
      case KerjaKerukReklamasiTask.DirekturApproval:
        translate = 'Verifikasi Direktur'
        break;
      case KerjaKerukReklamasiTask.KabagHukumApproval:
        translate = 'Verifikasi Kabag Hukum'
        break;
      case KerjaKerukReklamasiTask.SesditApproval:
        translate = 'Verifikasi Sekretaris Direktorat'
        break;
      case KerjaKerukReklamasiTask.DirjenApproval:
        translate = 'Persetujuan Dirjen'
        break;
      //#endregion ------------ KerjaKerukReklamasiTask ----------------

      //#region ------------ PerpanjanganKerjaReklamasiTask -------------------
      case PerpanjanganKerjaReklamasiTask.AssignAuditDate:
        translate = 'Penentuan Tanggal Peninjauan'
        break;
      case PerpanjanganKerjaReklamasiTask.EvaluatorApproval:
        translate = 'Verifikasi Evaluator'
        break;
      case PerpanjanganKerjaReklamasiTask.CoordinatorApproval:
        translate = 'Verifikasi Koordinator'
        break;
      case PerpanjanganKerjaReklamasiTask.KasubditApproval:
        translate = 'Verifikasi Kepala Sub Direktorat'
        break;
      case PerpanjanganKerjaReklamasiTask.DirekturApproval:
        translate = 'Verifikasi Direktur'
        break;
      case PerpanjanganKerjaReklamasiTask.KabagHukumApproval:
        translate = 'Verifikasi Kabag Hukum'
        break;
      case PerpanjanganKerjaReklamasiTask.SesditApproval:
        translate = 'Verifikasi Sekretaris Direktorat'
        break;
      case PerpanjanganKerjaReklamasiTask.DirjenApproval:
        translate = 'Persetujuan Dirjen'
        break;
      //#endregion ------------ PerpanjanganKerjaReklamasiTask ----------------

      //#region ------------ PerpanjanganKerjaKerukTask -------------------
      case PerpanjanganKerjaKerukTask.AssignAuditDate:
        translate = 'Penentuan Tanggal Peninjauan'
        break;
      case PerpanjanganKerjaKerukTask.EvaluatorApproval:
        translate = 'Verifikasi Evaluator'
        break;
      case PerpanjanganKerjaKerukTask.CoordinatorApproval:
        translate = 'Verifikasi Koordinator'
        break;
      case PerpanjanganKerjaKerukTask.KasubditApproval:
        translate = 'Verifikasi Kepala Sub Direktorat'
        break;
      case PerpanjanganKerjaKerukTask.DirekturApproval:
        translate = 'Verifikasi Direktur'
        break;
      case PerpanjanganKerjaKerukTask.KabagHukumApproval:
        translate = 'Verifikasi Kabag Hukum'
        break;
      case PerpanjanganKerjaKerukTask.SesditApproval:
        translate = 'Verifikasi Sekretaris Direktorat'
        break;
      case PerpanjanganKerjaKerukTask.DirjenApproval:
        translate = 'Persetujuan Dirjen'
        break;
      //#endregion ------------ PerpanjanganKerjaKerukTask ----------------

      //#region ------------ PerpanjanganKerjaKerukReklamasiTask -------------------
      case PerpanjanganKerjaKerukReklamasiTask.AssignAuditDate:
        translate = 'Penentuan Tanggal Peninjauan'
        break;
      case PerpanjanganKerjaKerukReklamasiTask.EvaluatorApproval:
        translate = 'Verifikasi Evaluator'
        break;
      case PerpanjanganKerjaKerukReklamasiTask.CoordinatorApproval:
        translate = 'Verifikasi Koordinator'
        break;
      case PerpanjanganKerjaKerukReklamasiTask.KasubditApproval:
        translate = 'Verifikasi Kepala Sub Direktorat'
        break;
      case PerpanjanganKerjaKerukReklamasiTask.DirekturApproval:
        translate = 'Verifikasi Direktur'
        break;
      case PerpanjanganKerjaKerukReklamasiTask.KabagHukumApproval:
        translate = 'Verifikasi Kabag Hukum'
        break;
      case PerpanjanganKerjaKerukReklamasiTask.SesditApproval:
        translate = 'Verifikasi Sekretaris Direktorat'
        break;
      case PerpanjanganKerjaKerukReklamasiTask.DirjenApproval:
        translate = 'Persetujuan Dirjen'
        break;
      //#endregion ------------ PerpanjanganKerjaKerukReklamasiTask ----------------
    }

    return translate;
  }
}
