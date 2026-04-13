using System;
using System.Collections.Generic;
using Microsoft.EntityFrameworkCore;

namespace ServiceDwh.Gen;

public partial class DjplMasterContext : DbContext
{
    public DjplMasterContext(DbContextOptions<DjplMasterContext> options)
        : base(options)
    {
    }

    public virtual DbSet<Employee> Employees { get; set; }

    public virtual DbSet<Esign> Esigns { get; set; }

    public virtual DbSet<Port> Ports { get; set; }

    public virtual DbSet<PortAnchorage> PortAnchorages { get; set; }

    public virtual DbSet<PortAnchorageCoordinate> PortAnchorageCoordinates { get; set; }

    public virtual DbSet<PortArea> PortAreas { get; set; }

    public virtual DbSet<PortBreakwater> PortBreakwaters { get; set; }

    public virtual DbSet<PortBreakwaterCoordinate> PortBreakwaterCoordinates { get; set; }

    public virtual DbSet<PortChannel> PortChannels { get; set; }

    public virtual DbSet<PortChannelCoordinate> PortChannelCoordinates { get; set; }

    public virtual DbSet<PortDock> PortDocks { get; set; }

    public virtual DbSet<PortEquipment> PortEquipments { get; set; }

    public virtual DbSet<PortShed> PortSheds { get; set; }

    public virtual DbSet<PortTerminal> PortTerminals { get; set; }

    public virtual DbSet<PortYard> PortYards { get; set; }

    public virtual DbSet<Region> Regions { get; set; }

    public virtual DbSet<SatuanKerja> SatuanKerjas { get; set; }

    public virtual DbSet<SatuanKerja1> SatuanKerjas1 { get; set; }

    public virtual DbSet<Seafarer> Seafarers { get; set; }

    public virtual DbSet<Terminal> Terminals { get; set; }

    public virtual DbSet<Tersu> Tersus { get; set; }

    public virtual DbSet<Tuk> Tuks { get; set; }

    public virtual DbSet<Vessel> Vessels { get; set; }

    public virtual DbSet<VesselAi> VesselAis { get; set; }

    public virtual DbSet<VesselPortOfCall> VesselPortOfCalls { get; set; }

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.HasPostgresExtension("ltree");

        modelBuilder.Entity<Employee>(entity =>
        {
            entity.HasKey(e => e.Id).HasName("employees_pkey");
        });

        modelBuilder.Entity<Esign>(entity =>
        {
            entity.HasKey(e => e.Nik).HasName("esign_pk");
        });

        modelBuilder.Entity<PortAnchorage>(entity =>
        {
            entity.HasKey(e => e.Id).HasName("port_anchorage_pk");
        });

        modelBuilder.Entity<PortAnchorageCoordinate>(entity =>
        {
            entity.HasKey(e => e.Id).HasName("port_anchorage_coordinate_pk");

            entity.Property(e => e.Id).HasIdentityOptions(null, null, 0L, null, null, null);
        });

        modelBuilder.Entity<PortArea>(entity =>
        {
            entity.Property(e => e.Id).ValueGeneratedOnAdd();
        });

        modelBuilder.Entity<PortBreakwater>(entity =>
        {
            entity.HasKey(e => e.Id).HasName("port_breakwater_pk");
        });

        modelBuilder.Entity<PortBreakwaterCoordinate>(entity =>
        {
            entity.HasKey(e => e.Id).HasName("port_breakwater_coordinate_pk");

            entity.Property(e => e.Id).HasIdentityOptions(null, null, 0L, null, null, null);
        });

        modelBuilder.Entity<PortChannel>(entity =>
        {
            entity.HasKey(e => e.Id).HasName("port_channel_pk");
        });

        modelBuilder.Entity<PortChannelCoordinate>(entity =>
        {
            entity.HasKey(e => e.Id).HasName("port_channel_coordinate_pk");

            entity.Property(e => e.Id).HasIdentityOptions(null, null, 0L, null, null, null);
        });

        modelBuilder.Entity<PortDock>(entity =>
        {
            entity.HasKey(e => e.Id).HasName("port_dock_pk");

            entity.Property(e => e.Id).ValueGeneratedNever();
        });

        modelBuilder.Entity<PortEquipment>(entity =>
        {
            entity.HasKey(e => e.Id).HasName("port_equipment_pk");

            entity.Property(e => e.Id).ValueGeneratedNever();
        });

        modelBuilder.Entity<PortShed>(entity =>
        {
            entity.HasKey(e => e.Id).HasName("port_shed_pk");

            entity.Property(e => e.Id).ValueGeneratedNever();
        });

        modelBuilder.Entity<PortTerminal>(entity =>
        {
            entity.HasKey(e => e.Id).HasName("port_terminal_pk");
        });

        modelBuilder.Entity<PortYard>(entity =>
        {
            entity.HasKey(e => e.Id).HasName("port_yard_pk");
        });

        modelBuilder.Entity<Region>(entity =>
        {
            entity.HasKey(e => e.Id).HasName("regions_pkey");

            entity.HasOne(d => d.Parent).WithMany(p => p.InverseParent)
                .OnDelete(DeleteBehavior.Restrict)
                .HasConstraintName("regions_fk");
        });

        modelBuilder.Entity<SatuanKerja>(entity =>
        {
            entity.HasKey(e => e.Id).HasName("satuan_kerja_pkey");
        });

        modelBuilder.Entity<SatuanKerja1>(entity =>
        {
            entity.HasKey(e => e.Id).HasName("satuan_kerjas_pkey");
        });

        modelBuilder.Entity<Seafarer>(entity =>
        {
            entity.HasKey(e => e.Id).HasName("seafarer_pk");
        });

        modelBuilder.Entity<Terminal>(entity =>
        {
            entity.HasKey(e => e.Id).HasName("pk_terminal");
        });

        modelBuilder.Entity<Tersu>(entity =>
        {
            entity.HasKey(e => e.Id).HasName("tersus_pk_1");
        });

        modelBuilder.Entity<Tuk>(entity =>
        {
            entity.HasKey(e => e.Id).HasName("tuks_pk");
        });

        modelBuilder.Entity<Vessel>(entity =>
        {
            entity.HasKey(e => e.Id).HasName("vessel_pk");
        });

        modelBuilder.Entity<VesselAi>(entity =>
        {
            entity.HasKey(e => e.Id).HasName("vessel_ais_pk");
        });

        modelBuilder.Entity<VesselPortOfCall>(entity =>
        {
            entity.HasKey(e => e.Id).HasName("vessel_port_of_call_pk");
        });

        OnModelCreatingPartial(modelBuilder);
    }

    partial void OnModelCreatingPartial(ModelBuilder modelBuilder);
}
