using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations.Schema;
using Model.Common;

namespace Model
{
    public class EsignDocument : BaseEntity<long>
    {
        public string Name { get; set; }
        public string Description { get; set; }
        public DateTime? SignedAt { get; set; }

        [ForeignKey(nameof(FkSenderId))]
        public Employee Sender { get; set; }
        public string FkSenderId { get; set; }

        [ForeignKey(nameof(FkReceiverId))]
        public Employee Receiver { get; set; }
        public string FkReceiverId { get; set; }

        [ForeignKey(nameof(FkDocumentId))]
        public Upload Document {  get; set; }
        public long FkDocumentId { get; set; }

        [ForeignKey(nameof(FkSignedId))]
        public Upload Signed { get; set; }
        public long? FkSignedId { get; set; }

        public List<EsignDocumentLog> Logs { get; set; } = [];
    }
}
