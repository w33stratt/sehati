using Microsoft.EntityFrameworkCore;
using Model;
using Model.Common;
using System;
using System.Linq;
using System.Threading;
using System.Threading.Tasks;
using ServiceExternal.Services;
using Model.Oss;

namespace ServiceExternal.Data
{
    public class ExternalDbContext : DbContext
    {
        private readonly UserResolverService userResolverService;

        public ExternalDbContext(
            DbContextOptions<ExternalDbContext> options,
            UserResolverService userResolverService
            ) : base(options)
        {
            this.userResolverService = userResolverService;
        }       
        
        public DbSet<OssReceiveFileDsResponse> OssReceiveFileDsResponses { get; set; }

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
