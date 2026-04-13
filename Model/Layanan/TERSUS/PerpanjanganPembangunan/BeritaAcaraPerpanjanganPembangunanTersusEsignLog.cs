using Model.Common;
using Model.Interfaces;
using System;
using System.ComponentModel.DataAnnotations.Schema;

namespace Model.Layanan.TERSUS.PerpanjanganPembangunan
{
    public class BeritaAcaraPerpanjanganPembangunanTersusEsignLog : BaseEntity<long>,
        IEsignLog<BeritaAcaraPerpanjanganPembangunanTersus, long>
    {
        public DateTime? LogDate { get; set; }
        public string Signer { get; set; }
        public bool Succeed { get; set; }
        public string Message { get; set; }

        [ForeignKey(nameof(FkEntityId))]
        public BeritaAcaraPerpanjanganPembangunanTersus Entity { get; set; }
        public long FkEntityId { get; set; }
    }
}
