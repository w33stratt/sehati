using MicrovacWebCore;
using Newtonsoft.Json;
using System;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace Model.Dwh;

[Table("vessel", Schema = "dwh")]
public partial class DjplVessel : IModel<string>
{
    [Key]
    [Column("id")]
    public string Id { get; set; }

    [Column("registration_number")]
    public string RegistrationNumber { get; set; }

    [Column("name")]
    public string Name { get; set; }

    [Column("nationality_flag")]
    public string NationalityFlag { get; set; }

    [Column("owner_name")]
    public string OwnerName { get; set; }

    [Column("type")]
    public string Type { get; set; }

    [Column("category")]
    public string Category { get; set; }

    [Column("passenger_capacity")]
    public int? PassengerCapacity { get; set; }

    [Column("gross_tonnage")]
    public decimal? GrossTonnage { get; set; }

    [Column("net_tonnage")]
    public decimal? NetTonnage { get; set; }

    [Column("length")]
    public decimal? Length { get; set; }

    [Column("beam")]
    public decimal? Beam { get; set; }

    [Column("propulsion")]
    public string Propulsion { get; set; }

    [Column("material")]
    public string Material { get; set; }

    [Column("selar_sign")]
    public string SelarSign { get; set; }

    [Column("registration_place")]
    public string RegistrationPlace { get; set; }

    [Column("imo_number")]
    public string ImoNumber { get; set; }

    [Column("call_sign")]
    public string CallSign { get; set; }

    [Column("mmsi_number")]
    public string MmsiNumber { get; set; }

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
