using Model.Common;
using System.ComponentModel.DataAnnotations.Schema;

namespace Model.Layanan.EBLANKO;
public class EblankoNote : BaseEntity<long>,
         ILayananNote<Eblanko, long, EblankoStatus>
{
    public string Note { get; set; }
    public string Author { get; set; }
    public EblankoStatus Status { get; set; }
    public bool IsPublic { get; set; }
    public bool IsAction { get; set; }

    [ForeignKey(nameof(FkEntityId))]
    public Eblanko Entity { get; set; }
    public long FkEntityId { get; set; }
}
