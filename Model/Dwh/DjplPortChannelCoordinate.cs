using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using Microsoft.EntityFrameworkCore;
using MicrovacWebCore;

namespace Model.Dwh;

[Table("port_channel_coordinate", Schema = "dwh")]
public partial class DjplPortChannelCoordinate : IModel<long>
{
    [Key]
    [Column("id")]
    public long Id { get; set; }

    [Required]
    [Column("port_id")]
    public string PortId { get; set; }

    [Required]
    [Column("port_channel_id")]
    public string PortChannelId { get; set; }

    [Required]
    [Column("position")]
    public string Position { get; set; }

    [Column("order")]
    public int? Order { get; set; }

    [Column("latitude")]
    [Precision(12, 8)]
    public decimal Latitude { get; set; }

    [Column("longitude")]
    [Precision(12, 8)]
    public decimal Longitude { get; set; }

    [Column("latitude_degree")]
    [Precision(12, 8)]
    public decimal LatitudeDegree { get; set; }

    [Column("latitude_minute")]
    [Precision(12, 8)]
    public decimal LatitudeMinute { get; set; }

    [Column("latitude_second")]
    [Precision(12, 8)]
    public decimal LatitudeSecond { get; set; }

    [Column("longitude_degree")]
    [Precision(12, 8)]
    public decimal LongitudeDegree { get; set; }

    [Column("longitude_minute")]
    [Precision(12, 8)]
    public decimal LongitudeMinute { get; set; }

    [Column("longitude_second")]
    [Precision(12, 8)]
    public decimal LongitudeSecond { get; set; }

    [Column("created_at")]
    public DateTime? CreatedAt { get; set; }

    [Column("updated_at")]
    public DateTime? UpdatedAt { get; set; }

    [Column("deleted_at")]
    public DateTime? DeletedAt { get; set; }
}
