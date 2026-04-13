using Model.Common;
using Model.Interfaces;
using System;
using System.ComponentModel.DataAnnotations.Schema;

namespace Model.Layanan.Salvage
{
    public class SalvageEsignLog : BaseEntity<long>, IEsignLog<Salvage, long>
    {
        public DateTime? LogDate { get; set; }
        public string Signer { get; set; }
        public bool Succeed { get; set; }
        public string Message { get; set; }

        [ForeignKey(nameof(FkEntityId))]
        public Salvage Entity { get; set; }
        public long FkEntityId { get; set; }
    }
}
