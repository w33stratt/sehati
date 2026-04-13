using MicrovacWebCore;
using Newtonsoft.Json;
using System;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace Model.Dwh;

[Table("vessel_annual_inspection_item", Schema = "dwh")]
public partial class DjplVesselAnnualInspectionItem : IModel<long>
{
    [Key]
    [Column("id")]
    public long Id { get; set; }

    [Column("application_number")]
    public string ApplicationNumber { get; set; }

    [Column("vessel_name")]
    public string VesselName { get; set; }

    [Column("vessel_owner_name")]
    public string VesselOwnerName { get; set; }

    [Column("vessel_type")]
    public string VesselType { get; set; }

    [Column("item_category")]
    public string ItemCategory { get; set; }

    [Column("item_sub_category")]
    public string ItemSubCategory { get; set; }

    [Column("item_name")]
    public string ItemName { get; set; }

    [Column("item_serial_number")]
    public string ItemSerialNumber { get; set; }

    [Column("certificate_number")]
    public string CertificateNumber { get; set; }

    [Column("certificate_start_date")]
    public DateTime? CertificateStartDate { get; set; }

    [Column("certificate_end_date")]
    public DateTime? CertificateEndDate { get; set; }

    [Column("is_worth_using")]
    public bool? IsWorthUsing { get; set; }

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
