using Model.Common;
using Model.Interfaces;
using System;
using System.ComponentModel.DataAnnotations.Schema;

namespace Model.Layanan.TERSUS.Pengembangan
{
    public class PengembanganTersusEsignLog : BaseEntity<long>,
        IEsignLog<PengembanganTersus, long>
    {
        public DateTime? LogDate { get; set; }
        public string Signer { get; set; }
        public bool Succeed { get; set; }
        public string Message { get; set; }

        [ForeignKey(nameof(FkEntityId))]
        public PengembanganTersus Entity { get; set; }
        public long FkEntityId { get; set; }
    }
}
