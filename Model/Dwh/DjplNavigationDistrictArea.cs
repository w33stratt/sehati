using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using Microsoft.EntityFrameworkCore;
using MicrovacWebCore;
using Newtonsoft.Json;

namespace Model.Dwh;

[Table("navigation_district_area", Schema = "dwh")]
public partial class DjplNavigationDistrictArea : IModel<int>
{
    [Key]
    [Required]
    [Column("id")]
    public int Id { get; set; }

    [Column("area_number")]
    public int AreaNumber { get; set; }

    [Column("fk_navigation_district_id")]
    public string FkNavigationDistrictId { get; set; }

    [Column("navigation_district_code")]
    public string NavigationDistricCode { get; set; }

    [Column("navigation_district_name")]
    public string NavigationDistricName { get; set; }

    [Column("area_coordinates")]
    public string AreaCoordinates { get; set; }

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
