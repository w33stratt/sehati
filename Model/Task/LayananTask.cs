using Model.Common;
using System.ComponentModel.DataAnnotations;

namespace Model.Task;
public class LayananTask : BaseEntity<long>
{
    public string Number { get; set; }
    public string Status { get; set; }
    public string LayananType { get; set; }
    public string ApplicantId { get; set; }
    public string ApplicantType { get; set; }    
    public string[] SatuanKerjaCodes { get; set; } = [];    
}
