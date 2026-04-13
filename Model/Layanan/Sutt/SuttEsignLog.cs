using System;
using System.ComponentModel.DataAnnotations.Schema;
using Model.Common;
using Model.Interfaces;

namespace Model.Layanan.Sutt;

public class SuttEsignLog : BaseEntity<long>, IEsignLog<Sutt, long>
{
    public DateTime? LogDate { get; set; }
    public string Signer { get; set; }
    public bool Succeed { get; set; }
    public string Message { get; set; }

    [ForeignKey(nameof(FkEntityId))]
    public Sutt Entity { get; set; }
    public long FkEntityId { get; set; }
}
