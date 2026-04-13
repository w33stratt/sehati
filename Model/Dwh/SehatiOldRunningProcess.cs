using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using Microsoft.EntityFrameworkCore;
using MicrovacWebCore;

namespace Model.Dwh;

[Table("task_detail", Schema = "dwh")]
public partial class SehatiOldRunningProcess : IModel<string>
{
    [Key]
    [Column("id")]
    public string Id { get; set; }

    [Column("nib")]
    public string Nib { get; set; }

    [Column("company_name")]
    public string CompanyName { get; set; }

    [Column("process_instance_id")]
    public string ProcessInstanceId { get; set; }

    [Column("task_assignees")]
    public string TaskAssigness { get; set; }

    [Column("task_name")]
    public string TaskName { get; set; }

    [Column("task_key")]
    public string TaskKey { get; set; }

    [Column("task_create_time")]
    public DateTime? TaskCreateTime { get; set; }

    [Column("process_key")]
    public string ProcessKey { get; set; }

    [Column("process_name")]
    public string ProcessName { get; set; }

    [Column("process_category")]
    public string ProcessCategory { get; set; }

    [Column("process_state")]
    public string ProcessState { get; set; }

    [Column("age_days")]
    public int? AgeDays { get; set; }
}
