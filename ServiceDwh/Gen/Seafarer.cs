using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using Microsoft.EntityFrameworkCore;

namespace ServiceDwh.Gen;

[Table("seafarer", Schema = "dwh")]
public partial class Seafarer
{
    [Key]
    [Column("id")]
    public string Id { get; set; }

    [Column("code")]
    public string Code { get; set; }

    [Column("name")]
    public string Name { get; set; }

    [Column("birth_date", TypeName = "timestamp without time zone")]
    public DateTime? BirthDate { get; set; }

    [Column("birth_place")]
    public string BirthPlace { get; set; }

    [Column("nik")]
    public string Nik { get; set; }

    [Column("last_certificate_number")]
    public string LastCertificateNumber { get; set; }

    [Column("last_certificate_name")]
    public string LastCertificateName { get; set; }

    [Column("last_certificate_sub_name")]
    public string LastCertificateSubName { get; set; }

    [Column("last_certficate_date", TypeName = "timestamp without time zone")]
    public DateTime? LastCertficateDate { get; set; }

    [Column("last_certificate_end_date", TypeName = "timestamp without time zone")]
    public DateTime? LastCertificateEndDate { get; set; }

    [Column("is_active")]
    public bool? IsActive { get; set; }

    [Column("last_contract_number")]
    public string LastContractNumber { get; set; }

    [Column("last_position")]
    public string LastPosition { get; set; }

    [Column("last_sailing_date")]
    public DateTime? LastSailingDate { get; set; }

    [Column("last_vessel_sailing_name")]
    public string LastVesselSailingName { get; set; }

    [Column("last_vessel_sailing_id")]
    public string LastVesselSailingId { get; set; }

    [Column("created_at")]
    public DateTime? CreatedAt { get; set; }

    [Column("updated_at")]
    public DateTime? UpdatedAt { get; set; }

    [Column("deleted_at")]
    public DateTime? DeletedAt { get; set; }
}
