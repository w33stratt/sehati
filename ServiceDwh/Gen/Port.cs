using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using Microsoft.EntityFrameworkCore;

namespace ServiceDwh.Gen;

[Keyless]
[Table("ports", Schema = "dwh")]
public partial class Port
{
    [Required]
    [Column("id")]
    public string Id { get; set; }

    [Column("code")]
    public string Code { get; set; }

    [Column("name")]
    public string Name { get; set; }

    [Column("unlocode")]
    public string Unlocode { get; set; }

    [Column("hierarchy")]
    public string Hierarchy { get; set; }

    [Column("upt_office_name")]
    public string UptOfficeName { get; set; }

    [Column("version")]
    public string Version { get; set; }

    [Column("legal_entity_name")]
    public string LegalEntityName { get; set; }

    [Column("satker_id")]
    public string SatkerId { get; set; }

    [Column("region_id")]
    public string RegionId { get; set; }

    [Column("administrative_area_level_1_name")]
    public string AdministrativeAreaLevel1Name { get; set; }

    [Column("administrative_area_level_2_name")]
    public string AdministrativeAreaLevel2Name { get; set; }

    [Column("longitude")]
    [Precision(12, 8)]
    public decimal? Longitude { get; set; }

    [Column("latitude")]
    [Precision(12, 8)]
    public decimal? Latitude { get; set; }

    [Column("is_wilker")]
    public bool? IsWilker { get; set; }

    [Column("is_active")]
    public bool IsActive { get; set; }

    [Column("created_at")]
    public DateTime? CreatedAt { get; set; }

    [Column("updated_at")]
    public DateTime? UpdatedAt { get; set; }

    [Column("deleted_at")]
    public DateTime? DeletedAt { get; set; }
}
