using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using Microsoft.EntityFrameworkCore;
using MicrovacWebCore;

namespace Model.Dwh;

[Table("port_equipment", Schema = "dwh")]
public partial class DjplPortEquipment : IModel<long>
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

    [Column("unit")]
    public int? Unit { get; set; }
}
