using MicrovacWebCore;
using Newtonsoft.Json;
using System;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace Model.Dwh;

[Table("state_vessel", Schema = "dwh")]
public partial class DjplStateVessel : IModel<int>
{
    [Key]
    [Column("id")]
    public int Id { get; set; }

    [Column("vessel_id")]
    public string VesselId { get; set; }

    [Column("fk_vessel_id")]
    public string FkVesselId { get; set; }

    [Column("vessel_name")]
    public string VesselName { get; set; }

    [Column("number")]
    public string Number { get; set; }

    [Column("satuan_kerja_id")]
    public string SatuanKerjaId { get; set; }

    [Column("satuan_kerja_code")]
    public string SatuanKerjaCode { get; set; }

    [Column("satuan_kerja_name")]
    public string SatuanKerjaName { get; set; }

    [Column("vessel_classifications")]
    public string VesselClassifications { get; set; }

    [Column("vessel_fuel_name")]
    public string VesselFuelName { get; set; }

    [Column("year")]
    public string Year { get; set; }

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
