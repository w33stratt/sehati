using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using Microsoft.EntityFrameworkCore;
using MicrovacWebCore;

namespace Model.Dwh;

[Table("port_dock", Schema = "dwh")]
public partial class DjplPortDock : IModel<long>
{
    [Key]
    [Column("id")]
    public long Id { get; set; }

    [Column("name")]
    public string Name { get; set; }

    [Column("port_id")]
    public string PortId { get; set; }

    [Column("terminal_id")]
    public string TerminalId { get; set; }

    [Column("length")]
    [Precision(18, 2)]
    public decimal? Length { get; set; }

    [Column("width")]
    [Precision(18, 2)]
    public decimal? Width { get; set; }

    [Column("area")]
    [Precision(18, 2)]
    public decimal? Area { get; set; }

    [Column("depth")]
    [Precision(18, 2)]
    public decimal? Depth { get; set; }

    [Column("floor")]
    public string Floor { get; set; }

    [Column("construction")]
    public string Construction { get; set; }

    [Column("maximum_vessel_dwt")]
    [Precision(18, 2)]
    public decimal? MaximumVesselDwt { get; set; }

    [Column("maximum_vessel_loa")]
    [Precision(18, 2)]
    public decimal? MaximumVesselLoa { get; set; }

    [Column("created_at")]
    public DateTime? CreatedAt { get; set; }

    [Column("updated_at")]
    public DateTime? UpdatedAt { get; set; }

    [Column("deleted_at")]
    public DateTime? DeletedAt { get; set; }

    [Column("is_niaga")]
    public bool? IsNiaga { get; set; }
}
