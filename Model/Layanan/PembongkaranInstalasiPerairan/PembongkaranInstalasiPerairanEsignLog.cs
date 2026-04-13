using System;
using System.ComponentModel.DataAnnotations.Schema;
using Model.Common;
using Model.Interfaces;

namespace Model.Layanan.PembongkaranInstalasiPerairan;

public class PembongkaranInstalasiPerairanEsignLog : BaseEntity<long>, IEsignLog<PembongkaranInstalasiPerairan, long>
{
    public DateTime? LogDate { get; set; }
    public string Signer { get; set; }
    public bool Succeed { get; set; }
    public string Message { get; set; }

    [ForeignKey(nameof(FkEntityId))]
    public PembongkaranInstalasiPerairan Entity { get; set; }
    public long FkEntityId { get; set; }
}
