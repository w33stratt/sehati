using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using Microsoft.EntityFrameworkCore;

namespace ServiceDwh.Gen;

[Table("esign", Schema = "dwh")]
public partial class Esign
{
    [Key]
    [Column("nik")]
    public string Nik { get; set; }

    [Column("status_code")]
    public string StatusCode { get; set; }

    [Column("status")]
    public string Status { get; set; }

    [Column("message")]
    public string Message { get; set; }

    [Column("created_at")]
    public DateTime? CreatedAt { get; set; }

    [Column("updated_at")]
    public DateTime? UpdatedAt { get; set; }

    [Column("deleted_at")]
    public DateTime? DeletedAt { get; set; }
}
