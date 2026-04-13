using MicrovacWebCore;
using Newtonsoft.Json;
using System;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace Model.Dwh;

[Table("vessel_item_service_center", Schema = "dwh")]
public partial class DjplVesselItemServiceCenter : IModel<long>
{
    [Key]
    [Column("id")]
    public long Id { get; set; }

    [Column("name")]
    public string Name { get; set; }

    [Column("email")]
    public string Email { get; set; }

    [Column("phone")]
    public string Phone { get; set; }

    [Column("marketing_phone")]
    public string MarketingPhone { get; set; }

    [Column("kelurahan_name")]
    public string KelurahanName { get; set; }

    [Column("kelurahan_workshop_name")]
    public string KelurahanWorkshopName { get; set; }

    [Column("leader")]
    public string Leader { get; set; }

    [Column("founding_deed")]
    public string FoundingDeed { get; set; }

    [Column("npwp")]
    public string Npwp { get; set; }

    [Column("address")]
    public string Address { get; set; }

    [Column("workshop_address")]
    public string WorkshopAddress { get; set; }

    [Column("branch")]
    public string Branch { get; set; }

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
