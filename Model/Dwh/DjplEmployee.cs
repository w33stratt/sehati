using Microsoft.EntityFrameworkCore.Metadata;
using MicrovacWebCore;
using System;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace Model.Dwh;

[Table("employee", Schema = "dwh")]
public partial class DjplEmployee : IModel<string>
{
    [Key]
    [Column("id")]
    public string Id { get; set; }

    [Required]
    [Column("nip")]
    public string Nip { get; set; }

    [Column("nik")]
    public string Nik { get; set; }

    [Column("birth_date")]
    public DateOnly? BirthDate { get; set; }

    [Column("birth_place")]
    public string BirthPlace { get; set; }

    [Column("name")]
    public string Name { get; set; }

    [Column("gender")]
    public string Gender { get; set; }

    [Column("employee_card")]
    public string EmployeeCard { get; set; }

    [Column("telephone_number")]
    public string TelephoneNumber { get; set; }

    [Column("email")]
    public string Email { get; set; }

    [Column("photo")]
    public string Photo { get; set; }

    [Column("last_education")]
    public string LastEducation { get; set; }

    [Column("cpns_start_date")]
    public DateOnly? CpnsStartDate { get; set; }

    [Column("pns_start_date")]
    public DateOnly? PnsStartDate { get; set; }

    [Column("unit")]
    public string Unit { get; set; }

    [Column("unit_code")]
    public string UnitCode { get; set; }

    [Column("old_unit_code")]
    public string OldUnitCode { get; set; }

    [Column("office")]
    public string Office { get; set; }

    [Column("office_code")]
    public string OfficeCode { get; set; }

    [Column("old_office_code")]
    public string OldOfficeCode { get; set; }

    [Column("satker_code")]
    public string SatkerCode { get; set; }

    [Column("group_start_date")]
    public DateOnly? GroupStartDate { get; set; }

    [Column("group")]
    public string Group { get; set; }

    [Column("rank")]
    public string Rank { get; set; }

    [Column("structural_position")]
    public string StructuralPosition { get; set; }

    [Column("structural_position_start_date")]
    public DateOnly? StructuralPositionStartDate { get; set; }

    [Column("functional_position")]
    public string FunctionalPosition { get; set; }

    [Column("functional_position_start_date")]
    public DateOnly? FunctionalPositionStartDate { get; set; }

    [Column("functional_position_name")]
    public string FunctionalPositionName { get; set; }

    [Column("functional_position_class")]
    public int? FunctionalPositionClass { get; set; }

    [Column("functional_position_code")]
    public string FunctionalPositionCode { get; set; }

    [Column("echelon_code")]
    public string EchelonCode { get; set; }

    [Column("echelon")]
    public string Echelon { get; set; }

    [Column("position_code")]
    public string PositionCode { get; set; }

    [Column("position_type")]
    public string PositionType { get; set; }

    [Column("created_at")]
    public DateTime? CreatedAt { get; set; }

    [Column("updated_at")]
    public DateTime? UpdatedAt { get; set; }

    [Column("deleted_at")]
    public DateTime? DeletedAt { get; set; }
}
