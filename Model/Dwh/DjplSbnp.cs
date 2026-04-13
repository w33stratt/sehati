using Microsoft.EntityFrameworkCore;
using MicrovacWebCore;
using Newtonsoft.Json;
using System;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace Model.Dwh;

[Table("sbnp", Schema = "dwh")]
public partial class DjplSbnp : IModel<string>
{
    [Key]
    [Column("id")]
    public string Id { get; set; }

    [Column("dsi_number")]
    public string DsiNumber { get; set; }

    [Column("name")]
    public string Name { get; set; }

    [Column("category")]
    public string Category { get; set; }

    [Column("type")]
    public string Type { get; set; }

    [Column("is_djpl")]
    public bool IsDjpl { get; set; }

    [Column("owner")]
    public string Owner { get; set; }

    [Column("longitude")]
    [Precision(12, 8)]
    public decimal? Longitude { get; set; }

    [Column("latitude")]
    [Precision(12, 8)]
    public decimal? Latitude { get; set; }

    [Column("port_code")]
    public string PortCode { get; set; }

    [Column("port_name")]
    public string PortName { get; set; }

    [Column("navigation_district_code")]
    public string NavigationDistrictCode { get; set; }

    [Column("navigation_district_name")]
    public string NavigationDistrictName { get; set; }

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
