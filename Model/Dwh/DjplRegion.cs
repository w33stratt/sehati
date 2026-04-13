using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using Microsoft.EntityFrameworkCore;
using MicrovacWebCore;

namespace Model.Dwh;

[Table("regions", Schema = "dwh")]
public partial class DjplRegion : IModel<string>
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
    public virtual ICollection<DjplRegion> Children { get; set; } = new List<DjplRegion>();

    [ForeignKey("ParentId")]
    [InverseProperty("Children")]
    public virtual DjplRegion Parent { get; set; }
}
