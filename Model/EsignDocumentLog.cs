using System;
using System.ComponentModel.DataAnnotations.Schema;
using Model.Common;
using Model.Interfaces;

namespace Model
{
    public class EsignDocumentLog : BaseEntity<long>,
        IEsignLog<EsignDocument, long>
    {
        public DateTime? LogDate { get; set; }
        public string Signer { get; set; }
        public bool Succeed { get; set; }
        public string Message { get; set; }

        [ForeignKey(nameof(FkEntityId))]
        public EsignDocument Entity { get; set; }
        public long FkEntityId { get; set; }
    }
}
