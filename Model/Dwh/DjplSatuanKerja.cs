using Microsoft.EntityFrameworkCore;
using MicrovacWebCore;
using Newtonsoft.Json;
using System;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace Model.Dwh;

[Table("satuan_kerja", Schema = "dwh")]
public partial class DjplSatuanKerja : IModel<string>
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
    [JsonIgnore]
    public bool? IsActive { get; set; }

    [Column("history")]
    [JsonIgnore]
    public string History { get; set; }

    [Column("created_at")]
    [JsonIgnore]
    public DateTime? CreatedAt { get; set; }

    [Column("updated_at")]
    [JsonIgnore]
    public DateTime? UpdatedAt { get; set; }

    [Column("deleted_at")]
    [JsonIgnore]
    public DateTime? DeletedAt { get; set; }
}
