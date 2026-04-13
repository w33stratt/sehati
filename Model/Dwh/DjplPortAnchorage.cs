using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using Microsoft.EntityFrameworkCore;
using MicrovacWebCore;

namespace Model.Dwh;

[Table("port_anchorage", Schema = "dwh")]
public partial class DjplPortAnchorage : IModel<string>
{
    [Key]
    [Column("id")]
    public string Id { get; set; }

    [Column("name")]
    public string Name { get; set; }

    [Column("port_id")]
    public string PortId { get; set; }

    [Column("length")]
    [Precision(18, 2)]
    public decimal? Length { get; set; }

    [Column("width")]
    [Precision(18, 2)]
    public decimal? Width { get; set; }

    [Column("area")]
    [Precision(18, 2)]
    public decimal? Area { get; set; }

    [Column("minimum_depth")]
    [Precision(18, 2)]
    public decimal? MinimumDepth { get; set; }

    [Column("maximum_depth")]
    [Precision(18, 2)]
    public decimal? MaximumDepth { get; set; }

    [Column("usage")]
    public string Usage { get; set; }

    [Column("created_at")]
    public DateTime? CreatedAt { get; set; }

    [Column("updated_at")]
    public DateTime? UpdatedAt { get; set; }

    [Column("deleted_at")]
    public DateTime? DeletedAt { get; set; }
}
