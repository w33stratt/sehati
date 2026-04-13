using System.ComponentModel.DataAnnotations.Schema;
using Model.Common;

namespace Model.Layanan.PembongkaranInstalasiPerairan;

public class PembongkaranInstalasiPerairanNote : BaseEntity<long>,
    ILayananNote<PembongkaranInstalasiPerairan, long, PembongkaranInstalasiPerairanStatus>
{
    public string Note { get; set; }
    public string Author { get; set; }
    public PembongkaranInstalasiPerairanStatus Status { get; set; }
    public bool IsPublic { get; set; }
    public bool IsAction { get; set; }

    [ForeignKey(nameof(FkEntityId))]
    public PembongkaranInstalasiPerairan Entity { get; set; }
    public long FkEntityId { get; set; }
}
