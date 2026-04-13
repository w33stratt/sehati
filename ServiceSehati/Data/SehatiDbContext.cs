using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Identity.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore;
using Model;
using Model.Common;
using Model.Layanan.KerjaKeruk;
using Model.Layanan.KerjaKerukReklamasi;
using Model.Layanan.KerjaReklamasi;
using Model.Layanan.PemanfaatanGarisPantai;
using Model.Layanan.PemanfaatanInstalasiPerairan;
using Model.Layanan.PembangunanInstalasiPerairan;
using Model.Layanan.PembongkaranInstalasiPerairan;
using Model.Layanan.Salvage;
using Model.Layanan.Siukak;
using Model.Layanan.TERSUS.Base;
using Model.Layanan.TERSUS.Pembangunan;
using Model.Layanan.TERSUS.Pengembangan;
using Model.Layanan.TERSUS.Pengoperasian;
using Model.Layanan.TERSUS.Penyesuaian;
using Model.Layanan.TERSUS.PerpanjanganPembangunan;
using Model.Layanan.TERSUS.PerpanjanganPengembangan;
using Model.Layanan.TERSUS.PerpanjanganPengoperasian;
using Model.Layanan.TUKS.Base;
using Model.Layanan.TUKS.Pembangunan;
using Model.Layanan.TUKS.Pengembangan;
using Model.Layanan.TUKS.Pengoperasian;
using Model.Layanan.TUKS.Penyesuaian;
using Model.Layanan.TUKS.PerpanjanganPembangunan;
using Model.Layanan.TUKS.PerpanjanganPengembangan;
using Model.Layanan.TUKS.PerpanjanganPengoperasian;
using Model.Layanan.Sutt;
using Model.Oss;
using ServiceSehati.Services;
using System;
using System.Linq;
using System.Threading;
using System.Threading.Tasks;
using Model.Layanan.RSO;
using Model.Portal;
using Model.Layanan.EBLANKO;
using Model.Task;
using Model.Notification;

namespace ServiceSehati.Data
{
    public class SehatiDbContext : IdentityDbContext<SehatiUser>
    {
        private readonly UserResolverService userResolverService;
        public SehatiDbContext(
            DbContextOptions<SehatiDbContext> options,
            UserResolverService userResolverService
            ) : base(options)
        {
            this.userResolverService = userResolverService;
        }

        public DbSet<Region> Regions { get; set; }
        public DbSet<Company> Companies { get; set; }
        public DbSet<Employee> Employees { get; set; }
        public DbSet<Geometry> Geometries { get; set; }
        public DbSet<Dock> Docks { get; set; }
        public DbSet<DockCoordinate> DockCoordinates { get; set; }
        public DbSet<DockInfo> DockInfos { get; set; }
        public DbSet<LayananCounter> LayananCounters { get; set; }
        public DbSet<LayananTransfer> LayananTransfers { get; set; }
        public DbSet<LayananChecklist> LayananChecklists { get; set; }
        public DbSet<LayananCode> LayananCodes { get; set; }
        public DbSet<UnavailableUser> UnavailableUsers { get; set; }
        public DbSet<Vessel> Vessels { get; set; }
        public DbSet<Kbli> Kblis { get; set; }
        public DbSet<Notification> Notifications { get; set; }
        public DbSet<LayananTask> LayananTasks { get; set; }
        public DbSet<Signer> Signers { get; set; }
        public DbSet<EsignDocument> EsignDocuments { get; set; }
        public DbSet<EsignDocumentLog> EsignDocumentLogs { get; set; }

        public DbSet<Tariff> Tariffs { get; set; }
        public DbSet<LayananTariff> LayananTariffs { get; set; }
        public DbSet<SimponiBilling> SimponiBillings { get; set; }
        public DbSet<BillingCounter> BillingCounters { get; set; }
        public DbSet<Upload> Uploads { get; set; }
        public DbSet<Payment> Payments { get; set; }
        public DbSet<PaymentDetail> PaymentDetails { get; set; }

        public DbSet<OssLicenseLayananType> OssLicenseLayananTypes { get; set; }
        public DbSet<OssReceiveFileDsResponse> OssReceiveFileDsResponses { get; set; }

        #region TERSUS
        public DbSet<Tersus> Tersuses { get; set; }
        public DbSet<TersusKbli> TersusKblis { get; set; }
        public DbSet<TersusDock> TersusDocks { get; set; }
        public DbSet<TersusDocument> TersusDocuments { get; set; }
        public DbSet<TersusLandWorkArea> TersusLandWorkAreas { get; set; }
        public DbSet<TersusWaterWorkArea> TersusWaterWorkAreas { get; set; }
        public DbSet<TersusPortInterestArea> TersusPortInterestAreas { get; set; }
        public DbSet<TersusBreakWaterCoordinate> TersusBreakWaterCoordinates { get; set; }
        public DbSet<TersusTemporary> TersusTemporaries { get; set; }
        #endregion TERSUS

        #region PEMBANGUNAN TERSUS
        public DbSet<BeritaAcaraPembangunanTersus> BeritaAcaraPembangunanTersuses { get; set; }
        public DbSet<BeritaAcaraPembangunanTersusAuditor> BeritaAcaraPembangunanTersusAuditors { get; set; }
        public DbSet<BeritaAcaraPembangunanTersusDocument> BeritaAcaraPembangunanTersusDocuments { get; set; }
        public DbSet<BeritaAcaraPembangunanTersusTransaction> BeritaAcaraPembangunanTersusTransactions { get; set; }
        public DbSet<BeritaAcaraPembangunanTersusNote> BeritaAcaraPembangunanTersusNotes { get; set; }
        public DbSet<BeritaAcaraPembangunanTersusEsignLog> BeritaAcaraPembangunanTersusEsignLogs { get; set; }
        public DbSet<BeritaAcaraPembangunanTersusChecklist> BeritaAcaraPembangunanTersusChecklists { get; set; }

        public DbSet<PembangunanTersus> PembangunanTersuses { get; set; }
        public DbSet<PembangunanTersusDocument> PembangunanTersusDocuments { get; set; }
        public DbSet<PembangunanTersusTransaction> PembangunanTersusTransactions { get; set; }
        public DbSet<PembangunanTersusEvaluator> PembangunanTersusEvaluators { get; set; }
        public DbSet<PembangunanTersusNote> PembangunanTersusNotes { get; set; }
        public DbSet<PembangunanTersusBilling> PembangunanTersusBillings { get; set; }
        public DbSet<PembangunanTersusEsignLog> PembangunanTersusEsignLogs { get; set; }
        public DbSet<PembangunanTersusChecklist> PembangunanTersusChecklists { get; set; }
        #endregion

        #region PENGEMBANGAN TERSUS
        public DbSet<BeritaAcaraPengembanganTersus> BeritaAcaraPengembanganTersuses { get; set; }
        public DbSet<BeritaAcaraPengembanganTersusAuditor> BeritaAcaraPengembanganTersusAuditors { get; set; }
        public DbSet<BeritaAcaraPengembanganTersusDocument> BeritaAcaraPengembanganTersusDocuments { get; set; }
        public DbSet<BeritaAcaraPengembanganTersusTransaction> BeritaAcaraPengembanganTersusTransactions { get; set; }
        public DbSet<BeritaAcaraPengembanganTersusNote> BeritaAcaraPengembanganTersusNotes { get; set; }
        public DbSet<BeritaAcaraPengembanganTersusEsignLog> BeritaAcaraPengembanganTersusEsignLogs { get; set; }
        public DbSet<BeritaAcaraPengembanganTersusChecklist> BeritaAcaraPengembanganTersusChecklists { get; set; }

        public DbSet<PengembanganTersus> PengembanganTersuses { get; set; }
        public DbSet<PengembanganTersusDocument> PengembanganTersusDocuments { get; set; }
        public DbSet<PengembanganTersusTransaction> PengembanganTersusTransactions { get; set; }
        public DbSet<PengembanganTersusEvaluator> PengembanganTersusEvaluators { get; set; }
        public DbSet<PengembanganTersusNote> PengembanganTersusNotes { get; set; }
        public DbSet<PengembanganTersusBilling> PengembanganTersusBillings { get; set; }
        public DbSet<PengembanganTersusEsignLog> PengembanganTersusEsignLogs { get; set; }
        public DbSet<PengembanganTersusChecklist> PengembanganTersusChecklists { get; set; }
        #endregion

        #region PENGOPERASIAN TERSUS
        public DbSet<BeritaAcaraPengoperasianTersus> BeritaAcaraPengoperasianTersuses { get; set; }
        public DbSet<BeritaAcaraPengoperasianTersusAuditor> BeritaAcaraPengoperasianTersusAuditors { get; set; }
        public DbSet<BeritaAcaraPengoperasianTersusDocument> BeritaAcaraPengoperasianTersusDocuments { get; set; }
        public DbSet<BeritaAcaraPengoperasianTersusTransaction> BeritaAcaraPengoperasianTersusTransactions { get; set; }
        public DbSet<BeritaAcaraPengoperasianTersusNote> BeritaAcaraPengoperasianTersusNotes { get; set; }
        public DbSet<BeritaAcaraPengoperasianTersusEsignLog> BeritaAcaraPengoperasianTersusEsignLogs { get; set; }
        public DbSet<BeritaAcaraPengoperasianTersusChecklist> BeritaAcaraPengoperasianTersusChecklists { get; set; }

        public DbSet<PengoperasianTersus> PengoperasianTersuses { get; set; }
        public DbSet<PengoperasianTersusDocument> PengoperasianTersusDocuments { get; set; }
        public DbSet<PengoperasianTersusTransaction> PengoperasianTersusTransactions { get; set; }
        public DbSet<PengoperasianTersusEvaluator> PengoperasianTersusEvaluators { get; set; }
        public DbSet<PengoperasianTersusNote> PengoperasianTersusNotes { get; set; }
        public DbSet<PengoperasianTersusEsignLog> PengoperasianTersusEsignLogs { get; set; }
        public DbSet<PengoperasianTersusChecklist> PengoperasianTersusChecklists { get; set; }
        #endregion

        #region PERPANJANGAN PENGOPERASIAN TERSUS
        public DbSet<BeritaAcaraPerpanjanganPengoperasianTersus> BeritaAcaraPerpanjanganPengoperasianTersuses { get; set; }
        public DbSet<BeritaAcaraPerpanjanganPengoperasianTersusAuditor> BeritaAcaraPerpanjanganPengoperasianTersusAuditors { get; set; }
        public DbSet<BeritaAcaraPerpanjanganPengoperasianTersusDocument> BeritaAcaraPerpanjanganPengoperasianTersusDocuments { get; set; }
        public DbSet<BeritaAcaraPerpanjanganPengoperasianTersusTransaction> BeritaAcaraPerpanjanganPengoperasianTersusTransactions { get; set; }
        public DbSet<BeritaAcaraPerpanjanganPengoperasianTersusNote> BeritaAcaraPerpanjanganPengoperasianTersusNotes { get; set; }
        public DbSet<BeritaAcaraPerpanjanganPengoperasianTersusEsignLog> BeritaAcaraPerpanjanganPengoperasianTersusEsignLogs { get; set; }
        public DbSet<BeritaAcaraPerpanjanganPengoperasianTersusChecklist> BeritaAcaraPerpanjanganPengoperasianTersusChecklists { get; set; }

        public DbSet<PerpanjanganPengoperasianTersus> PerpanjanganPengoperasianTersuses { get; set; }
        public DbSet<PerpanjanganPengoperasianTersusDocument> PerpanjanganPengoperasianTersusDocuments { get; set; }
        public DbSet<PerpanjanganPengoperasianTersusTransaction> PerpanjanganPengoperasianTersusTransactions { get; set; }
        public DbSet<PerpanjanganPengoperasianTersusEvaluator> PerpanjanganPengoperasianTersusEvaluators { get; set; }
        public DbSet<PerpanjanganPengoperasianTersusNote> PerpanjanganPengoperasianTersusNotes { get; set; }
        public DbSet<PerpanjanganPengoperasianTersusBilling> PerpanjanganPengoperasianTersusBillings { get; set; }
        public DbSet<PerpanjanganPengoperasianTersusEsignLog> PerpanjanganPengoperasianTersusEsignLogs { get; set; }
        public DbSet<PerpanjanganPengoperasianTersusChecklist> PerpanjanganPengoperasianTersusChecklists { get; set; }
        #endregion

        #region PERPANJANGAN PEMBANGUNAN TERSUS
        public DbSet<BeritaAcaraPerpanjanganPembangunanTersus> BeritaAcaraPerpanjanganPembangunanTersuses { get; set; }
        public DbSet<BeritaAcaraPerpanjanganPembangunanTersusAuditor> BeritaAcaraPerpanjanganPembangunanTersusAuditors { get; set; }
        public DbSet<BeritaAcaraPerpanjanganPembangunanTersusDocument> BeritaAcaraPerpanjanganPembangunanTersusDocuments { get; set; }
        public DbSet<BeritaAcaraPerpanjanganPembangunanTersusTransaction> BeritaAcaraPerpanjanganPembangunanTersusTransactions { get; set; }
        public DbSet<BeritaAcaraPerpanjanganPembangunanTersusNote> BeritaAcaraPerpanjanganPembangunanTersusNotes { get; set; }
        public DbSet<BeritaAcaraPerpanjanganPembangunanTersusEsignLog> BeritaAcaraPerpanjanganPembangunanTersusEsignLogs { get; set; }
        public DbSet<BeritaAcaraPerpanjanganPembangunanTersusChecklist> BeritaAcaraPerpanjanganPembangunanTersusChecklists { get; set; }

        public DbSet<PerpanjanganPembangunanTersus> PerpanjanganPembangunanTersuses { get; set; }
        public DbSet<PerpanjanganPembangunanTersusDocument> PerpanjanganPembangunanTersusDocuments { get; set; }
        public DbSet<PerpanjanganPembangunanTersusTransaction> PerpanjanganPembangunanTersusTransactions { get; set; }
        public DbSet<PerpanjanganPembangunanTersusEvaluator> PerpanjanganPembangunanTersusEvaluators { get; set; }
        public DbSet<PerpanjanganPembangunanTersusNote> PerpanjanganPembangunanTersusNotes { get; set; }
        public DbSet<PerpanjanganPembangunanTersusBilling> PerpanjanganPembangunanTersusBillings { get; set; }
        public DbSet<PerpanjanganPembangunanTersusEsignLog> PerpanjanganPembangunanTersusEsignLogs { get; set; }
        public DbSet<PerpanjanganPembangunanTersusChecklist> PerpanjanganPembangunanTersusChecklists { get; set; }
        #endregion

        #region PERPANJANGAN PENGEMBANGAN TERSUS
        public DbSet<BeritaAcaraPerpanjanganPengembanganTersus> BeritaAcaraPerpanjanganPengembanganTersuses { get; set; }
        public DbSet<BeritaAcaraPerpanjanganPengembanganTersusAuditor> BeritaAcaraPerpanjanganPengembanganTersusAuditors { get; set; }
        public DbSet<BeritaAcaraPerpanjanganPengembanganTersusDocument> BeritaAcaraPerpanjanganPengembanganTersusDocuments { get; set; }
        public DbSet<BeritaAcaraPerpanjanganPengembanganTersusTransaction> BeritaAcaraPerpanjanganPengembanganTersusTransactions { get; set; }
        public DbSet<BeritaAcaraPerpanjanganPengembanganTersusNote> BeritaAcaraPerpanjanganPengembanganTersusNotes { get; set; }
        public DbSet<BeritaAcaraPerpanjanganPengembanganTersusEsignLog> BeritaAcaraPerpanjanganPengembanganTersusEsignLogs { get; set; }
        public DbSet<BeritaAcaraPerpanjanganPengembanganTersusChecklist> BeritaAcaraPerpanjanganPengembanganTersusChecklists { get; set; }

        public DbSet<PerpanjanganPengembanganTersus> PerpanjanganPengembanganTersuses { get; set; }
        public DbSet<PerpanjanganPengembanganTersusDocument> PerpanjanganPengembanganTersusDocuments { get; set; }
        public DbSet<PerpanjanganPengembanganTersusTransaction> PerpanjanganPengembanganTersusTransactions { get; set; }
        public DbSet<PerpanjanganPengembanganTersusEvaluator> PerpanjanganPengembanganTersusEvaluators { get; set; }
        public DbSet<PerpanjanganPengembanganTersusNote> PerpanjanganPengembanganTersusNotes { get; set; }
        public DbSet<PerpanjanganPengembanganTersusBilling> PerpanjanganPengembanganTersusBillings { get; set; }
        public DbSet<PerpanjanganPengembanganTersusEsignLog> PerpanjanganPengembanganTersusEsignLogs { get; set; }
        public DbSet<PerpanjanganPengembanganTersusChecklist> PerpanjanganPengembanganTersusChecklists { get; set; }
        #endregion

        #region PENYESUAIAN TERSUS
        public DbSet<BeritaAcaraPenyesuaianTersus> BeritaAcaraPenyesuaianTersuses { get; set; }
        public DbSet<BeritaAcaraPenyesuaianTersusAuditor> BeritaAcaraPenyesuaianTersusAuditors { get; set; }
        public DbSet<BeritaAcaraPenyesuaianTersusDocument> BeritaAcaraPenyesuaianTersusDocuments { get; set; }
        public DbSet<BeritaAcaraPenyesuaianTersusTransaction> BeritaAcaraPenyesuaianTersusTransactions { get; set; }
        public DbSet<BeritaAcaraPenyesuaianTersusNote> BeritaAcaraPenyesuaianTersusNotes { get; set; }
        public DbSet<BeritaAcaraPenyesuaianTersusEsignLog> BeritaAcaraPenyesuaianTersusEsignLogs { get; set; }
        public DbSet<BeritaAcaraPenyesuaianTersusChecklist> BeritaAcaraPenyesuaianTersusChecklists { get; set; }

        public DbSet<PenyesuaianTersus> PenyesuaianTersuses { get; set; }
        public DbSet<PenyesuaianTersusDocument> PenyesuaianTersusDocuments { get; set; }
        public DbSet<PenyesuaianTersusTransaction> PenyesuaianTersusTransactions { get; set; }
        public DbSet<PenyesuaianTersusEvaluator> PenyesuaianTersusEvaluators { get; set; }
        public DbSet<PenyesuaianTersusNote> PenyesuaianTersusNotes { get; set; }
        public DbSet<PenyesuaianTersusBilling> PenyesuaianTersusBillings { get; set; }
        public DbSet<PenyesuaianTersusEsignLog> PenyesuaianTersusEsignLogs { get; set; }
        public DbSet<PenyesuaianTersusChecklist> PenyesuaianTersusChecklists { get; set; }
        public DbSet<PemindahanTersus> PemindahanTersuses { get; set; }
        #endregion

        #region TUKS
        public DbSet<Tuks> Tukses { get; set; }
        public DbSet<TuksKbli> TuksKblis { get; set; }
        public DbSet<TuksDock> TuksDocks { get; set; }
        public DbSet<TuksDocument> TuksDocuments { get; set; }
        public DbSet<TuksBreakWaterCoordinate> TuksBreakWaterCoordinates { get; set; }
        public DbSet<TuksTemporary> TuksTemporaries { get; set; }
        #endregion TUKS

        #region PEMBANGUNAN TUKS
        public DbSet<BeritaAcaraPembangunanTuks> BeritaAcaraPembangunanTukses { get; set; }
        public DbSet<BeritaAcaraPembangunanTuksAuditor> BeritaAcaraPembangunanTuksAuditors { get; set; }
        public DbSet<BeritaAcaraPembangunanTuksDocument> BeritaAcaraPembangunanTuksDocuments { get; set; }
        public DbSet<BeritaAcaraPembangunanTuksTransaction> BeritaAcaraPembangunanTuksTransactions { get; set; }
        public DbSet<BeritaAcaraPembangunanTuksNote> BeritaAcaraPembangunanTuksNotes { get; set; }
        public DbSet<BeritaAcaraPembangunanTuksEsignLog> BeritaAcaraPembangunanTuksEsignLogs { get; set; }
        public DbSet<BeritaAcaraPembangunanTuksChecklist> BeritaAcaraPembangunanTuksChecklists { get; set; }

        public DbSet<PembangunanTuks> PembangunanTukses { get; set; }
        public DbSet<PembangunanTuksDocument> PembangunanTuksDocuments { get; set; }
        public DbSet<PembangunanTuksTransaction> PembangunanTuksTransactions { get; set; }
        public DbSet<PembangunanTuksEvaluator> PembangunanTuksEvaluators { get; set; }
        public DbSet<PembangunanTuksNote> PembangunanTuksNotes { get; set; }
        public DbSet<PembangunanTuksBilling> PembangunanTuksBillings { get; set; }
        public DbSet<PembangunanTuksEsignLog> PembangunanTuksEsignLogs { get; set; }
        public DbSet<PembangunanTuksChecklist> PembangunanTuksChecklists { get; set; }
        #endregion

        #region PENGEMBANGAN TUKS
        public DbSet<BeritaAcaraPengembanganTuks> BeritaAcaraPengembanganTukses { get; set; }
        public DbSet<BeritaAcaraPengembanganTuksAuditor> BeritaAcaraPengembanganTuksAuditors { get; set; }
        public DbSet<BeritaAcaraPengembanganTuksDocument> BeritaAcaraPengembanganTuksDocuments { get; set; }
        public DbSet<BeritaAcaraPengembanganTuksTransaction> BeritaAcaraPengembanganTuksTransactions { get; set; }
        public DbSet<BeritaAcaraPengembanganTuksNote> BeritaAcaraPengembanganTuksNotes { get; set; }
        public DbSet<BeritaAcaraPengembanganTuksEsignLog> BeritaAcaraPengembanganTuksEsignLogs { get; set; }
        public DbSet<BeritaAcaraPengembanganTuksChecklist> BeritaAcaraPengembanganTuksChecklists { get; set; }

        public DbSet<PengembanganTuks> PengembanganTukses { get; set; }
        public DbSet<PengembanganTuksDocument> PengembanganTuksDocuments { get; set; }
        public DbSet<PengembanganTuksTransaction> PengembanganTuksTransactions { get; set; }
        public DbSet<PengembanganTuksEvaluator> PengembanganTuksEvaluators { get; set; }
        public DbSet<PengembanganTuksNote> PengembanganTuksNotes { get; set; }
        public DbSet<PengembanganTuksBilling> PengembanganTuksBillings { get; set; }
        public DbSet<PengembanganTuksEsignLog> PengembanganTuksEsignLogs { get; set; }
        public DbSet<PengembanganTuksChecklist> PengembanganTuksChecklists { get; set; }
        #endregion

        #region PENGOPERASIAN TUKS
        public DbSet<BeritaAcaraPengoperasianTuks> BeritaAcaraPengoperasianTukses { get; set; }
        public DbSet<BeritaAcaraPengoperasianTuksAuditor> BeritaAcaraPengoperasianTuksAuditors { get; set; }
        public DbSet<BeritaAcaraPengoperasianTuksDocument> BeritaAcaraPengoperasianTuksDocuments { get; set; }
        public DbSet<BeritaAcaraPengoperasianTuksTransaction> BeritaAcaraPengoperasianTuksTransactions { get; set; }
        public DbSet<BeritaAcaraPengoperasianTuksNote> BeritaAcaraPengoperasianTuksNotes { get; set; }
        public DbSet<BeritaAcaraPengoperasianTuksEsignLog> BeritaAcaraPengoperasianTuksEsignLogs { get; set; }
        public DbSet<BeritaAcaraPengoperasianTuksChecklist> BeritaAcaraPengoperasianTuksChecklists { get; set; }

        public DbSet<PengoperasianTuks> PengoperasianTukses { get; set; }
        public DbSet<PengoperasianTuksDocument> PengoperasianTuksDocuments { get; set; }
        public DbSet<PengoperasianTuksTransaction> PengoperasianTuksTransactions { get; set; }
        public DbSet<PengoperasianTuksEvaluator> PengoperasianTuksEvaluators { get; set; }
        public DbSet<PengoperasianTuksNote> PengoperasianTuksNotes { get; set; }
        public DbSet<PengoperasianTuksEsignLog> PengoperasianTuksEsignLogs { get; set; }
        public DbSet<PengoperasianTuksChecklist> PengoperasianTuksChecklists { get; set; }
        #endregion

        #region PERPANJANGAN PENGOPERASIAN TUKS
        public DbSet<BeritaAcaraPerpanjanganPengoperasianTuks> BeritaAcaraPerpanjanganPengoperasianTukses { get; set; }
        public DbSet<BeritaAcaraPerpanjanganPengoperasianTuksAuditor> BeritaAcaraPerpanjanganPengoperasianTuksAuditors { get; set; }
        public DbSet<BeritaAcaraPerpanjanganPengoperasianTuksDocument> BeritaAcaraPerpanjanganPengoperasianTuksDocuments { get; set; }
        public DbSet<BeritaAcaraPerpanjanganPengoperasianTuksTransaction> BeritaAcaraPerpanjanganPengoperasianTuksTransactions { get; set; }
        public DbSet<BeritaAcaraPerpanjanganPengoperasianTuksNote> BeritaAcaraPerpanjanganPengoperasianTuksNotes { get; set; }
        public DbSet<BeritaAcaraPerpanjanganPengoperasianTuksEsignLog> BeritaAcaraPerpanjanganPengoperasianTuksEsignLogs { get; set; }
        public DbSet<BeritaAcaraPerpanjanganPengoperasianTuksChecklist> BeritaAcaraPerpanjanganPengoperasianTuksChecklists { get; set; }

        public DbSet<PerpanjanganPengoperasianTuks> PerpanjanganPengoperasianTukses { get; set; }
        public DbSet<PerpanjanganPengoperasianTuksDocument> PerpanjanganPengoperasianTuksDocuments { get; set; }
        public DbSet<PerpanjanganPengoperasianTuksTransaction> PerpanjanganPengoperasianTuksTransactions { get; set; }
        public DbSet<PerpanjanganPengoperasianTuksEvaluator> PerpanjanganPengoperasianTuksEvaluators { get; set; }
        public DbSet<PerpanjanganPengoperasianTuksNote> PerpanjanganPengoperasianTuksNotes { get; set; }
        public DbSet<PerpanjanganPengoperasianTuksBilling> PerpanjanganPengoperasianTuksBillings { get; set; }
        public DbSet<PerpanjanganPengoperasianTuksEsignLog> PerpanjanganPengoperasianTuksEsignLogs { get; set; }
        public DbSet<PerpanjanganPengoperasianTuksChecklist> PerpanjanganPengoperasianTuksChecklists { get; set; }
        #endregion

        #region PERPANJANGAN PEMBANGUNAN TUKS
        public DbSet<BeritaAcaraPerpanjanganPembangunanTuks> BeritaAcaraPerpanjanganPembangunanTukses { get; set; }
        public DbSet<BeritaAcaraPerpanjanganPembangunanTuksAuditor> BeritaAcaraPerpanjanganPembangunanTuksAuditors { get; set; }
        public DbSet<BeritaAcaraPerpanjanganPembangunanTuksDocument> BeritaAcaraPerpanjanganPembangunanTuksDocuments { get; set; }
        public DbSet<BeritaAcaraPerpanjanganPembangunanTuksTransaction> BeritaAcaraPerpanjanganPembangunanTuksTransactions { get; set; }
        public DbSet<BeritaAcaraPerpanjanganPembangunanTuksNote> BeritaAcaraPerpanjanganPembangunanTuksNotes { get; set; }
        public DbSet<BeritaAcaraPerpanjanganPembangunanTuksEsignLog> BeritaAcaraPerpanjanganPembangunanTuksEsignLogs { get; set; }
        public DbSet<BeritaAcaraPerpanjanganPembangunanTuksChecklist> BeritaAcaraPerpanjanganPembangunanTuksChecklists { get; set; }

        public DbSet<PerpanjanganPembangunanTuks> PerpanjanganPembangunanTukses { get; set; }
        public DbSet<PerpanjanganPembangunanTuksDocument> PerpanjanganPembangunanTuksDocuments { get; set; }
        public DbSet<PerpanjanganPembangunanTuksTransaction> PerpanjanganPembangunanTuksTransactions { get; set; }
        public DbSet<PerpanjanganPembangunanTuksEvaluator> PerpanjanganPembangunanTuksEvaluators { get; set; }
        public DbSet<PerpanjanganPembangunanTuksNote> PerpanjanganPembangunanTuksNotes { get; set; }
        public DbSet<PerpanjanganPembangunanTuksBilling> PerpanjanganPembangunanTuksBillings { get; set; }
        public DbSet<PerpanjanganPembangunanTuksEsignLog> PerpanjanganPembangunanTuksEsignLogs { get; set; }
        public DbSet<PerpanjanganPembangunanTuksChecklist> PerpanjanganPembangunanTuksChecklists { get; set; }
        #endregion

        #region PERPANJANGAN PENGEMBANGAN TUKS
        public DbSet<BeritaAcaraPerpanjanganPengembanganTuks> BeritaAcaraPerpanjanganPengembanganTukses { get; set; }
        public DbSet<BeritaAcaraPerpanjanganPengembanganTuksAuditor> BeritaAcaraPerpanjanganPengembanganTuksAuditors { get; set; }
        public DbSet<BeritaAcaraPerpanjanganPengembanganTuksDocument> BeritaAcaraPerpanjanganPengembanganTuksDocuments { get; set; }
        public DbSet<BeritaAcaraPerpanjanganPengembanganTuksTransaction> BeritaAcaraPerpanjanganPengembanganTuksTransactions { get; set; }
        public DbSet<BeritaAcaraPerpanjanganPengembanganTuksNote> BeritaAcaraPerpanjanganPengembanganTuksNotes { get; set; }
        public DbSet<BeritaAcaraPerpanjanganPengembanganTuksEsignLog> BeritaAcaraPerpanjanganPengembanganTuksEsignLogs { get; set; }
        public DbSet<BeritaAcaraPerpanjanganPengembanganTuksChecklist> BeritaAcaraPerpanjanganPengembanganTuksChecklists { get; set; }

        public DbSet<PerpanjanganPengembanganTuks> PerpanjanganPengembanganTukses { get; set; }
        public DbSet<PerpanjanganPengembanganTuksDocument> PerpanjanganPengembanganTuksDocuments { get; set; }
        public DbSet<PerpanjanganPengembanganTuksTransaction> PerpanjanganPengembanganTuksTransactions { get; set; }
        public DbSet<PerpanjanganPengembanganTuksEvaluator> PerpanjanganPengembanganTuksEvaluators { get; set; }
        public DbSet<PerpanjanganPengembanganTuksNote> PerpanjanganPengembanganTuksNotes { get; set; }
        public DbSet<PerpanjanganPengembanganTuksBilling> PerpanjanganPengembanganTuksBillings { get; set; }
        public DbSet<PerpanjanganPengembanganTuksEsignLog> PerpanjanganPengembanganTuksEsignLogs { get; set; }
        public DbSet<PerpanjanganPengembanganTuksChecklist> PerpanjanganPengembanganTuksChecklists { get; set; }
        #endregion

        #region PENYESUAIAN TUKS
        public DbSet<BeritaAcaraPenyesuaianTuks> BeritaAcaraPenyesuaianTukses { get; set; }
        public DbSet<BeritaAcaraPenyesuaianTuksAuditor> BeritaAcaraPenyesuaianTuksAuditors { get; set; }
        public DbSet<BeritaAcaraPenyesuaianTuksDocument> BeritaAcaraPenyesuaianTuksDocuments { get; set; }
        public DbSet<BeritaAcaraPenyesuaianTuksTransaction> BeritaAcaraPenyesuaianTuksTransactions { get; set; }
        public DbSet<BeritaAcaraPenyesuaianTuksNote> BeritaAcaraPenyesuaianTuksNotes { get; set; }
        public DbSet<BeritaAcaraPenyesuaianTuksEsignLog> BeritaAcaraPenyesuaianTuksEsignLogs { get; set; }
        public DbSet<BeritaAcaraPenyesuaianTuksChecklist> BeritaAcaraPenyesuaianTuksChecklists { get; set; }

        public DbSet<PenyesuaianTuks> PenyesuaianTukses { get; set; }
        public DbSet<PenyesuaianTuksDocument> PenyesuaianTuksDocuments { get; set; }
        public DbSet<PenyesuaianTuksTransaction> PenyesuaianTuksTransactions { get; set; }
        public DbSet<PenyesuaianTuksEvaluator> PenyesuaianTuksEvaluators { get; set; }
        public DbSet<PenyesuaianTuksNote> PenyesuaianTuksNotes { get; set; }
        public DbSet<PenyesuaianTuksBilling> PenyesuaianTuksBillings { get; set; }
        public DbSet<PenyesuaianTuksEsignLog> PenyesuaianTuksEsignLogs { get; set; }
        public DbSet<PenyesuaianTuksChecklist> PenyesuaianTuksChecklists { get; set; }
        public DbSet<PemindahanTuks> PemindahanTukses { get; set; }
        #endregion

        #region SALVAGE
        public DbSet<Salvage> Salvages { get; set; }
        public DbSet<SalvageDocument> SalvageDocuments { get; set; }
        public DbSet<SalvageTransaction> SalvageTransactions { get; set; }
        public DbSet<SalvageNote> SalvageNotes { get; set; }
        public DbSet<SalvageBilling> SalvageBillings { get; set; }
        public DbSet<SalvageEsignLog> SalvageEsignLogs { get; set; }
        public DbSet<SalvageChecklist> SalvageChecklists { get; set; }
        public DbSet<SalvageCoordinate> SalvageCoordinates { get; set; }
        public DbSet<SalvageAuditor> SalvageAuditors { get; set; }
        public DbSet<SalvageEvaluator> SalvageEvaluators { get; set; }
        public DbSet<SalvageVessel> SalvageVessels { get; set; }
        #endregion SALVAGE

        #region PERIZINAN PELABUHAN
        // kerja keruk
        public DbSet<KerjaKeruk> KerjaKeruks { get; set; }
        public DbSet<KerjaKerukDocument> KerjaKerukDocuments { get; set; }
        public DbSet<KerjaKerukTransaction> KerjaKerukTransactions { get; set; }
        public DbSet<KerjaKerukNote> KerjaKerukNotes { get; set; }
        public DbSet<KerjaKerukBilling> KerjaKerukBillings { get; set; }
        public DbSet<KerjaKerukEsignLog> KerjaKerukEsignLogs { get; set; }
        public DbSet<KerjaKerukChecklist> KerjaKerukChecklists { get; set; }
        public DbSet<KerjaKerukActivity> KerjaKerukActivities { get; set; }
        public DbSet<KerjaKerukCoordinate> KerjaKerukCoordinates { get; set; }
        public DbSet<KerjaKerukLocation> KerjaKerukLocations { get; set; }
        public DbSet<KerjaKerukArea> KerjaKerukAreas { get; set; }
        public DbSet<KerjaKerukEquipment> KerjaKerukEquipments { get; set; }
        public DbSet<KerjaKerukAuditor> KerjaKerukAuditors { get; set; }
        public DbSet<KerjaKerukEvaluator> KerjaKerukEvaluators { get; set; }
        public DbSet<KerjaKerukRegion> KerjaKerukRegions { get; set; }

        // reklamasi
        public DbSet<KerjaReklamasi> KerjaReklamasis { get; set; }
        public DbSet<KerjaReklamasiDocument> KerjaReklamasiDocuments { get; set; }
        public DbSet<KerjaReklamasiTransaction> KerjaReklamasiTransactions { get; set; }
        public DbSet<KerjaReklamasiNote> KerjaReklamasiNotes { get; set; }
        public DbSet<KerjaReklamasiBilling> KerjaReklamasiBillings { get; set; }
        public DbSet<KerjaReklamasiEsignLog> KerjaReklamasiEsignLogs { get; set; }
        public DbSet<KerjaReklamasiChecklist> KerjaReklamasiChecklists { get; set; }
        public DbSet<KerjaReklamasiActivity> KerjaReklamasiActivities { get; set; }
        public DbSet<KerjaReklamasiCoordinate> KerjaReklamasiCoordinates { get; set; }
        public DbSet<KerjaReklamasiLocation> KerjaReklamasiLocations { get; set; }
        public DbSet<KerjaReklamasiArea> KerjaReklamasiAreas { get; set; }
        public DbSet<KerjaReklamasiEquipment> KerjaReklamasiEquipments { get; set; }
        public DbSet<KerjaReklamasiAuditor> KerjaReklamasiAuditors { get; set; }
        public DbSet<KerjaReklamasiEvaluator> KerjaReklamasiEvaluators { get; set; }
        public DbSet<KerjaReklamasiRegions> KerjaReklamasiRegions { get; set; }

        // KKPL (keruk dan reklamasi)
        public DbSet<KerjaKerukReklamasi> KerjaKerukReklamasis { get; set; }
        public DbSet<KerjaKerukReklamasiDocument> KerjaKerukReklamasiDocuments { get; set; }
        public DbSet<KerjaKerukReklamasiTransaction> KerjaKerukReklamasiTransactions { get; set; }
        public DbSet<KerjaKerukReklamasiNote> KerjaKerukReklamasiNotes { get; set; }
        public DbSet<KerjaKerukReklamasiBilling> KerjaKerukReklamasiBillings { get; set; }
        public DbSet<KerjaKerukReklamasiEsignLog> KerjaKerukReklamasiEsignLogs { get; set; }
        public DbSet<KerjaKerukReklamasiChecklist> KerjaKerukReklamasiChecklists { get; set; }
        public DbSet<KerjaKerukReklamasiActivity> KerjaKerukReklamasiActivities { get; set; }
        public DbSet<KerjaKerukReklamasiCoordinate> KerjaKerukReklamasiCoordinates { get; set; }
        public DbSet<KerjaKerukReklamasiLocation> KerjaKerukReklamasiLocations { get; set; }
        public DbSet<KerjaKerukReklamasiArea> KerjaKerukReklamasiAreas { get; set; }
        public DbSet<KerjaKerukReklamasiKerukEquipment> KerjaKerukReklamasiKerukEquipments { get; set; }
        public DbSet<KerjaKerukReklamasiReklamasiEquipment> KerjaKerukReklamasiReklamasiEquipments { get; set; }
        public DbSet<KerjaKerukReklamasiAuditor> KerjaKerukReklamasiAuditors { get; set; }
        public DbSet<KerjaKerukReklamasiEvaluator> KerjaKerukReklamasiEvaluators { get; set; }
        public DbSet<KerjaKerukReklamasiKerukRegion> KerjaKerukReklamasiKerukRegions { get; set; }
        public DbSet<KerjaKerukReklamasiReklamasiRegion> KerjaKerukReklamasiReklamasiRegions { get; set; }
        #endregion PERIZINAN PELABUHAN

        #region PBA
        // Izin Membangun Bangunan Instalasi di Perairan
        public DbSet<PembangunanInstalasiPerairan> PembangunanInstalasiPerairans { get; set; }
        public DbSet<PembangunanInstalasiPerairanDocument> PembangunanInstalasiPerairanDocuments { get; set; }
        public DbSet<PembangunanInstalasiPerairanTransaction> PembangunanInstalasiPerairanTransactions { get; set; }
        public DbSet<PembangunanInstalasiPerairanNote> PembangunanInstalasiPerairanNotes { get; set; }
        public DbSet<PembangunanInstalasiPerairanBilling> PembangunanInstalasiPerairanBillings { get; set; }
        public DbSet<PembangunanInstalasiPerairanEsignLog> PembangunanInstalasiPerairanEsignLogs { get; set; }
        public DbSet<PembangunanInstalasiPerairanChecklist> PembangunanInstalasiPerairanChecklists { get; set; }
        public DbSet<PembangunanInstalasiPerairanBuildingLocation> PembangunanInstalasiPerairanBuildingLocations { get; set; }
        public DbSet<PembangunanInstalasiPerairanInstallationLocation> PembangunanInstalasiPerairanInstallationLocations { get; set; }
        public DbSet<PembangunanInstalasiPerairanAuditor> PembangunanInstalasiPerairanAuditors { get; set; }
        public DbSet<PembangunanInstalasiPerairanEvaluator> PembangunanInstalasiPerairanEvaluators { get; set; }
        public DbSet<PembangunanInstalasiPerairanProtection> PembangunanInstalasiPerairanProtections { get; set; }
        public DbSet<PembangunanInstalasiPerairanOtherProtection> PembangunanInstalasiPerairanOtherProtections { get; set; }
        public DbSet<PembangunanInstalasiPerairanVessel> PembangunanInstalasiPerairanVessels { get; set; }

        // Izin Membongkar Bangunan dan atau Instalasi
        public DbSet<PembongkaranInstalasiPerairan> PembongkaranInstalasiPerairans { get; set; }
        public DbSet<PembongkaranInstalasiPerairanDocument> PembongkaranInstalasiPerairanDocuments { get; set; }
        public DbSet<PembongkaranInstalasiPerairanTransaction> PembongkaranInstalasiPerairanTransactions { get; set; }
        public DbSet<PembongkaranInstalasiPerairanNote> PembongkaranInstalasiPerairanNotes { get; set; }
        public DbSet<PembongkaranInstalasiPerairanBilling> PembongkaranInstalasiPerairanBillings { get; set; }
        public DbSet<PembongkaranInstalasiPerairanEsignLog> PembongkaranInstalasiPerairanEsignLogs { get; set; }
        public DbSet<PembongkaranInstalasiPerairanChecklist> PembongkaranInstalasiPerairanChecklists { get; set; }
        public DbSet<PembongkaranInstalasiPerairanCoordinate> PembongkaranInstalasiPerairanCoordinates { get; set; }
        public DbSet<PembongkaranInstalasiPerairanLocation> PembongkaranInstalasiPerairanLocations { get; set; }
        public DbSet<PembongkaranInstalasiPerairanEvaluator> PembongkaranInstalasiPerairanEvaluators { get; set; }
        public DbSet<PembongkaranInstalasiPerairanProtection> PembongkaranInstalasiPerairanProtections { get; set; }
        public DbSet<PembongkaranInstalasiPerairanVessel> PembongkaranInstalasiPerairanVessels { get; set; }

        // Izin Perpanjangan Jangka Waktu Pemanfaatan Bangunan dan atau Instalasi
        public DbSet<PemanfaatanInstalasiPerairan> PemanfaatanInstalasiPerairans { get; set; }
        public DbSet<PemanfaatanInstalasiPerairanDocument> PemanfaatanInstalasiPerairanDocuments { get; set; }
        public DbSet<PemanfaatanInstalasiPerairanTransaction> PemanfaatanInstalasiPerairanTransactions { get; set; }
        public DbSet<PemanfaatanInstalasiPerairanNote> PemanfaatanInstalasiPerairanNotes { get; set; }
        public DbSet<PemanfaatanInstalasiPerairanBilling> PemanfaatanInstalasiPerairanBillings { get; set; }
        public DbSet<PemanfaatanInstalasiPerairanEsignLog> PemanfaatanInstalasiPerairanEsignLogs { get; set; }
        public DbSet<PemanfaatanInstalasiPerairanChecklist> PemanfaatanInstalasiPerairanChecklists { get; set; }
        public DbSet<PemanfaatanInstalasiPerairanAuditor> PemanfaatanInstalasiPerairanAuditors { get; set; }
        public DbSet<PemanfaatanInstalasiPerairanEvaluator> PemanfaatanInstalasiPerairanEvaluators { get; set; }
        public DbSet<PemanfaatanInstalasiPerairanVessel> PemanfaatanInstalasiPerairanVessels { get; set; }

        // Izin Membangun Kabel Saluran Udara atau SUTT atau Jembatan diatas Perairan
        public DbSet<Sutt> Sutts { get; set; }
        public DbSet<SuttDocument> SuttDocuments { get; set; }
        public DbSet<SuttTransaction> SuttTransactions { get; set; }
        public DbSet<SuttNote> SuttNotes { get; set; }
        public DbSet<SuttBilling> SuttBillings { get; set; }
        public DbSet<SuttEsignLog> SuttEsignLogs { get; set; }
        public DbSet<SuttChecklist> SuttChecklists { get; set; }
        public DbSet<SuttCoordinate> SuttCoordinates { get; set; }
        public DbSet<SuttLocation> SuttLocations { get; set; }
        public DbSet<SuttAuditor> SuttAuditors { get; set; }
        public DbSet<SuttEvaluator> SuttEvaluators { get; set; }
        public DbSet<SuttProtection> SuttProtections { get; set; }
        public DbSet<SuttVessel> SuttVessels { get; set; }

        #endregion PBA

        #region SIUKAK
        public DbSet<Siukak> Siukaks { get; set; }
        public DbSet<SiukakDocument> SiukakDocuments { get; set; }
        public DbSet<SiukakTransaction> SiukakTransactions { get; set; }
        public DbSet<SiukakExpert> SiukakExperts { get; set; }
        public DbSet<SiukakEvaluator> SiukakEvaluators { get; set; }
        public DbSet<SiukakNote> SiukakNotes { get; set; }
        public DbSet<SiukakBilling> SiukakBillings { get; set; }
        public DbSet<SiukakEsignLog> SiukakEsignLogs { get; set; }
        public DbSet<SiukakChecklist> SiukakChecklists { get; set; }
        #endregion SIUKAK

        #region DWH
        public DbSet<SatuanKerja> SatuanKerjas { get; set; }
        public DbSet<Port> Ports { get; set; }
        public DbSet<Terminal> Terminals { get; set; }
        #endregion

        #region PORTAL
        public DbSet<Announcement> Announcements { get; set; }
        public DbSet<Carousel> Carousels { get; set; }
        public DbSet<Faq> Faqs { get; set; }
        public DbSet<ExternalLink> ExternalLinks { get; set; }
        public DbSet<Service> Services { get; set; }
        public DbSet<ServiceDocument> ServiceDocuments { get; set; }
        public DbSet<ServiceCategory> ServiceCategory { get; set; }
        public DbSet<Tutorial> Tutorials { get; set; }
        #endregion

        #region PEMANFAATAN GARIS PANTAI
        public DbSet<PemanfaatanGarisPantai> PemanfaatanGarisPantais { get; set; }
        public DbSet<PemanfaatanGarisPantaiDock> PemanfaatanGarisPantaiDocks { get; set; }
        public DbSet<PemanfaatanGarisPantaiChecklist> PemanfaatanGarisPantaiChecklists { get; set; }
        public DbSet<PemanfaatanGarisPantaiEvaluator> PemanfaatanGarisPantaiEvaluators { get; set; }
        public DbSet<PemanfaatanGarisPantaiDocument> PemanfaatanGarisPantaiDocuments { get; set; }
        public DbSet<PemanfaatanGarisPantaiTransaction> PemanfaatanGarisPantaiTransactions { get; set; }
        public DbSet<PemanfaatanGarisPantaiNote> PemanfaatanGarisPantaiNotes { get; set; }
        public DbSet<PemanfaatanGarisPantaiEsignLog> PemanfaatanGarisPantaiEsignLogs { get; set; }
        #endregion

        #region RSO
        public DbSet<Rso> Rsos { get; set; }
        public DbSet<RsoDocument> RsoDocuments { get; set; }
        public DbSet<RsoTransaction> RsoTransactions { get; set; }
        public DbSet<RsoNote> RsoNotes { get; set; }
        public DbSet<RsoEsignLog> RsoEsignLogs { get; set; }
        public DbSet<RsoChecklist> RsoChecklists { get; set; }
        public DbSet<RsoBilling> RsoBillings { get; set; }
        #endregion

        #region Eblanko
        public DbSet<Eblanko> Eblankos { get; set; }
        public DbSet<EblankoDocument> EblankoDocuments { get; set; }
        public DbSet<EblankoTransaction> EblankoTransactions { get; set; }
        public DbSet<EblankoNote> EblankoNotes { get; set; }
        public DbSet<EblankoBilling> EblankoBillings { get; set; }
        public DbSet<EblankoVessel> EblankoVessels { get; set; }
        public DbSet<EblankoPort> EblankoPorts { get; set; }
        public DbSet<EblankoPup> EblankoPups { get; set; }

        public DbSet<EblankoCargoService> EblankoCargoServices { get; set; }
        public DbSet<EblankoConcessionService> EblankoConcessionServices { get; set; }
        public DbSet<EblankoGlobalService> EblankoGlobalServices { get; set; }
        public DbSet<EblankoStevedoringService> EblankoStevedoringServices { get; set; }
        public DbSet<EblankoMasterCableService> EblankoMasterCableServices { get; set; }
        public DbSet<EblankoBerthingContributionService> EblankoBerthingContributionServices { get; set; }
        public DbSet<EblankoPupService> EblankoPupServices { get; set; }

        public DbSet<EblankoEquipmentServiceInfo> EblankoEquipmentServiceInfos { get; set; }
        public DbSet<EblankoCargoServiceInfo> EblankoCargoServiceInfos { get; set; }
        public DbSet<EblankoVesselServiceInfo> EblankoVesselServiceInfos { get; set; }
        public DbSet<EblankoSbnpServiceInfo> EblankoSbnpServiceInfos { get; set; }
        public DbSet<EblankoVesselTrafficServiceInfo> EblankoVesselTrafficServiceInfos { get; set; }
        public DbSet<EblankoPortOtherServiceInfo> EblankoPortOtherServiceInfos { get; set; }
        public DbSet<EblankoConcessionServiceInfo> EblankoConcessionServiceInfos { get; set; }
        public DbSet<EblankoGlobalServiceInfo> EblankoGlobalServiceInfos { get; set; }
        public DbSet<EblankoStevedoringServiceInfo> EblankoStevedoringServiceInfos { get; set; }
        public DbSet<EblankoBerthingContributionServiceInfo> EblankoBerthingContributionServiceInfos { get; set; }
        public DbSet<EblankoPupServiceInfo> EblankoPupServiceInfos { get; set; }        
        #endregion 

        public DbSet<PassengerPort> PassengerPorts { get; set; }
        public DbSet<PassengerVesselVoyage> PassengerVesselVoyages { get; set; }
        public DbSet<PassengerVesselVoyageTransit> PassengerVesselVoyageTransits { get; set; }

        protected override void OnModelCreating(ModelBuilder builder)
        {
            base.OnModelCreating(builder);

            SetupIdentitySnakeCase(builder);
            SetupIndex(builder);
            SetupInitialData(builder);

            builder.Entity<SehatiUser>()
                .HasMany(e => e.Claims)
                .WithOne()
                .HasForeignKey(e => e.UserId);
        }

        public override int SaveChanges(bool acceptAllChangesOnSuccess)
        {
            AddAudit();
            return base.SaveChanges(acceptAllChangesOnSuccess);
        }

        public override Task<int> SaveChangesAsync(CancellationToken cancellationToken = default(CancellationToken))
        {
            AddAudit();
            return base.SaveChangesAsync(cancellationToken);
        }

        public override Task<int> SaveChangesAsync(bool acceptAllChangesOnSuccess, CancellationToken cancellationToken = default(CancellationToken))
        {
            AddAudit();
            return base.SaveChangesAsync(acceptAllChangesOnSuccess, cancellationToken);
        }

        private void AddAudit()
        {
            var entities = ChangeTracker.Entries().Where(x => x.Entity is IAuditableEntity && (x.State == EntityState.Added || x.State == EntityState.Modified));

            foreach (var entity in entities)
            {
                if (entity.State == EntityState.Added)
                {
                    ((IAuditableEntity)entity.Entity).CreatedAt = DateTime.UtcNow;
                    ((IAuditableEntity)entity.Entity).CreatedBy = userResolverService.GetNameIdentifier();
                }
                else
                {
                    var createdAtFound = false;
                    var createdByFound = false;

                    foreach (var prop in entity.Properties)
                    {
                        if (createdAtFound && createdByFound)
                            break;

                        if (prop.Metadata.Name == "CreatedAt")
                        {
                            prop.IsModified = false;
                            createdAtFound = true;
                        }

                        if (prop.Metadata.Name == "CreatedBy")
                        {
                            prop.IsModified = false;
                            createdByFound = true;
                        }
                    }

                    ((IAuditableEntity)entity.Entity).UpdatedAt = DateTime.UtcNow;
                    ((IAuditableEntity)entity.Entity).UpdatedBy = userResolverService.GetNameIdentifier();
                }
            }
        }

        private void SetupIdentitySnakeCase(ModelBuilder builder)
        {
            builder.Entity<SehatiUser>(b =>
            {
                b.HasIndex(u => u.NormalizedUserName).HasDatabaseName("user_name_index").IsUnique();
                b.HasIndex(u => u.NormalizedEmail).HasDatabaseName("email_index");
                b.ToTable("asp_net_users");
            });
            builder.Entity<IdentityRole>(b =>
            {
                b.HasIndex(r => r.NormalizedName).HasDatabaseName("role_name_index").IsUnique();
                b.ToTable("asp_net_roles");
            });
            builder.Entity<IdentityUserToken<string>>().ToTable("asp_net_user_tokens");
            builder.Entity<IdentityUserLogin<string>>().ToTable("asp_net_user_logins");
            builder.Entity<IdentityUserClaim<string>>().ToTable("asp_net_user_claims");
            builder.Entity<IdentityUserRole<string>>().ToTable("asp_net_user_roles");
            builder.Entity<IdentityRoleClaim<string>>().ToTable("asp_net_role_claims");
        }

        private void SetupIndex(ModelBuilder builder)
        {
            builder.Entity<Port>().HasIndex(e => e.Name);
            builder.Entity<Port>().HasIndex(e => e.Version);
            builder.Entity<Port>().HasIndex(e => e.IsActive);

            builder.Entity<SatuanKerja>().HasIndex(e => e.Name);
            builder.Entity<SatuanKerja>().HasIndex(e => e.Code);
            builder.Entity<SatuanKerja>().HasIndex(e => e.Version);
            builder.Entity<SatuanKerja>().HasIndex(e => e.IsActive);
            builder.Entity<SatuanKerja>().HasIndex(e => e.Category);

            builder.Entity<Employee>().HasIndex(e => e.Name);
            // builder.Entity<Employee>().HasIndex(e => e.Nip).IsUnique();
            // builder.Entity<Employee>().HasIndex(e => e.Nik).IsUnique();

            builder.Entity<Company>().HasIndex(e => e.Name);
            builder.Entity<Company>().HasIndex(e => e.Nib).IsUnique();

            builder.Entity<LayananCode>().HasIndex(e => e.OssCode).IsUnique();

            builder.Entity<LayananChecklist>().HasIndex(e => e.Type);

            builder.Entity<LayananCounter>().HasIndex(e => e.Type);
            builder.Entity<LayananCounter>().HasIndex(e => new { e.Year, e.Type, e.SatuanKerjaCode, e.IsPermit }).IsUnique();

            builder.Entity<SimponiBilling>().HasIndex(e => e.Code);
            builder.Entity<SimponiBilling>().HasIndex(e => e.PaidDate);

            builder.Entity<OssLicenseLayananType>().HasIndex(e => e.OssLicenseId).IsUnique();
            builder.Entity<OssReceiveFileDsResponse>().HasIndex(e => e.OssLicenseId).IsUnique();

            #region TERSUS INDEX
            builder.Entity<Tersus>().HasIndex(e => e.Key);
            builder.Entity<Tersus>().HasIndex(e => e.LayananType);
            builder.Entity<Tersus>().HasIndex(e => e.Status);
            builder.Entity<Tersus>().HasIndex(e => e.InvalidatedDate);

            builder.Entity<BeritaAcaraPembangunanTersus>().HasIndex(e => e.Number);
            builder.Entity<BeritaAcaraPembangunanTersus>().HasIndex(e => e.PermitNumber);
            builder.Entity<PembangunanTersus>().HasIndex(e => e.OssLicenseId).IsUnique();
            builder.Entity<PembangunanTersus>().HasIndex(e => e.Number);
            builder.Entity<PembangunanTersus>().HasIndex(e => e.PermitNumber);

            builder.Entity<BeritaAcaraPengembanganTersus>().HasIndex(e => e.Number);
            builder.Entity<BeritaAcaraPengembanganTersus>().HasIndex(e => e.PermitNumber);
            builder.Entity<PengembanganTersus>().HasIndex(e => e.OssLicenseId).IsUnique();
            builder.Entity<PengembanganTersus>().HasIndex(e => e.Number);
            builder.Entity<PengembanganTersus>().HasIndex(e => e.PermitNumber);

            builder.Entity<BeritaAcaraPengoperasianTersus>().HasIndex(e => e.Number);
            builder.Entity<BeritaAcaraPengoperasianTersus>().HasIndex(e => e.PermitNumber);
            builder.Entity<PengoperasianTersus>().HasIndex(e => e.OssLicenseId).IsUnique();
            builder.Entity<PengoperasianTersus>().HasIndex(e => e.Number);
            builder.Entity<PengoperasianTersus>().HasIndex(e => e.PermitNumber);

            builder.Entity<BeritaAcaraPerpanjanganPengoperasianTersus>().HasIndex(e => e.Number);
            builder.Entity<BeritaAcaraPerpanjanganPengoperasianTersus>().HasIndex(e => e.PermitNumber);
            builder.Entity<PerpanjanganPengoperasianTersus>().HasIndex(e => e.OssLicenseId).IsUnique();
            builder.Entity<PerpanjanganPengoperasianTersus>().HasIndex(e => e.Number);
            builder.Entity<PerpanjanganPengoperasianTersus>().HasIndex(e => e.PermitNumber);

            builder.Entity<BeritaAcaraPerpanjanganPembangunanTersus>().HasIndex(e => e.Number);
            builder.Entity<BeritaAcaraPerpanjanganPembangunanTersus>().HasIndex(e => e.PermitNumber);
            builder.Entity<PerpanjanganPembangunanTersus>().HasIndex(e => e.OssLicenseId).IsUnique();
            builder.Entity<PerpanjanganPembangunanTersus>().HasIndex(e => e.Number);
            builder.Entity<PerpanjanganPembangunanTersus>().HasIndex(e => e.PermitNumber);

            builder.Entity<BeritaAcaraPerpanjanganPengembanganTersus>().HasIndex(e => e.Number);
            builder.Entity<BeritaAcaraPerpanjanganPengembanganTersus>().HasIndex(e => e.PermitNumber);
            builder.Entity<PerpanjanganPengembanganTersus>().HasIndex(e => e.OssLicenseId).IsUnique();
            builder.Entity<PerpanjanganPengembanganTersus>().HasIndex(e => e.Number);
            builder.Entity<PerpanjanganPengembanganTersus>().HasIndex(e => e.PermitNumber);

            builder.Entity<BeritaAcaraPenyesuaianTersus>().HasIndex(e => e.Number);
            builder.Entity<BeritaAcaraPenyesuaianTersus>().HasIndex(e => e.PermitNumber);
            builder.Entity<PenyesuaianTersus>().HasIndex(e => e.OssLicenseId).IsUnique();
            builder.Entity<PenyesuaianTersus>().HasIndex(e => e.Number);
            builder.Entity<PenyesuaianTersus>().HasIndex(e => e.PermitNumber);
            #endregion TERSUS INDEX

            #region TUKS INDEX
            builder.Entity<Tuks>().HasIndex(e => e.Key);
            builder.Entity<Tuks>().HasIndex(e => e.LayananType);
            builder.Entity<Tuks>().HasIndex(e => e.Status);
            builder.Entity<Tuks>().HasIndex(e => e.InvalidatedDate);

            builder.Entity<BeritaAcaraPembangunanTuks>().HasIndex(e => e.Number);
            builder.Entity<BeritaAcaraPembangunanTuks>().HasIndex(e => e.PermitNumber);
            builder.Entity<PembangunanTuks>().HasIndex(e => e.OssLicenseId).IsUnique();
            builder.Entity<PembangunanTuks>().HasIndex(e => e.Number);
            builder.Entity<PembangunanTuks>().HasIndex(e => e.PermitNumber);

            builder.Entity<BeritaAcaraPengembanganTuks>().HasIndex(e => e.Number);
            builder.Entity<BeritaAcaraPengembanganTuks>().HasIndex(e => e.PermitNumber);
            builder.Entity<PengembanganTuks>().HasIndex(e => e.OssLicenseId).IsUnique();
            builder.Entity<PengembanganTuks>().HasIndex(e => e.Number);
            builder.Entity<PengembanganTuks>().HasIndex(e => e.PermitNumber);

            builder.Entity<BeritaAcaraPengoperasianTuks>().HasIndex(e => e.Number);
            builder.Entity<BeritaAcaraPengoperasianTuks>().HasIndex(e => e.PermitNumber);
            builder.Entity<PengoperasianTuks>().HasIndex(e => e.OssLicenseId).IsUnique();
            builder.Entity<PengoperasianTuks>().HasIndex(e => e.Number);
            builder.Entity<PengoperasianTuks>().HasIndex(e => e.PermitNumber);

            builder.Entity<BeritaAcaraPerpanjanganPengoperasianTuks>().HasIndex(e => e.Number);
            builder.Entity<BeritaAcaraPerpanjanganPengoperasianTuks>().HasIndex(e => e.PermitNumber);
            builder.Entity<PerpanjanganPengoperasianTuks>().HasIndex(e => e.OssLicenseId).IsUnique();
            builder.Entity<PerpanjanganPengoperasianTuks>().HasIndex(e => e.Number);
            builder.Entity<PerpanjanganPengoperasianTuks>().HasIndex(e => e.PermitNumber);

            builder.Entity<BeritaAcaraPerpanjanganPembangunanTuks>().HasIndex(e => e.Number);
            builder.Entity<BeritaAcaraPerpanjanganPembangunanTuks>().HasIndex(e => e.PermitNumber);
            builder.Entity<PerpanjanganPembangunanTuks>().HasIndex(e => e.OssLicenseId).IsUnique();
            builder.Entity<PerpanjanganPembangunanTuks>().HasIndex(e => e.Number);
            builder.Entity<PerpanjanganPembangunanTuks>().HasIndex(e => e.PermitNumber);

            builder.Entity<BeritaAcaraPerpanjanganPengembanganTuks>().HasIndex(e => e.Number);
            builder.Entity<BeritaAcaraPerpanjanganPengembanganTuks>().HasIndex(e => e.PermitNumber);
            builder.Entity<PerpanjanganPengembanganTuks>().HasIndex(e => e.OssLicenseId).IsUnique();
            builder.Entity<PerpanjanganPengembanganTuks>().HasIndex(e => e.Number);
            builder.Entity<PerpanjanganPengembanganTuks>().HasIndex(e => e.PermitNumber);

            builder.Entity<BeritaAcaraPenyesuaianTuks>().HasIndex(e => e.Number);
            builder.Entity<BeritaAcaraPenyesuaianTuks>().HasIndex(e => e.PermitNumber);
            builder.Entity<PenyesuaianTuks>().HasIndex(e => e.OssLicenseId).IsUnique();
            builder.Entity<PenyesuaianTuks>().HasIndex(e => e.Number);
            builder.Entity<PenyesuaianTuks>().HasIndex(e => e.PermitNumber);
            #endregion TUKS INDEX

            builder.Entity<Siukak>().HasIndex(e => e.Number);
            builder.Entity<Siukak>().HasIndex(e => e.PermitNumber);

            builder.Entity<Salvage>().HasIndex(e => e.OssLicenseId).IsUnique();
            builder.Entity<KerjaKeruk>().HasIndex(e => e.OssLicenseId).IsUnique();
        }

        private void SetupInitialData(ModelBuilder builder)
        {
        }
    }
}
