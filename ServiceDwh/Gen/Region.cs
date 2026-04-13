using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using Microsoft.EntityFrameworkCore;

namespace ServiceDwh.Gen;

[Table("regions", Schema = "dwh")]
public partial class Region
{
    [Key]
    [Column("id")]
    public string Id { get; set; }

    [Column("type")]
    public int Type { get; set; }

    [Column("is_capital")]
    public bool IsCapital { get; set; }

    [Column("kemenkeu_administrative_area_level_1_code")]
    public string KemenkeuAdministrativeAreaLevel1Code { get; set; }

    [Column("is_kelurahan")]
    public bool IsKelurahan { get; set; }

    [Required]
    [Column("name")]
    public string Name { get; set; }

    [Required]
    [Column("parent_id")]
    public string ParentId { get; set; }

    [Column("description")]
    public string Description { get; set; }

    [InverseProperty("Parent")]
    public virtual ICollection<Region> InverseParent { get; set; } = new List<Region>();

    [ForeignKey("ParentId")]
    [InverseProperty("InverseParent")]
    public virtual Region Parent { get; set; }
}
