using Model.Common;
using Model.Interfaces;
using System;
using System.ComponentModel.DataAnnotations.Schema;

namespace Model.Layanan.TUKS.Pengoperasian
{
    public class BeritaAcaraPengoperasianTuksEsignLog : BaseEntity<long>,
        IEsignLog<BeritaAcaraPengoperasianTuks, long>
    {
        public DateTime? LogDate { get; set; }
        public string Signer { get; set; }
        public bool Succeed { get; set; }
        public string Message { get; set; }

        [ForeignKey(nameof(FkEntityId))]
        public BeritaAcaraPengoperasianTuks Entity { get; set; }
        public long FkEntityId { get; set; }
    }
}
