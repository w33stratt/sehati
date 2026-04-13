using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using Microsoft.EntityFrameworkCore;
using MicrovacWebCore;

namespace Model.Dwh;

[Table("port_terminal", Schema = "dwh")]
public partial class DjplPortTerminal : IModel<string>
{
    [Key]
    [Column("id")]
    public string Id { get; set; }

    [Required]
    [Column("code")]
    public string Code { get; set; }

    [Column("name")]
    public string Name { get; set; }

    [Column("port_id")]
    public string PortId { get; set; }

    [Column("type")]
    public string Type { get; set; }

    [Column("length")]
    [Precision(18, 2)]
    public decimal? Length { get; set; }

    [Column("width")]
    [Precision(18, 2)]
    public decimal? Width { get; set; }

    [Column("area")]
    [Precision(18, 2)]
    public decimal? Area { get; set; }

    [Column("pool_depth")]
    [Precision(18, 2)]
    public decimal? PoolDepth { get; set; }

    [Column("pool_area")]
    [Precision(18, 2)]
    public decimal? PoolArea { get; set; }

    [Column("floor")]
    public string Floor { get; set; }

    [Column("construction")]
    public string Construction { get; set; }

    [Column("created_at")]
    public DateTime? CreatedAt { get; set; }

    [Column("updated_at")]
    public DateTime? UpdatedAt { get; set; }

    [Column("deleted_at")]
    public DateTime? DeletedAt { get; set; }
}
