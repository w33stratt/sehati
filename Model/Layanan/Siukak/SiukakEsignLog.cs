using Model.Common;
using Model.Interfaces;
using System;
using System.ComponentModel.DataAnnotations.Schema;

namespace Model.Layanan.Siukak
{
    public class SiukakEsignLog : BaseEntity<long>, IEsignLog<Siukak, long>
    {
        public DateTime? LogDate { get; set; }
        public string Signer { get; set; }
        public bool Succeed { get; set; }
        public string Message { get; set; }

        [ForeignKey(nameof(FkEntityId))]
        public Siukak Entity { get; set; }
        public long FkEntityId { get; set; }
    }
}
