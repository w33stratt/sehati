using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using Microsoft.EntityFrameworkCore;
using MicrovacWebCore;

namespace Model.Dwh;

[Table("vessel_port_of_call", Schema = "dwh")]
public partial class DjplVesselPortOfCall : IModel<string>
{
    [Key]
    [Column("id")]
    public string Id { get; set; }

    [Column("simpadu_number")]
    public string SimpaduNumber { get; set; }

    [Column("pkk_number")]
    public string PkkNumber { get; set; }

    [Column("port_name")]
    public string PortName { get; set; }

    [Column("port_id")]
    public string PortId { get; set; }

    [Column("port_unlocode")]
    public string PortUnlocode { get; set; }

    [Column("port_of_origin_name")]
    public string PortOfOriginName { get; set; }

    [Column("port_of_origin_id")]
    public string PortOfOriginId { get; set; }

    [Column("port_of_origin_unlocode")]
    public string PortOfOriginUnlocode { get; set; }

    [Column("vessel_id")]
    public string VesselId { get; set; }

    [Column("vessel_name")]
    public string VesselName { get; set; }

    [Column("vessel_registration_number")]
    public string VesselRegistrationNumber { get; set; }

    [Column("route_type")]
    public string RouteType { get; set; }

    [Column("arrival_date")]
    public DateTime? ArrivalDate { get; set; }

    [Column("departure_date")]
    public DateTime? DepartureDate { get; set; }

    [Column("cargo_type")]
    public string CargoType { get; set; }

    [Column("stevedoring_company_name")]
    public string StevedoringCompanyName { get; set; }

    [Column("is_domestic")]
    public bool? IsDomestic { get; set; }

    [Column("created_at")]
    public DateTime? CreatedAt { get; set; }

    [Column("updated_at")]
    public DateTime? UpdatedAt { get; set; }

    [Column("deleted_at")]
    public DateTime? DeletedAt { get; set; }
}
