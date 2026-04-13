using Microsoft.EntityFrameworkCore;
using Model;
using Model.Common;
using Model.Portal;
using ServicePortal.Services;
using System;
using System.Linq;
using System.Threading;
using System.Threading.Tasks;

namespace ServicePortal.Data
{
    public class PortalDbContext : DbContext
    {
        private readonly UserResolverService userResolverService;
        public PortalDbContext(
            DbContextOptions<PortalDbContext> options,
            UserResolverService userResolverService
            ) : base(options)
        {
            this.userResolverService = userResolverService;
        }       
        
        public DbSet<Announcement> Announcements { get; set; }
        public DbSet<Carousel> Carousels { get; set; }
        public DbSet<Faq> Faqs { get; set; }
        public DbSet<ExternalLink> ExternalLinks { get; set; }
        public DbSet<Service> Services { get; set; }
        public DbSet<ServiceDocument> ServiceDocuments { get; set; }
        public DbSet<ServiceCategory> ServiceCategory { get; set; }
        public DbSet<Tutorial> Tutorials { get; set; }
        public DbSet<Upload> Uploads { get; set; }
        
        public DbSet<SatuanKerja> SatuanKerjas { get; set; }

        protected override void OnModelCreating(ModelBuilder builder)
        {
            base.OnModelCreating(builder);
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
    }
}
