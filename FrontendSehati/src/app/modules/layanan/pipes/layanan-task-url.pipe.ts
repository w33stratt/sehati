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
import { EblankoTask } from "@app/core/models/gen/eblankoTask";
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
  name: 'layananTaskUrl',
  pure: true
})
export class LayananTaskUrlPipe implements PipeTransform {
  transform(item: string): string {
    if (item == null)
      return '';

    let url = '';

    switch (item) {
      //#region ------------ BeritaAcaraPembangunanTersusTask -------------------
      case BeritaAcaraPembangunanTersusTask.AssignAuditDate:
        url = '/layanan/tersus/pembangunan/berita-acara/assign-audit-date';
        break;
      case BeritaAcaraPembangunanTersusTask.PortAuthorityVerification:
        url = '/layanan/tersus/pembangunan/berita-acara/port-authority-verification';
        break;
      case BeritaAcaraPembangunanTersusTask.NavigationDistrictVerification:
        url = '/layanan/tersus/pembangunan/berita-acara/navigation-district-verification';
        break;
      case BeritaAcaraPembangunanTersusTask.PortAuthorityApproval:
        url = '/layanan/tersus/pembangunan/berita-acara/port-authority-approval';
        break;
      //#endregion ------------ BeritaAcaraPembangunanTersusTask ----------------      

      //#region ------------ PembangunanTersusTask -------------------
      case PembangunanTersusTask.EvaluatorApproval:
        url = '/layanan/tersus/pembangunan/permit/evaluator-approval';
        break;
      case PembangunanTersusTask.CoordinatorApproval:
        url = '/layanan/tersus/pembangunan/permit/coordinator-approval';
        break;
      case PembangunanTersusTask.KasubditApproval:
        url = '/layanan/tersus/pembangunan/permit/kasubdit-approval';
        break;
      case PembangunanTersusTask.DirekturApproval:
        url = '/layanan/tersus/pembangunan/permit/direktur-approval';
        break;
      case PembangunanTersusTask.KabagHukumApproval:
        url = '/layanan/tersus/pembangunan/permit/kabag-hukum-approval';
        break;
      case PembangunanTersusTask.DirjenApproval:
        url = '/layanan/tersus/pembangunan/permit/dirjen-approval';
        break;
      //#endregion ------------ PembangunanTersusTask ----------------

      //#region ------------ BeritaAcaraPengoperasianTersusTask -------------------
      case BeritaAcaraPengoperasianTersusTask.AssignAuditDate:
        url = '/layanan/tersus/pengoperasian/berita-acara/assign-audit-date'
        break;
      case BeritaAcaraPengoperasianTersusTask.PortAuthorityVerification:
        url = '/layanan/tersus/pengoperasian/berita-acara/port-authority-verification'
        break;
      case BeritaAcaraPengoperasianTersusTask.PortAuthorityApproval:
        url = '/layanan/tersus/pengoperasian/berita-acara/port-authority-approval'
        break;
      //#endregion ------------ BeritaAcaraPengoperasianTersusTask ----------------

      //#region ------------ PengoperasianTersusTask -------------------
      case PengoperasianTersusTask.EvaluatorApproval:
        url = '/layanan/tersus/pengoperasian/permit/evaluator-approval'
        break;
      case PengoperasianTersusTask.CoordinatorApproval:
        url = '/layanan/tersus/pengoperasian/permit/coordinator-approval'
        break;
      case PengoperasianTersusTask.KasubditApproval:
        url = '/layanan/tersus/pengoperasian/permit/kasubdit-approval'
        break;
      case PengoperasianTersusTask.KabagHukumApproval:
        url = '/layanan/tersus/pengoperasian/permit/kabag-hukum-approval'
        break;
      case PengoperasianTersusTask.DirekturApproval:
        url = '/layanan/tersus/pengoperasian/permit/direktur-approval'
        break;
      //#endregion ------------ PengoperasianTersusTask ----------------

      //#region ------------ BeritaAcaraPengembanganTersusTask -------------------
      case BeritaAcaraPengembanganTersusTask.AssignAuditDate:
        url = '/layanan/tersus/pengembangan/berita-acara/assign-audit-date'
        break;
      case BeritaAcaraPengembanganTersusTask.PortAuthorityVerification:
        url = '/layanan/tersus/pengembangan/berita-acara/port-authority-verification'
        break;
      case BeritaAcaraPengembanganTersusTask.NavigationDistrictVerification:
        url = '/layanan/tersus/pengembangan/berita-acara/navigation-district-verification'
        break;
      case BeritaAcaraPengembanganTersusTask.PortAuthorityApproval:
        url = '/layanan/tersus/pengembangan/berita-acara/port-authority-approval'
        break;
      //#endregion ------------ BeritaAcaraPengembanganTersusTask ----------------

      //#region ------------ PengembanganTersusTask -------------------
      case PengembanganTersusTask.EvaluatorApproval:
        url = '/layanan/tersus/pengembangan/permit/evaluator-approval'
        break;
      case PengembanganTersusTask.CoordinatorApproval:
        url = '/layanan/tersus/pengembangan/permit/coordinator-approval'
        break;
      case PengembanganTersusTask.KasubditApproval:
        url = '/layanan/tersus/pengembangan/permit/kasubdit-approval'
        break;
      case PengembanganTersusTask.DirekturApproval:
        url = '/layanan/tersus/pengembangan/permit/direktur-approval'
        break;
      case PengembanganTersusTask.KabagHukumApproval:
        url = '/layanan/tersus/pengembangan/permit/kabag-hukum-approval'
        break;
      case PengembanganTersusTask.DirjenApproval:
        url = '/layanan/tersus/pengembangan/permit/dirjen-approval'
        break;
      //#endregion ------------ PengembanganTersusTask ----------------

      //#region ------------ BeritaAcaraPerpanjanganPengoperasianTersusTask -------------------
      case BeritaAcaraPerpanjanganPengoperasianTersusTask.AssignAuditDate:
        url = '/layanan/tersus/perpanjangan/pengoperasian/berita-acara/assign-audit-date'
        break;
      case BeritaAcaraPerpanjanganPengoperasianTersusTask.PortAuthorityVerification:
        url = '/layanan/tersus/perpanjangan/pengoperasian/berita-acara/port-authority-verification'
        break;
      case BeritaAcaraPerpanjanganPengoperasianTersusTask.PortAuthorityApproval:
        url = '/layanan/tersus/perpanjangan/pengoperasian/berita-acara/port-authority-approval'
        break;
      //#endregion ------------ BeritaAcaraPerpanjanganPengoperasianTersusTask ----------------

      //#region ------------ PerpanjanganPengoperasianTersusTask -------------------
      case PerpanjanganPengoperasianTersusTask.EvaluatorApproval:
        url = '/layanan/tersus/perpanjangan/pengoperasian/permit/evaluator-approval'
        break;
      case PerpanjanganPengoperasianTersusTask.CoordinatorApproval:
        url = '/layanan/tersus/perpanjangan/pengoperasian/permit/coordinator-approval'
        break;
      case PerpanjanganPengoperasianTersusTask.KasubditApproval:
        url = '/layanan/tersus/perpanjangan/pengoperasian/permit/kasubdit-approval'
        break;
      case PerpanjanganPengoperasianTersusTask.KabagHukumApproval:
        url = '/layanan/tersus/perpanjangan/pengoperasian/permit/kabag-hukum-approval'
        break;
      case PerpanjanganPengoperasianTersusTask.DirekturApproval:
        url = '/layanan/tersus/perpanjangan/pengoperasian/permit/direktur-approval'
        break;
      //#endregion ------------ PerpanjanganPengoperasianTersusTask ----------------

      //#region ------------ BeritaAcaraPerpanjanganPembangunanTersusTask -------------------
      case BeritaAcaraPerpanjanganPembangunanTersusTask.AssignAuditDate:
        url = '/layanan/tersus/perpanjangan/pembangunan/berita-acara/assign-audit-date'
        break;
      case BeritaAcaraPerpanjanganPembangunanTersusTask.PortAuthorityVerification:
        url = '/layanan/tersus/perpanjangan/pembangunan/berita-acara/port-authority-verification'
        break;
      case BeritaAcaraPerpanjanganPembangunanTersusTask.NavigationDistrictVerification:
        url = '/layanan/tersus/perpanjangan/pembangunan/berita-acara/navigation-district-verification'
        break;
      case BeritaAcaraPerpanjanganPembangunanTersusTask.PortAuthorityApproval:
        url = '/layanan/tersus/perpanjangan/pembangunan/berita-acara/port-authority-approval'
        break;
      //#endregion ------------ BeritaAcaraPerpanjanganPembangunanTersusTask ----------------

      //#region ------------ PerpanjanganPembangunanTersusTask -------------------
      case PerpanjanganPembangunanTersusTask.EvaluatorApproval:
        url = '/layanan/tersus/perpanjangan/pembangunan/permit/evaluator-approval'
        break;
      case PerpanjanganPembangunanTersusTask.CoordinatorApproval:
        url = '/layanan/tersus/perpanjangan/pembangunan/permit/coordinator-approval'
        break;
      case PerpanjanganPembangunanTersusTask.KasubditApproval:
        url = '/layanan/tersus/perpanjangan/pembangunan/permit/kasubdit-approval'
        break;
      case PerpanjanganPembangunanTersusTask.DirekturApproval:
        url = '/layanan/tersus/perpanjangan/pembangunan/permit/direktur-approval'
        break;
      case PerpanjanganPembangunanTersusTask.KabagHukumApproval:
        url = '/layanan/tersus/perpanjangan/pembangunan/permit/kabag-hukum-approval'
        break;
      case PerpanjanganPembangunanTersusTask.DirjenApproval:
        url = '/layanan/tersus/perpanjangan/pembangunan/permit/dirjen-approval'
        break;
      //#endregion ------------ PerpanjanganPembangunanTersusTask ----------------

      //#region ------------ BeritaAcaraPerpanjanganPengembanganTersusTask -------------------
      case BeritaAcaraPerpanjanganPengembanganTersusTask.AssignAuditDate:
        url = '/layanan/tersus/perpanjangan/pengembangan/berita-acara/assign-audit-date'
        break;
      case BeritaAcaraPerpanjanganPengembanganTersusTask.PortAuthorityVerification:
        url = '/layanan/tersus/perpanjangan/pengembangan/berita-acara/port-authority-verification'
        break;
      case BeritaAcaraPerpanjanganPengembanganTersusTask.NavigationDistrictVerification:
        url = '/layanan/tersus/perpanjangan/pengembangan/berita-acara/navigation-district-verification'
        break;
      case BeritaAcaraPerpanjanganPengembanganTersusTask.PortAuthorityApproval:
        url = '/layanan/tersus/perpanjangan/pengembangan/berita-acara/port-authority-approval'
        break;
      //#endregion ------------ BeritaAcaraPerpanjanganPengembanganTersusTask ----------------

      //#region ------------ PerpanjanganPengembanganTersusTask -------------------
      case PerpanjanganPengembanganTersusTask.EvaluatorApproval:
        url = '/layanan/tersus/perpanjangan/pengembangan/permit/evaluator-approval'
        break;
      case PerpanjanganPengembanganTersusTask.CoordinatorApproval:
        url = '/layanan/tersus/perpanjangan/pengembangan/permit/coordinator-approval'
        break;
      case PerpanjanganPengembanganTersusTask.KasubditApproval:
        url = '/layanan/tersus/perpanjangan/pengembangan/permit/kasubdit-approval'
        break;
      case PerpanjanganPengembanganTersusTask.DirekturApproval:
        url = '/layanan/tersus/perpanjangan/pengembangan/permit/direktur-approval'
        break;
      case PerpanjanganPengembanganTersusTask.KabagHukumApproval:
        url = '/layanan/tersus/perpanjangan/pengembangan/permit/kabag-hukum-approval'
        break;
      case PerpanjanganPengembanganTersusTask.DirjenApproval:
        url = '/layanan/tersus/perpanjangan/pengembangan/permit/dirjen-approval'
        break;
      //#endregion ------------ PerpanjanganPengembanganTersusTask ----------------

      //#region ------------ BeritaAcaraPenyesuaianTersusTask -------------------
      case BeritaAcaraPenyesuaianTersusTask.AssignAuditDate:
        url = '/layanan/tersus/penyesuaian/berita-acara/assign-audit-date'
        break;
      case BeritaAcaraPenyesuaianTersusTask.PortAuthorityVerification:
        url = '/layanan/tersus/penyesuaian/berita-acara/port-authority-verification'
        break;
      case BeritaAcaraPenyesuaianTersusTask.NavigationDistrictVerification:
        url = '/layanan/tersus/penyesuaian/berita-acara/navigation-district-verification'
        break;
      case BeritaAcaraPenyesuaianTersusTask.PortAuthorityApproval:
        url = '/layanan/tersus/penyesuaian/berita-acara/port-authority-approval'
        break;
      //#endregion ------------ BeritaAcaraPenyesuaianTersusTask ----------------

      //#region ------------ PenyesuaianTersusTask -------------------
      case PenyesuaianTersusTask.EvaluatorApproval:
        url = '/layanan/tersus/penyesuaian/permit/evaluator-approval'
        break;
      case PenyesuaianTersusTask.CoordinatorApproval:
        url = '/layanan/tersus/penyesuaian/permit/coordinator-approval'
        break;
      case PenyesuaianTersusTask.KasubditApproval:
        url = '/layanan/tersus/penyesuaian/permit/kasubdit-approval'
        break;
      case PenyesuaianTersusTask.KabagHukumApproval:
        url = '/layanan/tersus/penyesuaian/permit/kabag-hukum-approval'
        break;
      case PenyesuaianTersusTask.DirekturApproval:
        url = '/layanan/tersus/penyesuaian/permit/direktur-approval'
        break;
      // pemindahan nya buat baru?
      //#endregion ------------ PenyesuaianTersusTask ----------------

      //#region ------------ BeritaAcaraPembangunanTuksTask -------------------
      case BeritaAcaraPembangunanTuksTask.AssignAuditDate:
        url = '/layanan/tuks/pembangunan/berita-acara/assign-audit-date';
        break;
      case BeritaAcaraPembangunanTuksTask.PortAuthorityVerification:
        url = '/layanan/tuks/pembangunan/berita-acara/port-authority-verification';
        break;
      case BeritaAcaraPembangunanTuksTask.NavigationDistrictVerification:
        url = '/layanan/tuks/pembangunan/berita-acara/navigation-district-verification';
        break;
      case BeritaAcaraPembangunanTuksTask.PortAuthorityApproval:
        url = '/layanan/tuks/pembangunan/berita-acara/port-authority-approval';
        break;
      //#endregion ------------ BeritaAcaraPembangunanTuksTask ----------------

      //#region ------------ PembangunanTuksTask -------------------
      case PembangunanTuksTask.EvaluatorApproval:
        url = '/layanan/tuks/pembangunan/permit/evaluator-approval';
        break;
      case PembangunanTuksTask.CoordinatorApproval:
        url = '/layanan/tuks/pembangunan/permit/coordinator-approval';
        break;
      case PembangunanTuksTask.KasubditApproval:
        url = '/layanan/tuks/pembangunan/permit/kasubdit-approval';
        break;
      case PembangunanTuksTask.DirekturApproval:
        url = '/layanan/tuks/pembangunan/permit/direktur-approval';
        break;
      case PembangunanTuksTask.KabagHukumApproval:
        url = '/layanan/tuks/pembangunan/permit/kabag-hukum-approval';
        break;
      case PembangunanTuksTask.DirjenApproval:
        url = '/layanan/tuks/pembangunan/permit/dirjen-approval';
        break;
      //#endregion ------------ PembangunanTuksTask ----------------

      //#region ------------ BeritaAcaraPengoperasianTuksTask -------------------
      case BeritaAcaraPengoperasianTuksTask.AssignAuditDate:
        url = '/layanan/tuks/pengoperasian/berita-acara/assign-audit-date'
        break;
      case BeritaAcaraPengoperasianTuksTask.PortAuthorityVerification:
        url = '/layanan/tuks/pengoperasian/berita-acara/port-authority-verification'
        break;
      case BeritaAcaraPengoperasianTuksTask.PortAuthorityApproval:
        url = '/layanan/tuks/pengoperasian/berita-acara/port-authority-approval'
        break;
      //#endregion ------------ BeritaAcaraPengoperasianTuksTask ----------------

      //#region ------------ PengoperasianTuksTask -------------------
      case PengoperasianTuksTask.EvaluatorApproval:
        url = '/layanan/tuks/pengoperasian/permit/evaluator-approval'
        break;
      case PengoperasianTuksTask.CoordinatorApproval:
        url = '/layanan/tuks/pengoperasian/permit/coordinator-approval'
        break;
      case PengoperasianTuksTask.KasubditApproval:
        url = '/layanan/tuks/pengoperasian/permit/kasubdit-approval'
        break;
      case PengoperasianTuksTask.KabagHukumApproval:
        url = '/layanan/tuks/pengoperasian/permit/kabag-hukum-approval'
        break;
      case PengoperasianTuksTask.DirekturApproval:
        url = '/layanan/tuks/pengoperasian/permit/direktur-approval'
        break;
      //#endregion ------------ PengoperasianTuksTask ----------------

      //#region ------------ BeritaAcaraPengembanganTuksTask -------------------
      case BeritaAcaraPengembanganTuksTask.AssignAuditDate:
        url = '/layanan/tuks/pengembangan/berita-acara/assign-audit-date'
        break;
      case BeritaAcaraPengembanganTuksTask.PortAuthorityVerification:
        url = '/layanan/tuks/pengembangan/berita-acara/port-authority-verification'
        break;
      case BeritaAcaraPengembanganTuksTask.NavigationDistrictVerification:
        url = '/layanan/tuks/pengembangan/berita-acara/navigation-district-verification'
        break;
      case BeritaAcaraPengembanganTuksTask.PortAuthorityApproval:
        url = '/layanan/tuks/pengembangan/berita-acara/port-authority-approval'
        break;
      //#endregion ------------ BeritaAcaraPengembanganTuksTask ----------------

      //#region ------------ PengembanganTuksTask -------------------
      case PengembanganTuksTask.EvaluatorApproval:
        url = '/layanan/tuks/pengembangan/permit/evaluator-approval'
        break;
      case PengembanganTuksTask.CoordinatorApproval:
        url = '/layanan/tuks/pengembangan/permit/coordinator-approval'
        break;
      case PengembanganTuksTask.KasubditApproval:
        url = '/layanan/tuks/pengembangan/permit/kasubdit-approval'
        break;
      case PengembanganTuksTask.DirekturApproval:
        url = '/layanan/tuks/pengembangan/permit/direktur-approval'
        break;
      case PengembanganTuksTask.KabagHukumApproval:
        url = '/layanan/tuks/pengembangan/permit/kabag-hukum-approval'
        break;
      case PengembanganTuksTask.DirjenApproval:
        url = '/layanan/tuks/pengembangan/permit/dirjen-approval'
        break;
      //#endregion ------------ PengembanganTuksTask ----------------

      //#region ------------ BeritaAcaraPerpanjanganPengoperasianTuksTask -------------------
      case BeritaAcaraPerpanjanganPengoperasianTuksTask.AssignAuditDate:
        url = '/layanan/tuks/perpanjangan/pengoperasian/berita-acara/assign-audit-date'
        break;
      case BeritaAcaraPerpanjanganPengoperasianTuksTask.PortAuthorityVerification:
        url = '/layanan/tuks/perpanjangan/pengoperasian/berita-acara/port-authority-verification'
        break;
      case BeritaAcaraPerpanjanganPengoperasianTuksTask.PortAuthorityApproval:
        url = '/layanan/tuks/perpanjangan/pengoperasian/berita-acara/port-authority-approval'
        break;
      //#endregion ------------ BeritaAcaraPerpanjanganPengoperasianTuksTask ----------------

      //#region ------------ PerpanjanganPengoperasianTuksTask -------------------
      case PerpanjanganPengoperasianTuksTask.EvaluatorApproval:
        url = '/layanan/tuks/perpanjangan/pengoperasian/permit/evaluator-approval'
        break;
      case PerpanjanganPengoperasianTuksTask.CoordinatorApproval:
        url = '/layanan/tuks/perpanjangan/pengoperasian/permit/coordinator-approval'
        break;
      case PerpanjanganPengoperasianTuksTask.KasubditApproval:
        url = '/layanan/tuks/perpanjangan/pengoperasian/permit/kasubdit-approval'
        break;
      case PerpanjanganPengoperasianTuksTask.KabagHukumApproval:
        url = '/layanan/tuks/perpanjangan/pengoperasian/permit/kabag-hukum-approval'
        break;
      case PerpanjanganPengoperasianTuksTask.DirekturApproval:
        url = '/layanan/tuks/perpanjangan/pengoperasian/permit/direktur-approval'
        break;
      //#endregion ------------ PerpanjanganPengoperasianTuksTask ----------------

      //#region ------------ BeritaAcaraPerpanjanganPembangunanTuksTask -------------------
      case BeritaAcaraPerpanjanganPembangunanTuksTask.AssignAuditDate:
        url = '/layanan/tuks/perpanjangan/pembangunan/berita-acara/assign-audit-date'
        break;
      case BeritaAcaraPerpanjanganPembangunanTuksTask.PortAuthorityVerification:
        url = '/layanan/tuks/perpanjangan/pembangunan/berita-acara/port-authority-verification'
        break;
      case BeritaAcaraPerpanjanganPembangunanTuksTask.NavigationDistrictVerification:
        url = '/layanan/tuks/perpanjangan/pembangunan/berita-acara/navigation-district-verification'
        break;
      case BeritaAcaraPerpanjanganPembangunanTuksTask.PortAuthorityApproval:
        url = '/layanan/tuks/perpanjangan/pembangunan/berita-acara/port-authority-approval'
        break;
      //#endregion ------------ BeritaAcaraPerpanjanganPembangunanTuksTask ----------------

      //#region ------------ PerpanjanganPembangunanTuksTask -------------------
      case PerpanjanganPembangunanTuksTask.EvaluatorApproval:
        url = '/layanan/tuks/perpanjangan/pembangunan/permit/evaluator-approval'
        break;
      case PerpanjanganPembangunanTuksTask.CoordinatorApproval:
        url = '/layanan/tuks/perpanjangan/pembangunan/permit/coordinator-approval'
        break;
      case PerpanjanganPembangunanTuksTask.KasubditApproval:
        url = '/layanan/tuks/perpanjangan/pembangunan/permit/kasubdit-approval'
        break;
      case PerpanjanganPembangunanTuksTask.DirekturApproval:
        url = '/layanan/tuks/perpanjangan/pembangunan/permit/direktur-approval'
        break;
      case PerpanjanganPembangunanTuksTask.KabagHukumApproval:
        url = '/layanan/tuks/perpanjangan/pembangunan/permit/kabag-hukum-approval'
        break;
      case PerpanjanganPembangunanTuksTask.DirjenApproval:
        url = '/layanan/tuks/perpanjangan/pembangunan/permit/dirjen-approval'
        break;
      //#endregion ------------ PerpanjanganPembangunanTuksTask ----------------

      //#region ------------ BeritaAcaraPerpanjanganPengembanganTuksTask -------------------
      case BeritaAcaraPerpanjanganPengembanganTuksTask.AssignAuditDate:
        url = '/layanan/tuks/perpanjangan/pengembangan/berita-acara/assign-audit-date'
        break;
      case BeritaAcaraPerpanjanganPengembanganTuksTask.PortAuthorityVerification:
        url = '/layanan/tuks/perpanjangan/pengembangan/berita-acara/port-authority-verification'
        break;
      case BeritaAcaraPerpanjanganPengembanganTuksTask.NavigationDistrictVerification:
        url = '/layanan/tuks/perpanjangan/pengembangan/berita-acara/navigation-district-verification'
        break;
      case BeritaAcaraPerpanjanganPengembanganTuksTask.PortAuthorityApproval:
        url = '/layanan/tuks/perpanjangan/pengembangan/berita-acara/port-authority-approval'
        break;
      //#endregion ------------ BeritaAcaraPerpanjanganPengembanganTuksTask ----------------

      //#region ------------ PerpanjanganPengembanganTuksTask -------------------
      case PerpanjanganPengembanganTuksTask.EvaluatorApproval:
        url = '/layanan/tuks/perpanjangan/pengembangan/permit/evaluator-approval'
        break;
      case PerpanjanganPengembanganTuksTask.CoordinatorApproval:
        url = '/layanan/tuks/perpanjangan/pengembangan/permit/coordinator-approval'
        break;
      case PerpanjanganPengembanganTuksTask.KasubditApproval:
        url = '/layanan/tuks/perpanjangan/pengembangan/permit/kasubdit-approval'
        break;
      case PerpanjanganPengembanganTuksTask.DirekturApproval:
        url = '/layanan/tuks/perpanjangan/pengembangan/permit/direktur-approval'
        break;
      case PerpanjanganPengembanganTuksTask.KabagHukumApproval:
        url = '/layanan/tuks/perpanjangan/pengembangan/permit/kabag-hukum-approval'
        break;
      case PerpanjanganPengembanganTuksTask.DirjenApproval:
        url = '/layanan/tuks/perpanjangan/pengembangan/permit/dirjen-approval'
        break;
      //#endregion ------------ PerpanjanganPengembanganTuksTask ----------------

      //#region ------------ BeritaAcaraPenyesuaianTuksTask -------------------
      case BeritaAcaraPenyesuaianTuksTask.AssignAuditDate:
        url = '/layanan/tuks/penyesuaian/berita-acara/assign-audit-date'
        break;
      case BeritaAcaraPenyesuaianTuksTask.PortAuthorityVerification:
        url = '/layanan/tuks/penyesuaian/berita-acara/port-authority-verification'
        break;
      case BeritaAcaraPenyesuaianTuksTask.NavigationDistrictVerification:
        url = '/layanan/tuks/penyesuaian/berita-acara/navigation-district-verification'
        break;
      case BeritaAcaraPenyesuaianTuksTask.PortAuthorityApproval:
        url = '/layanan/tuks/penyesuaian/berita-acara/port-authority-approval'
        break;
      //#endregion ------------ BeritaAcaraPenyesuaianTuksTask ----------------

      //#region ------------ PenyesuaianTuksTask -------------------
      case PenyesuaianTuksTask.EvaluatorApproval:
        url = '/layanan/tuks/penyesuaian/permit/evaluator-approval'
        break;
      case PenyesuaianTuksTask.CoordinatorApproval:
        url = '/layanan/tuks/penyesuaian/permit/coordinator-approval'
        break;
      case PenyesuaianTuksTask.KasubditApproval:
        url = '/layanan/tuks/penyesuaian/permit/kasubdit-approval'
        break;
      case PenyesuaianTuksTask.KabagHukumApproval:
        url = '/layanan/tuks/penyesuaian/permit/kabag-hukum-approval'
        break;
      case PenyesuaianTuksTask.DirekturApproval:
        url = '/layanan/tuks/penyesuaian/permit/direktur-approval'
        break;
      //#endregion ------------ PenyesuaianTuksTask ----------------

      //#region ------------ SiukakTask -------------------
      case SiukakTask.PtsaApproval:
        url = '/layanan/siukak/permit/ptsa-approval'
        break;
      case SiukakTask.AssignEvaluator:
        url = '/layanan/siukak/permit/assign-evaluator'
        break;
      case SiukakTask.AssignAuditDate:
        url = '/layanan/siukak/permit/assign-audit-date'
        break;
      case SiukakTask.EvaluatorVerification:
        url = '/layanan/siukak/permit/evaluator-verification'
        break;
      case SiukakTask.KasiApproval:
        url = '/layanan/siukak/permit/kasi-approval'
        break;
      case SiukakTask.KasubditApproval:
        url = '/layanan/siukak/permit/kasubdit-approval'
        break;
      case SiukakTask.DirekturApproval:
        url = '/layanan/siukak/permit/direktur-approval'
        break;
      case SiukakTask.KabagHukumApproval:
        url = '/layanan/siukak/permit/kabag-hukum-approval'
        break;
      case SiukakTask.AssignPermitNumber:
        url = '/layanan/siukak/permit/assign-permit-number'
        break;
      case SiukakTask.DirjenApproval:
        url = '/layanan/siukak/permit/dirjen-approval'
        break;
      case SiukakTask.DirjenSignature:
        url = '/layanan/siukak/permit/dirjen-signature'
        break;
      case SiukakTask.Finalize:
        url = '/layanan/siukak/permit/finalize'
        break;
      //#endregion ------------ SiukakTask ----------------

      //#region ------------ PemanfaatanGarisPantaiTask -------------------
      case PemanfaatanGarisPantaiTask.PortAuthorityVerification:
        url = '/layanan/garis-pantai/pemanfaatan/port-authority-verification'
        break;
      case PemanfaatanGarisPantaiTask.EvaluatorApproval:
        url = '/layanan/garis-pantai/pemanfaatan/evaluator-approval'
        break;
      case PemanfaatanGarisPantaiTask.CoordinatorApproval:
        url = '/layanan/garis-pantai/pemanfaatan/coordinator-approval'
        break;
      case PemanfaatanGarisPantaiTask.KasubditApproval:
        url = '/layanan/garis-pantai/pemanfaatan/kasubdit-approval'
        break;
      case PemanfaatanGarisPantaiTask.DirekturApproval:
        url = '/layanan/garis-pantai/pemanfaatan/direktur-approval'
        break;
      case PemanfaatanGarisPantaiTask.KabagHukumApproval:
        url = '/layanan/garis-pantai/pemanfaatan/kabag-hukum-approval'
        break;      
      case PemanfaatanGarisPantaiTask.DirjenApproval:
        url = '/layanan/garis-pantai/pemanfaatan/dirjen-approval'
        break;
      //#endregion ------------ PemanfaatanGarisPantaiTask ----------------

      //#region ------------ RsoTask -------------------
      case RsoTask.AssignAuditDate:
        url = '/layanan/rso/assign-audit-date'
        break;
      case RsoTask.PresentationUpload:
        url = '/layanan/rso/presentation-upload'
        break;
      case RsoTask.EvaluatorApproval:
        url = '/layanan/rso/evaluator-approval'
        break;
      case RsoTask.CoordinatorApproval:
        url = '/layanan/rso/coordinator-approval'
        break;
      case RsoTask.KasubditApproval:
        url = '/layanan/rso/kasubdit-approval'
        break;
      case RsoTask.DirekturApproval:
        url = '/layanan/rso/direktur-approval'
        break;
      case RsoTask.KabagHukumApproval:
        url = '/layanan/rso/kabag-hukum-approval'
        break;
      case RsoTask.SesditApproval:
        url = '/layanan/rso/sesdit-approval'
        break;
      case RsoTask.DirjenApproval:
        url = '/layanan/rso/dirjen-approval'
        break;
      //#endregion ------------ RsoTask ----------------

      //#region ------------ SalvageTask -------------------
      case SalvageTask.EvaluatorApproval:
        url = '/layanan/pba/salvage/evaluator-approval'
        break;
      case SalvageTask.CoordinatorApproval:
        url = '/layanan/pba/salvage/coordinator-approval'
        break;
      case SalvageTask.KasubditApproval:
        url = '/layanan/pba/salvage/kasubdit-approval'
        break;
      case SalvageTask.DirekturApproval:
        url = '/layanan/pba/salvage/direktur-approval'
        break;
      //#endregion ------------ SalvageTask ----------------

      //#region ------------ PembangunanInstalasiPerairanTask -------------------
      case PembangunanInstalasiPerairanTask.EvaluatorApproval:
        url = '/layanan/pba/membangun-bangunan-instalasi-perairan/evaluator-approval'
        break;
      case PembangunanInstalasiPerairanTask.CoordinatorApproval:
        url = '/layanan/pba/membangun-bangunan-instalasi-perairan/coordinator-approval'
        break;
      case PembangunanInstalasiPerairanTask.KasubditApproval:
        url = '/layanan/pba/membangun-bangunan-instalasi-perairan/kasubdit-approval'
        break;
      case PembangunanInstalasiPerairanTask.DirekturApproval:
        url = '/layanan/pba/membangun-bangunan-instalasi-perairan/direktur-approval'
        break;
      case PembangunanInstalasiPerairanTask.KabagHukumApproval:
        url = '/layanan/pba/membangun-bangunan-instalasi-perairan/kabag-hukum-approval'
        break;
      case PembangunanInstalasiPerairanTask.SesditApproval:
        url = '/layanan/pba/membangun-bangunan-instalasi-perairan/sesdit-approval'
        break;
      case PembangunanInstalasiPerairanTask.DirjenApproval:
        url = '/layanan/pba/membangun-bangunan-instalasi-perairan/dirjen-approval'
        break;
      //#endregion ------------ PembangunanInstalasiPerairanTask ----------------

      //#region ------------ SuttTask -------------------
      case SuttTask.EvaluatorApproval:
        url = '/layanan/pba/sutt/evaluator-approval'
        break;
      case SuttTask.CoordinatorApproval:
        url = '/layanan/pba/sutt/coordinator-approval'
        break;
      case SuttTask.KasubditApproval:
        url = '/layanan/pba/sutt/kasubdit-approval'
        break;
      case SuttTask.DirekturApproval:
        url = '/layanan/pba/sutt/direktur-approval'
        break;
      case SuttTask.KabagHukumApproval:
        url = '/layanan/pba/sutt/kabag-hukum-approval'
        break;
      case SuttTask.SesditApproval:
        url = '/layanan/pba/sutt/sesdit-approval'
        break;
      case SuttTask.DirjenApproval:
        url = '/layanan/pba/sutt/dirjen-approval'
        break;
      //#endregion ------------ SuttTask ----------------

      //#region ------------ PemanfaatanInstalasiPerairanTask -------------------
      case PemanfaatanInstalasiPerairanTask.EvaluatorApproval:
        url = '/layanan/pba/pemanfaatan-instalasi-perairan/evaluator-approval'
        break;
      case PemanfaatanInstalasiPerairanTask.CoordinatorApproval:
        url = '/layanan/pba/pemanfaatan-instalasi-perairan/coordinator-approval'
        break;
      case PemanfaatanInstalasiPerairanTask.KasubditApproval:
        url = '/layanan/pba/pemanfaatan-instalasi-perairan/kasubdit-approval'
        break;
      case PemanfaatanInstalasiPerairanTask.DirekturApproval:
        url = '/layanan/pba/pemanfaatan-instalasi-perairan/direktur-approval'
        break;
      case PemanfaatanInstalasiPerairanTask.KabagHukumApproval:
        url = '/layanan/pba/pemanfaatan-instalasi-perairan/kabag-hukum-approval'
        break;
      case PemanfaatanInstalasiPerairanTask.SesditApproval:
        url = '/layanan/pba/pemanfaatan-instalasi-perairan/sesdit-approval'
        break;
      case PemanfaatanInstalasiPerairanTask.DirjenApproval:
        url = '/layanan/pba/pemanfaatan-instalasi-perairan/dirjen-approval'
        break;
      //#endregion ------------ PemanfaatanInstalasiPerairanTask ----------------

      //#region ------------ PembongkaranInstalasiPerairanTask -------------------
      case PembongkaranInstalasiPerairanTask.EvaluatorApproval:
        url = '/layanan/pba/pembongkaran-instalasi-perairan/evaluator-approval'
        break;
      case PembongkaranInstalasiPerairanTask.CoordinatorApproval:
        url = '/layanan/pba/pembongkaran-instalasi-perairan/coordinator-approval'
        break;
      case PembongkaranInstalasiPerairanTask.KasubditApproval:
        url = '/layanan/pba/pembongkaran-instalasi-perairan/kasubdit-approval'
        break;
      case PembongkaranInstalasiPerairanTask.DirekturApproval:
        url = '/layanan/pba/pembongkaran-instalasi-perairan/direktur-approval'
        break;
      case PembongkaranInstalasiPerairanTask.KabagHukumApproval:
        url = '/layanan/pba/pembongkaran-instalasi-perairan/kabag-hukum-approval'
        break;
      case PembongkaranInstalasiPerairanTask.SesditApproval:
        url = '/layanan/pba/pembongkaran-instalasi-perairan/sesdit-approval'
        break;
      case PembongkaranInstalasiPerairanTask.DirjenApproval:
        url = '/layanan/pba/pembongkaran-instalasi-perairan/dirjen-approval'
        break;
      //#endregion ------------ PembongkaranInstalasiPerairanTask ----------------

      //#region ------------ KerjaKerukTask -------------------
      case KerjaKerukTask.AssignAuditDate:
        url = '/layanan/keruk/kerja-keruk/assign-audit-date'
        break;
      case KerjaKerukTask.EvaluatorApproval:
        url = '/layanan/keruk/kerja-keruk/evaluator-approval'
        break;
      case KerjaKerukTask.CoordinatorApproval:
        url = '/layanan/keruk/kerja-keruk/coordinator-approval'
        break;
      case KerjaKerukTask.KasubditApproval:
        url = '/layanan/keruk/kerja-keruk/kasubdit-approval'
        break;
      case KerjaKerukTask.DirekturApproval:
        url = '/layanan/keruk/kerja-keruk/direktur-approval'
        break;
      case KerjaKerukTask.KabagHukumApproval:
        url = '/layanan/keruk/kerja-keruk/kabag-hukum-approval'
        break;
      case KerjaKerukTask.SesditApproval:
        url = '/layanan/keruk/kerja-keruk/sesdit-approval'
        break;
      case KerjaKerukTask.DirjenApproval:
        url = '/layanan/keruk/kerja-keruk/dirjen-approval'
        break;
      //#endregion ------------ KerjaKerukTask ----------------

      //#region ------------ KerjaReklamasiTask -------------------
      case KerjaReklamasiTask.AssignAuditDate:
        url = '/layanan/keruk/kerja-reklamasi/assign-audit-date'
        break;
      case KerjaReklamasiTask.EvaluatorApproval:
        url = '/layanan/keruk/kerja-reklamasi/evaluator-approval'
        break;
      case KerjaReklamasiTask.CoordinatorApproval:
        url = '/layanan/keruk/kerja-reklamasi/coordinator-approval'
        break;
      case KerjaReklamasiTask.KasubditApproval:
        url = '/layanan/keruk/kerja-reklamasi/kasubdit-approval'
        break;
      case KerjaReklamasiTask.DirekturApproval:
        url = '/layanan/keruk/kerja-reklamasi/direktur-approval'
        break;
      case KerjaReklamasiTask.KabagHukumApproval:
        url = '/layanan/keruk/kerja-reklamasi/kabag-hukum-approval'
        break;
      case KerjaReklamasiTask.SesditApproval:
        url = '/layanan/keruk/kerja-reklamasi/sesdit-approval'
        break;
      case KerjaReklamasiTask.DirjenApproval:
        url = '/layanan/keruk/kerja-reklamasi/dirjen-approval'
        break;
      //#endregion ------------ KerjaReklamasiTask ----------------

      //#region ------------ KerjaKerukReklamasiTask -------------------
      case KerjaKerukReklamasiTask.AssignAuditDate:
        url = '/layanan/keruk/keruk-dan-reklamasi/assign-audit-date'
        break;
      case KerjaKerukReklamasiTask.EvaluatorApproval:
        url = '/layanan/keruk/keruk-dan-reklamasi/evaluator-approval'
        break;
      case KerjaKerukReklamasiTask.CoordinatorApproval:
        url = '/layanan/keruk/keruk-dan-reklamasi/coordinator-approval'
        break;
      case KerjaKerukReklamasiTask.KasubditApproval:
        url = '/layanan/keruk/keruk-dan-reklamasi/kasubdit-approval'
        break;
      case KerjaKerukReklamasiTask.DirekturApproval:
        url = '/layanan/keruk/keruk-dan-reklamasi/direktur-approval'
        break;
      case KerjaKerukReklamasiTask.KabagHukumApproval:
        url = '/layanan/keruk/keruk-dan-reklamasi/kabag-hukum-approval'
        break;
      case KerjaKerukReklamasiTask.SesditApproval:
        url = '/layanan/keruk/keruk-dan-reklamasi/sesdit-approval'
        break;
      case KerjaKerukReklamasiTask.DirjenApproval:
        url = '/layanan/keruk/keruk-dan-reklamasi/dirjen-approval'
        break;
      //#endregion ------------ KerjaKerukReklamasiTask ----------------

      //#region ------------ PerpanjanganKerjaReklamasiTask -------------------
      case PerpanjanganKerjaReklamasiTask.AssignAuditDate:
        url = '/layanan/keruk/perpanjangan-kerja-reklamasi/assign-audit-date'
        break;
      case PerpanjanganKerjaReklamasiTask.EvaluatorApproval:
        url = '/layanan/keruk/perpanjangan-kerja-reklamasi/evaluator-approval'
        break;
      case PerpanjanganKerjaReklamasiTask.CoordinatorApproval:
        url = '/layanan/keruk/perpanjangan-kerja-reklamasi/coordinator-approval'
        break;
      case PerpanjanganKerjaReklamasiTask.KasubditApproval:
        url = '/layanan/keruk/perpanjangan-kerja-reklamasi/kasubdit-approval'
        break;
      case PerpanjanganKerjaReklamasiTask.DirekturApproval:
        url = '/layanan/keruk/perpanjangan-kerja-reklamasi/direktur-approval'
        break;
      case PerpanjanganKerjaReklamasiTask.KabagHukumApproval:
        url = '/layanan/keruk/perpanjangan-kerja-reklamasi/kabag-hukum-approval'
        break;
      case PerpanjanganKerjaReklamasiTask.SesditApproval:
        url = '/layanan/keruk/perpanjangan-kerja-reklamasi/sesdit-approval'
        break;
      case PerpanjanganKerjaReklamasiTask.DirjenApproval:
        url = '/layanan/keruk/perpanjangan-kerja-reklamasi/dirjen-approval'
        break;
      //#endregion ------------ PerpanjanganKerjaReklamasiTask ----------------

      //#region ------------ PerpanjanganKerjaKerukTask -------------------
      case PerpanjanganKerjaKerukTask.AssignAuditDate:
        url = '/layanan/keruk/perpanjangan-kerja-keruk/assign-audit-date'
        break;
      case PerpanjanganKerjaKerukTask.EvaluatorApproval:
        url = '/layanan/keruk/perpanjangan-kerja-keruk/evaluator-approval'
        break;
      case PerpanjanganKerjaKerukTask.CoordinatorApproval:
        url = '/layanan/keruk/perpanjangan-kerja-keruk/coordinator-approval'
        break;
      case PerpanjanganKerjaKerukTask.KasubditApproval:
        url = '/layanan/keruk/perpanjangan-kerja-keruk/kasubdit-approval'
        break;
      case PerpanjanganKerjaKerukTask.DirekturApproval:
        url = '/layanan/keruk/perpanjangan-kerja-keruk/direktur-approval'
        break;
      case PerpanjanganKerjaKerukTask.KabagHukumApproval:
        url = '/layanan/keruk/perpanjangan-kerja-keruk/kabag-hukum-approval'
        break;
      case PerpanjanganKerjaKerukTask.SesditApproval:
        url = '/layanan/keruk/perpanjangan-kerja-keruk/sesdit-approval'
        break;
      case PerpanjanganKerjaKerukTask.DirjenApproval:
        url = '/layanan/keruk/perpanjangan-kerja-keruk/dirjen-approval'
        break;
      //#endregion ------------ PerpanjanganKerjaKerukTask ----------------

      //#region ------------ PerpanjanganKerjaKerukReklamasiTask -------------------
      case PerpanjanganKerjaKerukReklamasiTask.AssignAuditDate:
        url = '/layanan/keruk/perpanjangan-keruk-dan-reklamasi/assign-audit-date'
        break;
      case PerpanjanganKerjaKerukReklamasiTask.EvaluatorApproval:
        url = '/layanan/keruk/perpanjangan-keruk-dan-reklamasi/evaluator-approval'
        break;
      case PerpanjanganKerjaKerukReklamasiTask.CoordinatorApproval:
        url = '/layanan/keruk/perpanjangan-keruk-dan-reklamasi/coordinator-approval'
        break;
      case PerpanjanganKerjaKerukReklamasiTask.KasubditApproval:
        url = '/layanan/keruk/perpanjangan-keruk-dan-reklamasi/kasubdit-approval'
        break;
      case PerpanjanganKerjaKerukReklamasiTask.DirekturApproval:
        url = '/layanan/keruk/perpanjangan-keruk-dan-reklamasi/direktur-approval'
        break;
      case PerpanjanganKerjaKerukReklamasiTask.KabagHukumApproval:
        url = '/layanan/keruk/perpanjangan-keruk-dan-reklamasi/kabag-hukum-approval'
        break;
      case PerpanjanganKerjaKerukReklamasiTask.SesditApproval:
        url = '/layanan/keruk/perpanjangan-keruk-dan-reklamasi/sesdit-approval'
        break;
      case PerpanjanganKerjaKerukReklamasiTask.DirjenApproval:
        url = '/layanan/keruk/perpanjangan-keruk-dan-reklamasi/dirjen-approval'
        break;
      //#endregion ------------ PerpanjanganKerjaKerukReklamasiTask ----------------

      //#region ------------ EblankoTask -------------------
      case EblankoTask.OperatorVerification:
        url = '/layanan/eblanko/operator-approval'
        break;
      case EblankoTask.TreasurerApproval:
        url = '/layanan/eblanko/treasurer-approval'
        break;
      //#endregion ------------ RsoTask ----------------
    }

    return url;
  }
}
