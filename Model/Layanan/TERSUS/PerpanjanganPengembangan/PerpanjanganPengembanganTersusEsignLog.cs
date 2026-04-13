using Model.Common;
using Model.Interfaces;
using System;
using System.ComponentModel.DataAnnotations.Schema;

namespace Model.Layanan.TERSUS.PerpanjanganPengembangan
{
    public class PerpanjanganPengembanganTersusEsignLog : BaseEntity<long>,
        IEsignLog<PerpanjanganPengembanganTersus, long>
    {
        public DateTime? LogDate { get; set; }
        public string Signer { get; set; }
        public bool Succeed { get; set; }
        public string Message { get; set; }

        [ForeignKey(nameof(FkEntityId))]
        public PerpanjanganPengembanganTersus Entity { get; set; }
        public long FkEntityId { get; set; }
    }
}
