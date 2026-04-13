using System.ComponentModel.DataAnnotations.Schema;
using Model.Common;

namespace Model.Layanan.PembangunanInstalasiPerairan;

public class PembangunanInstalasiPerairanNote : BaseEntity<long>,
    ILayananNote<PembangunanInstalasiPerairan, long, PembangunanInstalasiPerairanStatus>
{
    public string Note { get; set; }
    public string Author { get; set; }
    public PembangunanInstalasiPerairanStatus Status { get; set; }
    public bool IsPublic { get; set; }
    public bool IsAction { get; set; }

    [ForeignKey(nameof(FkEntityId))]
    public PembangunanInstalasiPerairan Entity { get; set; }
    public long FkEntityId { get; set; }
}
