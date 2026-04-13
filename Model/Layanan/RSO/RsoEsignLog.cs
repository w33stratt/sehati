using Model.Common;
using Model.Interfaces;
using System;
using System.ComponentModel.DataAnnotations.Schema;

namespace Model.Layanan.RSO
{
    public class RsoEsignLog : BaseEntity<long>,
        IEsignLog<Rso, long>
    {
        public DateTime? LogDate { get; set; }
        public string Signer { get; set; }
        public bool Succeed { get; set; }
        public string Message { get; set; }

        [ForeignKey(nameof(FkEntityId))]
        public Rso Entity { get; set; }
        public long FkEntityId { get; set; }
    }
}
