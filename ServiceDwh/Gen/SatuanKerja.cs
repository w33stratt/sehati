using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using Microsoft.EntityFrameworkCore;

namespace ServiceDwh.Gen;

[Table("satuan_kerja", Schema = "dwh")]
public partial class SatuanKerja
{
    [Key]
    [Column("id")]
    public string Id { get; set; }

    [Required]
    [Column("code")]
    public string Code { get; set; }

    [Column("name")]
    public string Name { get; set; }

    [Column("upt")]
    public string Upt { get; set; }

    [Column("category")]
    public string Category { get; set; }

    [Column("classification")]
    public string Classification { get; set; }

    [Column("type")]
    public string Type { get; set; }

    [Column("region_id")]
    public string RegionId { get; set; }

    [Column("administrative_area_level_1_name")]
    public string AdministrativeAreaLevel1Name { get; set; }

    [Column("address")]
    public string Address { get; set; }

    [Column("longitude")]
    [Precision(12, 8)]
    public decimal? Longitude { get; set; }

    [Column("latitude")]
    [Precision(12, 8)]
    public decimal? Latitude { get; set; }

    [Column("version")]
    public string Version { get; set; }

    [Column("is_active")]
    public bool? IsActive { get; set; }

    [Column("history")]
    public string History { get; set; }

    [Column("created_at")]
    public DateTime? CreatedAt { get; set; }

    [Column("updated_at")]
    public DateTime? UpdatedAt { get; set; }

    [Column("deleted_at")]
    public DateTime? DeletedAt { get; set; }
}
