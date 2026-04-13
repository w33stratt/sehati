using Model.Common;
using System.ComponentModel.DataAnnotations.Schema;

namespace Model.Layanan.EBLANKO;

public class EblankoTransaction : BaseEntity<long>,
       ILayananTransaction<Eblanko, long, EblankoStatus>
{
    public EblankoStatus Status { get; set; }
    public long ProcessInstanceKey { get; set; }
    public long ProcessInstanceVersion { get; set; }

    [ForeignKey(nameof(FkEntityId))]
    public Eblanko Entity { get; set; }
    public long FkEntityId { get; set; }
}
