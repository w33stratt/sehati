using System.ComponentModel.DataAnnotations.Schema;
using Model.Common;

namespace Model.Layanan.Sutt;

public class SuttNote : BaseEntity<long>,
    ILayananNote<Sutt, long, SuttStatus>
{
    public string Note { get; set; }
    public string Author { get; set; }
    public SuttStatus Status { get; set; }
    public bool IsPublic { get; set; }
    public bool IsAction { get; set; }

    [ForeignKey(nameof(FkEntityId))]
    public Sutt Entity { get; set; }
    public long FkEntityId { get; set; }
}
