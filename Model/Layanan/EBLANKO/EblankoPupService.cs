using Model.Common;
using System.ComponentModel.DataAnnotations.Schema;

namespace Model.Layanan.EBLANKO;
public class EblankoPupService : BaseEntity<long>
{
    [ForeignKey(nameof(FkPupId))]
    public EblankoPup Pup { get; set;}
    public long FkPupId { get; set;}

    [ForeignKey(nameof(FkEntityId))]
    public Eblanko Entity { get; set; }
    public long FkEntityId { get; set; }
}
