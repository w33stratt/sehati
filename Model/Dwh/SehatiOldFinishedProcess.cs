using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using Microsoft.EntityFrameworkCore;
using MicrovacWebCore;

namespace Model.Dwh;

[Table("ext_process_instance_data_detail", Schema = "dwh")]
public partial class SehatiOldFinishedProcess: IModel<string>
{
    //[Key]
    [Column("id")]
    public string Id { get; set; }

    [Column("nib")]
    public string Nib { get; set; }

    [Column("instance_no")]
    public string InstanceNo { get; set; }

    [Column("process_name")]
    public string ProcessName { get; set; }

    [Column("process_category_name")]
    public string ProcessCategoryName { get; set; }

    [Column("process_instance_id")]
    public string ProcessInstanceId { get; set; }

    [Column("result_file_url")]
    public string ResultFileUrl { get; set; }

}
