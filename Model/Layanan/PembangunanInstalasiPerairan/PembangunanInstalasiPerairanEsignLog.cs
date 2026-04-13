using System;
using System.ComponentModel.DataAnnotations.Schema;
using Model.Common;
using Model.Interfaces;

namespace Model.Layanan.PembangunanInstalasiPerairan;

public class PembangunanInstalasiPerairanEsignLog : BaseEntity<long>, IEsignLog<PembangunanInstalasiPerairan, long>
{
    public DateTime? LogDate { get; set; }
    public string Signer { get; set; }
    public bool Succeed { get; set; }
    public string Message { get; set; }

    [ForeignKey(nameof(FkEntityId))]
    public PembangunanInstalasiPerairan Entity { get; set; }
    public long FkEntityId { get; set; }
}
