using Microsoft.EntityFrameworkCore;
using Model.Dwh;
using ServiceDwh.Services;

namespace ServiceDwh.Data
{
    public class DwhDbContext : DbContext
    {
        private readonly UserResolverService userResolverService;

        public DwhDbContext(
            DbContextOptions<DwhDbContext> options,
            UserResolverService userResolverService
            ) : base(options)
        {
            this.userResolverService = userResolverService;
        }

        public DbSet<DjplPort> DjplPorts { get; set; }
        public DbSet<DjplPortAnchorage> DjplPortAnchorages { get; set; }
        public DbSet<DjplPortAnchorageCoordinate> DjplPortAnchorageCoordinates { get; set; }
        public DbSet<DjplPortArea> DjplPortAreas { get; set; }
        public DbSet<DjplPortBreakwater> DjplPortBreakwaters { get; set; }
        public DbSet<DjplPortBreakwaterCoordinate> DjplPortBreakwaterCoordinates { get; set; }
        public DbSet<DjplPortChannel> DjplPortChannels { get; set; }
        public DbSet<DjplPortChannelCoordinate> DjplPortChannelCoordinates { get; set; }
        public DbSet<DjplPortDock> DjplPortDocks { get; set; }
        public DbSet<DjplPortEquipment> DjplPortEquipments { get; set; }
        public DbSet<DjplPortShed> DjplPortSheds { get; set; }
        public DbSet<DjplPortTerminal> DjplPortTerminals { get; set; }
        public DbSet<DjplPortYard> DjplPortYards { get; set; }

        public DbSet<DjplVessel> DjplVessels { get; set; }
        public DbSet<DjplVesselAis> DjplVesselAises { get; set; }
        public DbSet<DjplVesselPortOfCall> DjplVesselPortOfCalls { get; set; }

        public DbSet<DjplSeafarer> DjplSeafarers { get; set; }
        public DbSet<DjplSatuanKerja> DjplSatuanKerjas { get; set; }
        public DbSet<DjplEmployee> DjplEmployees { get; set; }
        public DbSet<DjplRegion> DjplRegions { get; set; }
        public DbSet<DjplTersus> DjplTersuses { get; set; }
        public DbSet<DjplTerminal> DjplTerminals { get; set; }
        public DbSet<DjplSeafarer> DjplSeafarer { get; set; }
        public DbSet<DjplTersusTuks> DjplTersusesTukses { get; set; }
        public DbSet<DjplSbnp> DjplSbnps { get; set; }
        public DbSet<DjplVesselAnnualInspectionItem> DjplVesselAnnualInspectionItems { get; set; }
        public DbSet<DjplStateVessel> DjplStateVessels { get; set; }
        public DbSet<DjplVesselItemServiceCenter> DjplVesselItemServiceCenters { get; set; }
        public DbSet<DjplSeafarerMedicalCertificate> DjplSeafarerMedicalCertificates { get; set; }
        public DbSet<DjplNavigationDistrictArea> DjplNavigationDistrictAreas { get; set; }

        //Sehati Old
        public DbSet<SehatiOldRunningProcess> SehatiOldRunningProcesses { get; set; }
        public DbSet<SehatiOldFinishedProcess> SehatiOldFinishedProcesses { get; set; }

        protected override void OnModelCreating(ModelBuilder builder)
        {
            base.OnModelCreating(builder);
        }
    }
}
