using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using Microsoft.EntityFrameworkCore;
using MicrovacWebCore;
using Newtonsoft.Json;

namespace Model.Dwh;

[Table("vessel_ais", Schema = "dwh")]
public partial class DjplVesselAis : IModel<string>
{
    [Key]
    [Column("id")]
    public string Id { get; set; }

    [Column("call_sign")]
    public string CallSign { get; set; }

    [Column("timestamp")]
    public DateTime? Timestamp { get; set; }

    [Column("vessel_name")]
    public string VesselName { get; set; }

    [Column("vessel_category")]
    public string VesselCategory { get; set; }

    [Column("heading")]
    [Precision(23, 10)]
    public decimal? Heading { get; set; }

    [Column("course")]
    [Precision(23, 10)]
    public decimal? Course { get; set; }

    [Column("longitude")]
    [Precision(23, 20)]
    public decimal? Longitude { get; set; }

    [Column("latitude")]
    [Precision(23, 20)]
    public decimal? Latitude { get; set; }

    [Column("subtype_name")]
    public string SubtypeName { get; set; }

    [Column("subtype_code")]
    public int? SubtypeCode { get; set; }

    [Column("imo")]
    public string Imo { get; set; }

    [Column("flag")]
    public string Flag { get; set; }

    [Column("estimated_time_of_arrival")]
    public string EstimatedTimeOfArrival { get; set; }

    [Column("destination")]
    public string Destination { get; set; }

    [Column("deadweight_tonnage")]
    [Precision(23, 10)]
    public decimal? DeadweightTonnage { get; set; }

    [Column("gross_tonnage")]
    [Precision(23, 10)]
    public decimal? GrossTonnage { get; set; }

    [Column("data_collection_date")]
    public DateTime? DataCollectionDate { get; set; }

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
