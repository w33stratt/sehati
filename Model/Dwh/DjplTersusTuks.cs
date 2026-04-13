using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using Microsoft.EntityFrameworkCore;
using MicrovacWebCore;

namespace Model.Dwh;

[Table("tersus_tuks", Schema = "dwh")]
public partial class DjplTersusTuks : IModel<string>
{
    [Key]
    [Column("id")]
    public string Id { get; set; }

    [Required]
    [Column("code")]
    public string Code { get; set; }

    [Column("type")]
    public string Type { get; set; }

    [Column("name")]
    public string Name { get; set; }

    [Column("company_name")]
    public string CompanyName { get; set; }

    [Column("business_field")]
    public string BusinessField { get; set; }

    [Column("business_category")]
    public string BusinessCategory { get; set; }

    [Column("satker")]
    public string Satker { get; set; }

    [Column("region_code")]
    public string RegionCode { get; set; }

    [Column("administrative_level_1_name")]
    public string AdministrativeLevel1Name { get; set; }

    [Column("administrative_level_2_name")]
    public string AdministrativeLevel2Name { get; set; }

    [Column("port_code")]
    public string PortCode { get; set; }

    [Column("permit_number")]
    public string PermitNumber { get; set; }

    [Column("permit_date")]
    public DateTime? PermitDate { get; set; }

    [Column("permit_expire_date")]
    public DateTime? PermitExpireDate { get; set; }

    [Column("is_active")]
    public bool? IsActive { get; set; }

    [Column("longitude")]
    [Precision(12, 8)]
    public decimal? Longitude { get; set; }

    [Column("latitude")]
    [Precision(12, 8)]
    public decimal? Latitude { get; set; }

    [Column("created_at")]
    public DateTime? CreatedAt { get; set; }

    [Column("updated_at")]
    public DateTime? UpdatedAt { get; set; }

    [Column("deleted_at")]
    public DateTime? DeletedAt { get; set; }
}
