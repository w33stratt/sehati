using MicrovacWebCore;
using Newtonsoft.Json;
using System;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace Model.Dwh;

[Table("terminal", Schema = "dwh")]
public partial class DjplTerminal : IModel<string>
{
    [Key]
    [Column("id")]
    public string Id { get; set; }

    [Column("code")]
    public string Code { get; set; }

    [Column("name")]
    public string Name { get; set; }

    [Column("fk_port_id")]
    public string FkPortId { get; set; }

    [Column("created_at")]
    [JsonIgnore]
    public DateTime? CreatedAt { get; set; }

    [Column("updated_at")]
    [JsonIgnore]
    public DateTime? UpdatedAt { get; set; }

    [Column("deleted_at")]
    [JsonIgnore]
    public DateTime? DeletedAt { get; set; }

    [ForeignKey("FkPortId")]
    [InverseProperty("Terminals")]
    public virtual DjplPort Port { get; set; }
}
