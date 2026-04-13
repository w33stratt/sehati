using MicrovacWebCore;
using System;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace Model.Dwh;

[Table("seafarer_medical_certificate", Schema = "dwh")]
public partial class DjplSeafarerMedicalCertificate : IModel<long>
{
    [Key]
    [Column("id")]
    public long Id { get; set; }

    [Column("seafarer_code")]
    public long? SeafarerCode { get; set; }

    [Column("seafarer_name")]
    public string SeafarerName { get; set; }

    [Column("doctor_reg_number")]
    public string DoctorRegNumber { get; set; }

    [Column("doctor_name")]
    public string DoctorName { get; set; }

    [Column("medical_record_id")]
    public long? MedicalRecordId { get; set; }

    [Column("number")]
    public string Number { get; set; }

    [Column("serial_number")]
    public string SerialNumber { get; set; }

    [Column("seafarer_position")]
    public string SeafarerPosition { get; set; }

    [Column("purpose_description")]
    public string PurposeDescription { get; set; }

    [Column("examination_date", TypeName = "timestamp without time zone")]
    public DateTime? ExaminationDate { get; set; }

    [Column("expired_date", TypeName = "timestamp without time zone")]
    public DateTime? ExpiredDate { get; set; }

    [Column("created_at")]
    public DateTime? CreatedAt { get; set; }

    [Column("updated_at")]
    public DateTime? UpdatedAt { get; set; }

    [Column("deleted_at")]
    public DateTime? DeletedAt { get; set; }
}
